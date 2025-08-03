-- 🛒 Создание таблиц для корзины и избранного
-- Дата: 2025-01-28

-- Таблица корзины покупателей
CREATE TABLE IF NOT EXISTS user_cart (
    id SERIAL PRIMARY KEY,
    telegram_user_id VARCHAR(50) NOT NULL,
    shop_id INTEGER NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
    product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
    added_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Уникальный индекс: один товар один раз в корзине
    CONSTRAINT _user_shop_product_uc UNIQUE (telegram_user_id, shop_id, product_id)
);

-- Индексы для быстрого поиска
CREATE INDEX idx_user_cart_telegram_user_id ON user_cart(telegram_user_id);
CREATE INDEX idx_user_cart_shop_id ON user_cart(shop_id);
CREATE INDEX idx_user_cart_product_id ON user_cart(product_id);

-- Таблица избранных товаров
CREATE TABLE IF NOT EXISTS user_favorites (
    id SERIAL PRIMARY KEY,
    telegram_user_id VARCHAR(50) NOT NULL,
    shop_id INTEGER NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
    product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    added_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Уникальный индекс: один товар один раз в избранном
    CONSTRAINT _user_shop_product_fav_uc UNIQUE (telegram_user_id, shop_id, product_id)
);

-- Индексы для быстрого поиска
CREATE INDEX idx_user_favorites_telegram_user_id ON user_favorites(telegram_user_id);
CREATE INDEX idx_user_favorites_shop_id ON user_favorites(shop_id);
CREATE INDEX idx_user_favorites_product_id ON user_favorites(product_id);

-- Триггер для обновления updated_at в user_cart
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_user_cart_updated_at BEFORE UPDATE
    ON user_cart FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();