"""
🤖 TelegramBotInstance - Класс для управления отдельным Telegram ботом
Инкапсулирует логику работы с одним ботом клиента
"""

import logging
from typing import Optional
from telegram import Bot
from telegram.ext import Application, CommandHandler, MessageHandler, filters
from config.settings import Settings

logger = logging.getLogger(__name__)
settings = Settings()

class TelegramBotInstance:
    """Класс для управления экземпляром Telegram бота"""
    
    def __init__(self, shop_id: int, bot_token: str):
        self.shop_id = shop_id
        self.bot_token = bot_token
        self.bot: Optional[Bot] = None
        self.application: Optional[Application] = None
        self.is_running = False
        
        # Определяем нужно ли использовать тестовый API
        # Используем тестовый API только если включен TEST_MODE И это тестовый токен
        logger.info(f"🔍 Проверка тестового режима: TEST_MODE={settings.TEST_MODE}, токен={bot_token[:20]}...")
        self.use_test_api = settings.TEST_MODE and bot_token == "2200973945:AAFze3cxk8YSmpJQAorsKdrUVcqwUw3Bldc"
        logger.info(f"🎯 Результат проверки: use_test_api={self.use_test_api}")
        
        logger.info(f"🤖 Инициализация бота для магазина {shop_id} (тестовый режим: {self.use_test_api})")

    async def initialize(self):
        """Инициализация бота и приложения"""
        try:
            if self.use_test_api:
                # Для тестового режима НЕ создаем Bot и Application
                # Будем делать прямые HTTP запросы к тестовому API
                logger.info(f"🧪 Тестовый бот для магазина {self.shop_id} готов (без стандартной инициализации)")
            else:
                # Для обычных ботов используем стандартный подход
                self.bot = Bot(token=self.bot_token)
                logger.info(f"🤖 Создан обычный бот для магазина {self.shop_id}")

                # Создаем приложение
                self.application = Application.builder().token(self.bot_token).build()
                
                # Добавляем обработчики
                await self._setup_handlers()
            
            logger.info(f"✅ Бот для магазина {self.shop_id} инициализирован")
            return True
            
        except Exception as e:
            logger.error(f"❌ Ошибка инициализации бота для магазина {self.shop_id}: {e}")
            return False

    async def _setup_handlers(self):
        """Настройка обработчиков команд и сообщений"""
        # Обработчик команды /start
        self.application.add_handler(CommandHandler("start", self._handle_start))
        
        # Обработчик всех текстовых сообщений
        self.application.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, self._handle_message))

    async def _handle_start(self, update, context):
        """Обработка команды /start"""
        try:
            user_id = update.effective_user.id
            username = update.effective_user.username or "Пользователь"
            
            logger.info(f"📱 Команда /start от пользователя {user_id} (@{username}) в магазине {self.shop_id}")
            
            # Отправляем приветственное сообщение
            welcome_text = f"🛍️ Добро пожаловать в наш магазин!\n\n"
            welcome_text += f"Магазин ID: {self.shop_id}\n"
            if self.use_test_api:
                welcome_text += "🧪 Тестовый режим активен"
            
            await self._send_message(update.effective_chat.id, welcome_text)
            
        except Exception as e:
            logger.error(f"❌ Ошибка обработки /start: {e}")

    async def _handle_message(self, update, context):
        """Обработка текстовых сообщений"""
        try:
            user_id = update.effective_user.id
            message_text = update.message.text
            
            logger.info(f"💬 Сообщение от {user_id}: {message_text}")
            
            # Простой ответ
            response = f"Получил ваше сообщение: {message_text}"
            await self._send_message(update.effective_chat.id, response)
            
        except Exception as e:
            logger.error(f"❌ Ошибка обработки сообщения: {e}")

    async def _send_message(self, chat_id: int, text: str):
        """Отправка сообщения с учетом тестового режима"""
        try:
            if self.use_test_api:
                # Для тестового режима делаем кастомный запрос
                import aiohttp
                
                url = f"https://api.telegram.org/bot{self.bot_token}/test/sendMessage"
                data = {
                    "chat_id": chat_id,
                    "text": text
                }
                
                async with aiohttp.ClientSession() as session:
                    async with session.post(url, json=data) as response:
                        if response.status == 200:
                            logger.info(f"🧪 Тестовое сообщение отправлено в чат {chat_id}")
                        else:
                            logger.error(f"❌ Ошибка отправки тестового сообщения: {response.status}")
            else:
                # Для обычных ботов используем стандартный метод
                await self.bot.send_message(chat_id=chat_id, text=text)
                logger.info(f"📤 Сообщение отправлено в чат {chat_id}")
                
        except Exception as e:
            logger.error(f"❌ Ошибка отправки сообщения: {e}")

    async def start(self):
        """Запуск бота"""
        try:
            if self.use_test_api:
                # Для тестового бота просто помечаем как запущенный
                # Обработка сообщений будет через webhook или прямые HTTP запросы
                self.is_running = True
                logger.info(f"🧪 Тестовый бот для магазина {self.shop_id} запущен")
                return True
                
            if not self.application:
                logger.error(f"❌ Приложение не инициализировано для магазина {self.shop_id}")
                return False
                
            # Запускаем приложение для обычных ботов
            await self.application.initialize()
            await self.application.start()
            await self.application.updater.start_polling()
            
            self.is_running = True
            logger.info(f"🚀 Бот для магазина {self.shop_id} запущен")
            return True
            
        except Exception as e:
            logger.error(f"❌ Ошибка запуска бота для магазина {self.shop_id}: {e}")
            return False

    async def stop(self):
        """Остановка бота"""
        try:
            if self.application and self.is_running:
                await self.application.updater.stop()
                await self.application.stop()
                await self.application.shutdown()
                
                self.is_running = False
                logger.info(f"🛑 Бот для магазина {self.shop_id} остановлен")
                
        except Exception as e:
            logger.error(f"❌ Ошибка остановки бота для магазина {self.shop_id}: {e}")

    def get_status(self):
        """Получение статуса бота"""
        return {
            "shop_id": self.shop_id,
            "is_running": self.is_running,
            "test_mode": self.use_test_api
        } 