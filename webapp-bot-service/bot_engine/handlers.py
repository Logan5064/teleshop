"""
🎯 BotHandlers - Обработчики команд для всех пользовательских ботов
Общая логика для обработки команд /start, сообщений и других действий
"""

import logging
from datetime import datetime
from typing import TYPE_CHECKING
from telegram import Update
from telegram.ext import ContextTypes

if TYPE_CHECKING:
    from .manager import BotManager

logger = logging.getLogger(__name__)

class BotHandlers:
    """Обработчики команд для всех ботов"""
    
    def __init__(self, bot_manager: 'BotManager'):
        self.bot_manager = bot_manager
        self.bot_database = bot_manager.bot_database
        
        logger.info("🎯 BotHandlers инициализированы")
    
    async def handle_start(self, update: Update, context: ContextTypes.DEFAULT_TYPE, shop_id: int):
        """Обработка команды /start с поддержкой настроек инлайн клавиатуры из конструктора"""
        try:
            user = update.effective_user
            
            logger.info(f"👋 Пользователь {user.id} (@{user.username}) начал общение с ботом магазина {shop_id}")
            
            # Записываем пользователя в таблицу bot_subscribers
            await self.bot_database.create_or_update_subscriber(
                shop_id=shop_id,
                telegram_user_id=str(user.id),
                username=user.username,
                first_name=user.first_name,
                last_name=user.last_name,
                language_code=user.language_code
            )
            
            # Получаем информацию о магазине И настройки инлайн клавиатуры
            shop_info = await self.bot_database.get_shop_info(shop_id)
            logger.info(f"🏪 Загружена информация о магазине {shop_id}: {shop_info}")
            shop_name = shop_info.get('name', 'Магазин') if shop_info else 'Магазин'
            
            # 🎯 ПОЛУЧАЕМ НАСТРОЙКИ ИНЛАЙН КЛАВИАТУРЫ ИЗ КОНСТРУКТОРА
            bot_settings = shop_info.get('bot_settings', {}) if shop_info else {}
            logger.info(f"🤖 bot_settings для магазина {shop_id}: {bot_settings}")
            inline_settings = bot_settings.get('inline_settings', {})
            logger.info(f"📱 inline_settings для магазина {shop_id}: {inline_settings}")
            
            # Настройки по умолчанию, если не настроены в конструкторе
            default_message = f"🎉 Добро пожаловать в {shop_name}!\n\nВыберите действие:"
            default_buttons = [
                {"text": f"🛍️ Открыть {shop_name}", "action": "webapp"},
                {"text": "💬 Связаться с продавцом", "action": "contact"},
                {"text": "❓ Помощь", "action": "info"}
            ]
            
            # Используем настройки из конструктора или значения по умолчанию
            welcome_message = inline_settings.get('message_text', default_message)
            inline_buttons = inline_settings.get('buttons', default_buttons)
            buttons_per_row = inline_settings.get('buttons_per_row', 2)  # Читаем настройку макета
            
            logger.info(f"📋 Загружены настройки инлайн клавиатуры для магазина {shop_id}: {len(inline_buttons)} кнопок, {buttons_per_row} в ряд")
            
            # 🚀 СОЗДАЕМ ИНЛАЙН КЛАВИАТУРУ НА ОСНОВЕ НАСТРОЕК ИЗ КОНСТРУКТОРА
            from telegram import InlineKeyboardButton, InlineKeyboardMarkup, WebAppInfo
            import os
            
            ssr_base_url = os.getenv("SSR_BASE_URL", "https://agorum.ru")
            webapp_url = f"{ssr_base_url}/webapp/{shop_id}"
            
            keyboard = []
            current_row = []
            
            for button in inline_buttons:
                button_text = button.get('text', 'Кнопка')
                button_action = button.get('action', 'webapp')
                
                if button_action == 'webapp':
                    # WebApp кнопка
                    inline_button = InlineKeyboardButton(
                        text=button_text, 
                        web_app=WebAppInfo(url=webapp_url)
                    )
                elif button_action == 'url':
                    # Внешняя ссылка
                    button_url = button.get('url', 'https://telegram.org')
                    inline_button = InlineKeyboardButton(
                        text=button_text,
                        url=button_url
                    )
                else:
                    # Callback кнопка (contact, info, promotions, etc.)
                    inline_button = InlineKeyboardButton(
                        text=button_text,
                        callback_data=button_action
                    )
                
                current_row.append(inline_button)
                
                # Используем настройку buttons_per_row вместо фиксированного значения 2
                if len(current_row) == buttons_per_row:
                    keyboard.append(current_row)
                    current_row = []
            
            # Добавляем оставшиеся кнопки
            if current_row:
                keyboard.append(current_row)
            
            reply_markup = InlineKeyboardMarkup(keyboard) if keyboard else None
            
            # Отправляем сообщение с настроенной клавиатурой
            await update.message.reply_text(
                welcome_message, 
                reply_markup=reply_markup,
                parse_mode='HTML'
            )
            
            logger.info(f"📱 Отправлено приветствие с инлайн клавиатурой для магазина {shop_id} пользователю {user.id}")
            
        except Exception as e:
            logger.error(f"❌ Ошибка обработки /start для магазина {shop_id}: {e}")
            # Fallback - простое сообщение без Web App
            await update.message.reply_text(
                f"Добро пожаловать в {shop_name}!\n\n"
                "Произошла ошибка загрузки магазина, но мы уже работаем над её исправлением.\n"
                "Попробуйте написать /start ещё раз через минуту."
            )
    
    async def handle_message(self, update: Update, context: ContextTypes.DEFAULT_TYPE, shop_id: int):
        """Обработка обычных сообщений"""
        try:
            user = update.effective_user
            message_text = update.message.text
            
            logger.info(f"💬 Пользователь {user.id} (@{user.username}) написал боту магазина {shop_id}: {message_text}")
            
            # Обновляем время последнего взаимодействия
            await self.bot_database.update_subscriber_interaction(
                shop_id=shop_id,
                telegram_user_id=str(user.id)
            )
            
            # Простые ответы на популярные вопросы
            message_lower = message_text.lower()
            
            if any(word in message_lower for word in ['каталог', 'товары', 'что есть', 'catalog']):
                await self._handle_catalog_request(update, shop_id)
            elif any(word in message_lower for word in ['контакт', 'связаться', 'менеджер', 'contact']):
                await self._handle_contact_request(update, shop_id)
            elif any(word in message_lower for word in ['помощь', 'help', 'что делать']):
                await self._handle_help_request(update, shop_id)
            else:
                # Общий ответ для неизвестных сообщений
                await update.message.reply_text(
                    "Спасибо за сообщение! 😊\n\n"
                    "Воспользуйтесь командами:\n"
                    "/catalog - Каталог товаров\n"
                    "/contact - Связаться с нами\n"
                    "/help - Помощь"
                )
                
        except Exception as e:
            logger.error(f"❌ Ошибка обработки сообщения для магазина {shop_id}: {e}")
            await update.message.reply_text("Спасибо за сообщение! Мы получили его и скоро ответим.")
    
    async def _handle_catalog_request(self, update: Update, shop_id: int):
        """Обработка запроса каталога"""
        try:
            # Получаем товары из базы данных
            products = await self.bot_database.get_shop_products(shop_id)
            
            if not products:
                await update.message.reply_text(
                    "📦 Каталог товаров пока пуст.\n\n"
                    "Мы активно работаем над его наполнением!\n"
                    "Следите за обновлениями или свяжитесь с нами: /contact"
                )
                return
            
            # Формируем сообщение с товарами
            catalog_text = "🛍️ Каталог товаров:\n\n"
            
            for product in products[:10]:  # Показываем первые 10 товаров
                catalog_text += f"📱 {product['name']}\n"
                if product['price']:
                    catalog_text += f"💰 Цена: {product['price']} руб.\n"
                if product['description']:
                    catalog_text += f"📝 {product['description'][:100]}...\n"
                catalog_text += "\n"
            
            if len(products) > 10:
                catalog_text += f"... и ещё {len(products) - 10} товаров\n\n"
            
            catalog_text += "📞 Для заказа свяжитесь с нами: /contact"
            
            await update.message.reply_text(catalog_text)
            
        except Exception as e:
            logger.error(f"❌ Ошибка получения каталога для магазина {shop_id}: {e}")
            await update.message.reply_text("Каталог временно недоступен. Попробуйте позже.")
    
    async def _handle_contact_request(self, update: Update, shop_id: int):
        """Обработка запроса контактов"""
        try:
            shop_info = await self.bot_database.get_shop_info(shop_id)
            
            contact_text = "📞 Контакты:\n\n"
            
            if shop_info:
                contact_text += f"🏪 {shop_info.get('name', 'Наш магазин')}\n\n"
                
                if shop_info.get('description'):
                    contact_text += f"📝 {shop_info['description']}\n\n"
            
            contact_text += "✉️ Для связи с менеджером:\n"
            contact_text += "• Напишите нам прямо здесь\n"
            contact_text += "• Мы ответим в ближайшее время\n\n"
            contact_text += "⏰ Время работы: пн-пт 9:00-18:00"
            
            await update.message.reply_text(contact_text)
            
        except Exception as e:
            logger.error(f"❌ Ошибка получения контактов для магазина {shop_id}: {e}")
            await update.message.reply_text("Контактная информация временно недоступна.")
    
    async def _handle_help_request(self, update: Update, shop_id: int):
        """Обработка запроса помощи"""
        help_text = """
🤖 Помощь по боту:

📍 Доступные команды:
/start - Главное меню
/catalog - Каталог товаров
/contact - Связаться с нами
/help - Эта справка

💬 Вы также можете:
• Писать нам обычные сообщения
• Задавать вопросы о товарах
• Оформлять заказы

📞 Нужна помощь? Пишите нам!
        """
        
        await update.message.reply_text(help_text.strip())

    async def get_shop_design(self, shop_id: int) -> dict:
        """Получить активный дизайн магазина из конструктора"""
        try:
            from sqlalchemy import text
            
            # Получаем активный дизайн из таблицы designs
            design_query = text("""
                SELECT d.design_data 
                FROM designs d
                JOIN shops s ON d.shop_id = s.id
                WHERE d.shop_id = :shop_id 
                AND d.is_active = true
                ORDER BY d.created_at DESC
                LIMIT 1
            """)
            
            result = await self.bot_manager.db_session.execute(design_query, {"shop_id": shop_id})
            design_row = result.fetchone()
            
            if design_row:
                import json
                # Безопасный парсинг JSON данных
                if isinstance(design_row[0], str):
                    design_data = json.loads(design_row[0])
                else:
                    design_data = design_row[0]  # Уже dict
                logger.info(f"✅ Получен дизайн из БД для магазина {shop_id}: {len(design_data.get('blocks_data', []))} блоков")
                return design_data
            else:
                logger.info(f"⚠️ Дизайн не найден в БД для магазина {shop_id}, используем дефолтный")
                # Возвращаем дефолтный дизайн если не найден в БД
                return {
                    "theme_name": "modern",
                    "primary_color": "#2563eb",
                    "secondary_color": "#64748b", 
                    "blocks_data": [
                        {
                            "type": "categories-classic",
                            "data": {
                                "sectionTitle": "Наши категории",
                                "categories": [
                                    {"name": "Электроника", "icon": "📱", "productCount": 25},
                                    {"name": "Одежда", "icon": "👕", "productCount": 15},
                                    {"name": "Дом и сад", "icon": "🏠", "productCount": 10}
                                ]
                            }
                        },
                        {
                            "type": "featured-products", 
                            "data": {
                                "sectionTitle": "Рекомендуемые товары",
                                "products": [
                                    {"name": "iPhone 14", "price": "89999", "rating": 4.8},
                                    {"name": "MacBook Air", "price": "149999", "rating": 4.9}
                                ]
                            }
                        }
                    ]
                }
            
        except Exception as e:
            logger.error(f"❌ Ошибка получения дизайна для магазина {shop_id}: {e}")
            # Возвращаем базовый дизайн в случае ошибки
            return {
                "theme_name": "basic",
                "primary_color": "#007bff",
                "secondary_color": "#6c757d",
                "blocks_data": []
            }

    async def apply_design_to_message(self, base_message: str, design: dict, message_type: str = "welcome") -> str:
        """Применить дизайн к сообщению"""
        try:
            if not design:
                return base_message
            
            # Применяем цветовую схему через эмодзи
            primary_emoji = "🔵" if design.get("primary_color") == "#2563eb" else "🟢"
            
            # Добавляем блоки из дизайна
            enhanced_message = base_message
            
            if message_type == "welcome" and design.get("blocks_data"):
                enhanced_message += "\n\n" + primary_emoji + " Наши разделы:\n"
                
                for block in design["blocks_data"]:
                    if block["type"] == "categories-classic":
                        categories = block["data"].get("categories", [])
                        for cat in categories[:3]:  # Показываем первые 3 категории
                            enhanced_message += f"{cat['icon']} {cat['name']} ({cat['productCount']} товаров)\n"
                            
            return enhanced_message
            
        except Exception as e:
            logger.error(f"❌ Ошибка применения дизайна: {e}")
            return base_message 