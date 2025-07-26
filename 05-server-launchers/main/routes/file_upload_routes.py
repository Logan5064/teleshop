"""
📁 File Upload API Routes для TeleShop Constructor
Модуль для работы с загрузкой изображений категорий в файловое хранилище S3
"""

from fastapi import APIRouter, HTTPException, Depends, UploadFile, File, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_, text
from typing import List, Optional
from datetime import datetime, timezone
import logging
import boto3
from botocore.exceptions import NoCredentialsError, ClientError
from botocore.config import Config
import uuid
import os
import json
from pathlib import Path
from io import BytesIO

# Отключаем проверку хеша для S3
os.environ['AWS_S3_ADDRESSING_STYLE'] = 'path'
os.environ['AWS_S3_SIGNATURE_VERSION'] = 's3v4'

# Импорты из shared модулей
import sys
import os
current_dir = os.path.dirname(os.path.abspath(__file__))
config_path = os.path.join(os.path.dirname(os.path.dirname(current_dir)), "config")
sys.path.insert(0, config_path)

from shared.auth.db_code_auth import get_current_user_by_session
from shared.models.user import User
from shared.models.shop import Shop
from shared.models.category import ShopCategory
from shared.models.product import Product
from shared.utils.database import get_db

# Импорты моделей из локального файла
from .models import CategoryImageUpload
from .utils import log_request, log_api_error

# Настройка логирования
logger = logging.getLogger("file_upload_routes")

# Создаем роутер
router = APIRouter()

# Функция для чтения Docker секретов
def read_secret(secret_name: str) -> Optional[str]:
    """Читает секрет из файла Docker Compose или переменной окружения"""
    secret_file = f"/run/secrets/{secret_name}"
    if os.path.exists(secret_file):
        with open(secret_file, 'r') as f:
            return f.read().strip()
    return None

# Настройки S3 (из секретов или переменных окружения)
S3_ENDPOINT = os.getenv("S3_ENDPOINT", "https://s3.ru1.storage.beget.cloud")
S3_ACCESS_KEY = read_secret("s3_access_key") or os.getenv("S3_ACCESS_KEY", "3V8FZBZUZS3BGI94W6W4")
S3_SECRET_KEY = read_secret("s3_secret_key") or os.getenv("S3_SECRET_KEY", "1amKAz6Fetf8U6D6cZxRBy5Njk6qfgg1QKTe5Qy9")
S3_BUCKET = os.getenv("S3_BUCKET", "1f406618ba2b-morbid-gwen")

# Инициализация S3 клиента (проверяем наличие credentials)
s3_client = None
if S3_ACCESS_KEY and S3_SECRET_KEY:
    try:
        # Конфигурация с отключенной проверкой целостности (решение для boto3 1.36.0+)
        config = Config(
            response_checksum_validation="when_required",
            request_checksum_calculation="when_required",
            s3={
                'addressing_style': 'path'
            }
        )
        
        s3_client = boto3.client(
            's3',
            endpoint_url=S3_ENDPOINT,
            aws_access_key_id=S3_ACCESS_KEY,
            aws_secret_access_key=S3_SECRET_KEY,
            region_name='ru1',
            config=config
        )
        logger.info("✅ S3 клиент инициализирован с отключенной проверкой целостности")
    except Exception as e:
        logger.error(f"❌ Ошибка инициализации S3 клиента: {e}")
        s3_client = None
else:
    logger.warning("⚠️ S3 credentials не настроены. Установите переменные окружения S3_ACCESS_KEY и S3_SECRET_KEY")

def validate_image_file(file: UploadFile) -> bool:
    """Проверка типа файла изображения"""
    allowed_types = ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"]
    return file.content_type in allowed_types

def generate_category_image_key(shop_id: int, category_id: int, file_extension: str) -> str:
    """Генерация уникального ключа для изображения категории"""
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    unique_id = str(uuid.uuid4())[:8]
    return f"categories/shop_{shop_id}/category_{category_id}/{timestamp}_{unique_id}.{file_extension}"

