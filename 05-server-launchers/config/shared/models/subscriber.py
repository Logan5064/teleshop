from sqlalchemy import Column, Integer, String, Boolean, DateTime, Text, ForeignKey, BigInteger
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from shared.utils.database import Base

class BotSubscriber(Base):
    """Модель подписчиков бота (покупателей)"""
    __tablename__ = "bot_subscribers"
    
    id = Column(Integer, primary_key=True, index=True)
    shop_id = Column(Integer, ForeignKey("shops.id"), nullable=False, index=True)
    telegram_user_id = Column(String(50), nullable=False, index=True)
    username = Column(String(100), nullable=True)
    first_name = Column(String(100), nullable=True)
    last_name = Column(String(100), nullable=True)
    language_code = Column(String(10), nullable=True)
    is_active = Column(Boolean, default=True, nullable=False)
    is_blocked = Column(Boolean, default=False, nullable=False)
    last_interaction = Column(DateTime, nullable=True)
    interaction_count = Column(Integer, default=0, nullable=False)
    orders_count = Column(Integer, default=0, nullable=False)
    total_spent = Column(Integer, default=0, nullable=False)  # В копейках
    source = Column(String(100), nullable=True)
    extra_data = Column(Text, nullable=True)  # JSON для дополнительных данных
    first_seen = Column(DateTime, default=func.now(), nullable=False)
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now(), nullable=False)
    
    # Отношения
    shop = relationship("Shop", back_populates="subscribers")
    orders = relationship("Order", back_populates="subscriber")
    cart_items = relationship("UserCart", back_populates="subscriber")
    favorites = relationship("UserFavorites", back_populates="subscriber")
    
    # Индексы
    __table_args__ = (
        # Уникальная комбинация shop_id + telegram_user_id
        {'extend_existing': True}
    )
    
    def __repr__(self):
        return f"<BotSubscriber(id={self.id}, shop_id={self.shop_id}, telegram_user_id={self.telegram_user_id}, name='{self.first_name} {self.last_name}')>"