def generate_product_image_key(shop_id: int, product_id: int, file_extension: str) -> str:
    """Генерация уникального ключа для изображения товара"""
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    unique_id = str(uuid.uuid4())[:8]
    return f"products/shop_{shop_id}/product_{product_id}/{timestamp}_{unique_id}.{file_extension}"

@router.post("/secure/categories/upload-image")
async def upload_category_image(
    category_id: int,
    file: UploadFile = File(...),
    request: Request = None,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """📁 Загрузить изображение для категории"""
    try:
        user_info = f"user_id:{current_user.id}"
        if request:
            log_request(request, user_info)
        
        # Проверяем что S3 клиент инициализирован
        if not s3_client:
            logger.error("❌ S3 клиент не инициализирован")
            raise HTTPException(
                status_code=500,
                detail="Сервис загрузки изображений недоступен. Проверьте настройки S3."
            )
        
        # Проверяем что категория существует и принадлежит пользователю
        category_query = select(ShopCategory).join(Shop).where(
            and_(
                ShopCategory.id == category_id,
                Shop.user_id == current_user.id
            )
        )
        
        result = await db.execute(category_query)
        category = result.scalar_one_or_none()
        
        if not category:
            raise HTTPException(
                status_code=404,
                detail="Категория не найдена или не принадлежит пользователю"
            )
        
        # Проверяем тип файла
        if not validate_image_file(file):
            raise HTTPException(
                status_code=400,
                detail="Неподдерживаемый формат файла. Разрешены: JPEG, JPG, PNG, GIF, WebP"
            )
        
        # Проверяем размер файла (максимум 5MB)
        if file.size and file.size > 5 * 1024 * 1024:
            raise HTTPException(
                status_code=400,
                detail="Файл слишком большой. Максимальный размер: 5MB"
            )
        
        # Проверяем что есть filename
        if not file.filename:
            raise HTTPException(
                status_code=400,
                detail="Имя файла не определено"
            )
        
        # Получаем расширение файла
        file_extension = file.filename.split('.')[-1].lower()
        
        # Загружаем файл в S3
        try:
            # Читаем содержимое файла
            file_content = await file.read()
            logger.info(f"📁 Прочитан файл размером: {len(file_content)} байт")
            
            # Генерируем уникальный ключ для S3
            s3_key = generate_category_image_key(category.shop_id, category_id, file_extension)
            logger.info(f"📁 Ключ для S3: {s3_key}")
            
            # Загружаем файл в S3
            s3_client.put_object(
                Bucket=S3_BUCKET,
                Key=s3_key,
                Body=file_content,
                ContentType=file.content_type,
                ACL='public-read'
            )
            
            logger.info(f"✅ Файл успешно загружен в S3: {s3_key}")
            
            # Генерируем URL для доступа к файлу
            image_url = f"{S3_ENDPOINT}/{S3_BUCKET}/{s3_key}"
            
            # Обновляем категорию в БД
            category.image_storage_id = s3_key
            category.image_url = image_url
            category.updated_at = datetime.now(timezone.utc)
            
            await db.commit()
            await db.refresh(category)
            
            logger.info(f"📁 Загружено изображение для категории {category_id}: {s3_key}")
            
            return {
                "success": True,
                "message": "Изображение успешно загружено",
                "image_url": image_url,
                "image_storage_id": s3_key,
                "category_id": category_id
            }
            
        except ClientError as e:
            logger.error(f"❌ Ошибка загрузки в S3: {e}")
            raise HTTPException(
                status_code=500,
                detail="Ошибка загрузки файла в хранилище"
            )
        
    except HTTPException:
        raise
    except Exception as e:
        if request:
            log_api_error("/secure/categories/upload-image", e, user_info, request)
        raise HTTPException(status_code=500, detail="Ошибка загрузки изображения")

@router.delete("/secure/categories/{category_id}/image")
async def delete_category_image(
    category_id: int,
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🗑️ Удалить изображение категории"""
    try:
        user_info = f"user_id:{current_user.id}"
        log_request(request, user_info)
        
        # Проверяем что S3 клиент инициализирован
        if not s3_client:
            logger.error("❌ S3 клиент не инициализирован")
            raise HTTPException(
                status_code=500,
                detail="Сервис загрузки изображений недоступен. Проверьте настройки S3."
            )
        
        # Получаем категорию с проверкой принадлежности
        category_query = select(ShopCategory).join(Shop).where(
            and_(
                ShopCategory.id == category_id,
                Shop.user_id == current_user.id
            )
        )
        
        result = await db.execute(category_query)
        category = result.scalar_one_or_none()
        
        if not category:
            raise HTTPException(
                status_code=404,
                detail="Категория не найдена или не принадлежит пользователю"
            )
        
        if not category.image_storage_id:
            raise HTTPException(
                status_code=404,
                detail="У категории нет изображения"
            )
        
        # Удаляем файл из S3
        try:
            s3_client.delete_object(
                Bucket=S3_BUCKET,
                Key=category.image_storage_id
            )
            
            # Обновляем категорию в БД
            category.image_storage_id = None
            category.image_url = None
            category.updated_at = datetime.now(timezone.utc)
            
            await db.commit()
            
            logger.info(f"🗑️ Удалено изображение категории {category_id}")
            
            return {
                "success": True,
                "message": "Изображение успешно удалено"
            }
            
        except ClientError as e:
            logger.error(f"❌ Ошибка удаления из S3: {e}")
            # Даже если не удалось удалить из S3, обновляем БД
            category.image_storage_id = None
            category.image_url = None
            category.updated_at = datetime.now(timezone.utc)
            await db.commit()
            
            return {
                "success": True,
                "message": "Изображение удалено из базы данных"
            }
        
    except HTTPException:
        raise
    except Exception as e:
        log_api_error("/secure/categories/delete-image", e, user_info, request)
        raise HTTPException(status_code=500, detail="Ошибка удаления изображения")

@router.get("/secure/categories/{category_id}/image-info")
async def get_category_image_info(
    category_id: int,
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """ℹ️ Получить информацию об изображении категории"""
    try:
        user_info = f"user_id:{current_user.id}"
        log_request(request, user_info)
        
        # Получаем категорию с проверкой принадлежности
        category_query = select(ShopCategory).join(Shop).where(
            and_(
                ShopCategory.id == category_id,
                Shop.user_id == current_user.id
            )
        )
        
        result = await db.execute(category_query)
        category = result.scalar_one_or_none()
        
        if not category:
            raise HTTPException(
                status_code=404,
                detail="Категория не найдена или не принадлежит пользователю"
            )
        
        return {
            "category_id": category_id,
            "has_image": bool(category.image_storage_id),
            "image_url": category.image_url,
            "image_storage_id": category.image_storage_id,
            "updated_at": category.updated_at
        }
        
    except HTTPException:
        raise
    except Exception as e:
        log_api_error("/secure/categories/image-info", e, user_info, request)
        raise HTTPException(status_code=500, detail="Ошибка получения информации об изображении")


@router.get("/secure/products/{product_id}/images")
async def get_product_images(
    product_id: int,
    request: Request,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🖼️ Получить все изображения товара"""
    try:
        user_info = f"user_id:{current_user.id}"
        log_request(request, user_info)
        
        # Проверяем что товар принадлежит пользователю
        product_query = select(Product).join(Shop).where(
            and_(
                Product.id == product_id,
                Shop.user_id == current_user.id
            )
        )
        
        result = await db.execute(product_query)
        product = result.scalar_one_or_none()
        
        if not product:
            raise HTTPException(
                status_code=404,
                detail="Товар не найден или не принадлежит пользователю"
            )
        
        # Если нет S3 клиента, возвращаем изображения из БД
        if not s3_client:
            # Получаем изображения из БД
            db_images = product.images or []
            # Если есть images в БД, используем их, иначе fallback к image_url
            if db_images:
                return {
                    "product_id": product_id,
                    "images": db_images,
                    "main_image": db_images[0] if db_images else product.image_url
                }
            else:
                return {
                    "product_id": product_id,
                    "images": [product.image_url] if product.image_url else [],
                    "main_image": product.image_url
                }
        
        # Ищем все изображения товара в S3 по префиксу
        try:
            prefix = f"products/shop_{product.shop_id}/product_{product_id}/"
            logger.info(f"🔍 Поиск изображений товара {product_id} по префиксу: {prefix}")
            
            response = s3_client.list_objects_v2(
                Bucket=S3_BUCKET,
                Prefix=prefix
            )
            
            images = []
            if 'Contents' in response:
                for obj in response['Contents']:
                    # Генерируем URL для изображения
                    image_url = f"{S3_ENDPOINT}/{S3_BUCKET}/{obj['Key']}"
                    images.append({
                        "url": image_url,
                        "key": obj['Key'],
                        "last_modified": obj['LastModified'].isoformat(),
                        "size": obj['Size']
                    })
                    logger.info(f"📸 Найдено изображение: {obj['Key']}")
                
                # Сортируем по времени модификации (новые первыми)
                images.sort(key=lambda x: x['last_modified'], reverse=True)
            
            # Основное изображение - первое в списке или из БД
            main_image = images[0]['url'] if images else product.image_url
            
            logger.info(f"🖼️ Найдено изображений товара {product_id}: {len(images)}")
            
            return {
                "product_id": product_id,
                "images": [img['url'] for img in images],
                "main_image": main_image,
                "details": images
            }
            
        except ClientError as e:
            logger.error(f"❌ Ошибка доступа к S3: {e}")
            # Если ошибка S3, возвращаем изображения из БД
            db_images = product.images or []
            if db_images:
                return {
                    "product_id": product_id,
                    "images": db_images,
                    "main_image": db_images[0] if db_images else product.image_url
                }
            else:
                return {
                    "product_id": product_id,
                    "images": [product.image_url] if product.image_url else [],
                    "main_image": product.image_url
                }
        
    except HTTPException:
        raise
    except Exception as e:
        log_api_error("/secure/products/{product_id}/images", e, user_info, request)
        raise HTTPException(status_code=500, detail="Ошибка получения изображений товара")

@router.post("/secure/products/upload-images")
async def upload_product_images(
    product_id: int,
    files: List[UploadFile] = File(...),
    request: Request = None,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """🖼️ Загрузить множественные изображения для товара"""
    try:
        user_info = f"user_id:{current_user.id}"
        if request:
            log_request(request, user_info)
        
        # Проверяем что S3 клиент инициализирован
        if not s3_client:
            logger.error("❌ S3 клиент не инициализирован")
            raise HTTPException(
                status_code=500,
                detail="Сервис загрузки изображений недоступен"
            )
        
        # Проверяем что товар существует и принадлежит пользователю
        product_query = select(Product).join(Shop).where(
            and_(
                Product.id == product_id,
                Shop.user_id == current_user.id
            )
        )
        
        result = await db.execute(product_query)
        product = result.scalar_one_or_none()
        
        if not product:
            raise HTTPException(
                status_code=404,
                detail="Товар не найден или не принадлежит пользователю"
            )
        
        uploaded_images = []
        failed_uploads = []
        
        for file in files:
            try:
                # Проверяем тип файла
                if not validate_image_file(file):
                    failed_uploads.append({
                        "filename": file.filename,
                        "error": "Неподдерживаемый формат файла"
                    })
                    continue
                
                # Проверяем размер файла
                if file.size and file.size > 5 * 1024 * 1024:
                    failed_uploads.append({
                        "filename": file.filename,
                        "error": "Файл слишком большой (макс. 5MB)"
                    })
                    continue
                
                # Проверяем что есть filename
                if not file.filename:
                    failed_uploads.append({
                        "filename": "unknown",
                        "error": "Имя файла не определено"
                    })
                    continue
                
                # Получаем расширение файла
                file_extension = file.filename.split('.')[-1].lower()
                
                # Читаем содержимое файла
                file_content = await file.read()
                
                # Генерируем уникальный ключ для S3
                s3_key = generate_product_image_key(product.shop_id, product_id, file_extension)
                
                # Загружаем файл в S3
                s3_client.put_object(
                    Bucket=S3_BUCKET,
                    Key=s3_key,
                    Body=file_content,
                    ContentType=file.content_type,
                    ACL='public-read'
                )
                
                # Генерируем URL для доступа к файлу
                image_url = f"{S3_ENDPOINT}/{S3_BUCKET}/{s3_key}"
                
                uploaded_images.append({
                    "filename": file.filename,
                    "url": image_url,
                    "key": s3_key
                })
                
                logger.info(f"✅ Загружено изображение: {s3_key}")
                
            except Exception as e:
                logger.error(f"❌ Ошибка загрузки {file.filename}: {e}")
                failed_uploads.append({
                    "filename": file.filename,
                    "error": str(e)
                })
        
        # Обновляем поле images в БД
        if uploaded_images:
            # Получаем текущие изображения
            current_images = product.images or []
            
            # Добавляем новые изображения
            new_images = [img['url'] for img in uploaded_images]
            all_images = current_images + new_images
            
            # Обновляем товар - ВСЕГДА обновляем image_url первым изображением
            update_query = text("""
                UPDATE products 
                SET images = :images, 
                    image_url = :main_image,
                    updated_at = :updated_at
                WHERE id = :product_id
            """)
            
            await db.execute(update_query, {
                "images": json.dumps(all_images),
                "main_image": all_images[0] if all_images else None,
                "updated_at": datetime.now(timezone.utc),
                "product_id": product_id
            })
            
            await db.commit()
            
            logger.info(f"🖼️ Обновлено изображений товара {product_id}: {len(all_images)}")
            logger.info(f"🖼️ Главное изображение обновлено: {all_images[0] if all_images else 'None'}")
        
        return {
            "success": True,
            "message": f"Загружено изображений: {len(uploaded_images)}",
            "uploaded_images": uploaded_images,
            "failed_uploads": failed_uploads,
            "total_images": len(uploaded_images)
        }
        
    except HTTPException:
        raise
    except Exception as e:
        log_api_error("/secure/products/upload-images", e, user_info, request)
        raise HTTPException(status_code=500, detail="Ошибка загрузки изображений")

@router.get("/test/s3-connection")
async def test_s3_connection():
    """Тестирует подключение к S3 хранилищу"""
    try:
        if not s3_client:
            return {
                "success": False,
                "message": "S3 клиент не инициализирован",
                "details": "Проверьте настройки S3_ACCESS_KEY и S3_SECRET_KEY"
            }
        
        try:
            s3_client.head_bucket(Bucket=S3_BUCKET)
            logger.info(f"✅ Подключение к S3 проверено: {S3_BUCKET}")
        except Exception as bucket_error:
            logger.error(f"❌ Ошибка доступа к bucket {S3_BUCKET}: {bucket_error}")
            return {
                "status": "error",
                "message": f"Ошибка доступа к bucket: {bucket_error}"
            }
        
        return {
            "bucket": S3_BUCKET,
            "endpoint": S3_ENDPOINT,
            "access_key": S3_ACCESS_KEY[:8] + "..." if S3_ACCESS_KEY else None,
            "status": "connected"
        }
        
    except Exception as e:
        logger.error(f"❌ Ошибка подключения к S3: {e}")
        return {
            "status": "error",
            "message": f"Ошибка подключения к S3: {e}"
        }

# ===== ЗАГРУЗКА ИЗОБРАЖЕНИЙ ТОВАРОВ =====

@router.post("/secure/products/upload-image")
async def upload_product_image(
    product_id: int,
    file: UploadFile = File(...),
    request: Request = None,
    current_user: User = Depends(get_current_user_by_session),
    db: AsyncSession = Depends(get_db)
):
    """📁 Загрузить изображение для товара"""
    try:
        user_info = f"user_id:{current_user.id}"
        if request:
            log_request(request, user_info)
        
        # Проверяем что S3 клиент инициализирован
        if not s3_client:
            logger.error("❌ S3 клиент не инициализирован")
            raise HTTPException(
                status_code=500,
                detail="Сервис загрузки изображений недоступен. Проверьте настройки S3."
            )
        
        # Проверяем что товар существует и принадлежит пользователю
        product_query = text("""
            SELECT p.id, p.shop_id, p.name, p.image_url
            FROM products p
            JOIN shops s ON s.id = p.shop_id
            WHERE p.id = :product_id AND s.user_id = :user_id
        """)
        
        result = await db.execute(product_query, {"product_id": product_id, "user_id": current_user.id})
        product = result.fetchone()
        
        if not product:
            raise HTTPException(
                status_code=404,
                detail="Товар не найден или не принадлежит пользователю"
            )
        
        # Проверяем тип файла
        if not validate_image_file(file):
            raise HTTPException(
                status_code=400,
                detail="Неподдерживаемый формат файла. Разрешены: JPEG, JPG, PNG, GIF, WebP"
            )
        
        # Проверяем размер файла (максимум 5MB)
        if file.size and file.size > 5 * 1024 * 1024:
            raise HTTPException(
                status_code=400,
                detail="Файл слишком большой. Максимальный размер: 5MB"
            )
        
        # Проверяем что есть filename
        if not file.filename:
            raise HTTPException(
                status_code=400,
                detail="Имя файла не определено"
            )
        
        # Получаем расширение файла
        file_extension = file.filename.split('.')[-1].lower()
        
        # Загружаем файл в S3
        try:
            # Читаем содержимое файла
            file_content = await file.read()
            logger.info(f"📁 Прочитан файл размером: {len(file_content)} байт")
            
            # Генерируем уникальный ключ для S3
            s3_key = generate_product_image_key(product[1], product_id, file_extension)
            logger.info(f"📁 Ключ для S3: {s3_key}")
            
            # Загружаем файл в S3
            s3_client.put_object(
                Bucket=S3_BUCKET,
                Key=s3_key,
                Body=file_content,
                ContentType=file.content_type,
                ACL='public-read'
            )
            
            logger.info(f"✅ Файл успешно загружен в S3: {s3_key}")
            
            # Генерируем URL для доступа к файлу
            image_url = f"{S3_ENDPOINT}/{S3_BUCKET}/{s3_key}"
            
            # Обновляем товар в БД
            update_query = text("""
                UPDATE products 
                SET image_url = :image_url, updated_at = :updated_at
                WHERE id = :product_id
            """)
            
            await db.execute(update_query, {
                "product_id": product_id,
                "image_url": image_url,
                "updated_at": datetime.now(timezone.utc)
            })
            
            await db.commit()
            
            logger.info(f"📁 Загружено изображение для товара {product_id}: {s3_key}")
            
            return {
                "success": True,
                "message": "Изображение успешно загружено",
                "image_url": image_url,
                "image_storage_id": s3_key,
                "product_id": product_id
            }
            
        except ClientError as e:
            logger.error(f"❌ Ошибка загрузки в S3: {e}")
            raise HTTPException(
                status_code=500,
                detail="Ошибка загрузки файла в хранилище"
            )
        
    except HTTPException:
        raise
    except Exception as e:
        if request:
            log_api_error("/secure/products/upload-image", e, user_info, request)
        raise HTTPException(status_code=500, detail="Ошибка загрузки изображения") 