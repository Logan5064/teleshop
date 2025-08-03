# 📱 ИНСТРУКЦИЯ ПО РАБОТЕ С СИСТЕМОЙ МЕНЮ

## 🎯 ОБЗОР СИСТЕМЫ

Система меню в Telegram WebApp конструкторе позволяет создавать навигационные меню для ботов с различными дизайнами и стилями.

### **🌟 ДОСТУПНЫЕ ТИПЫ МЕНЮ:**

#### **🌊 Floating Menus (Плавающие):**
- **`floating-wave`** - Волновой эффект с анимацией
- **`floating-bubble`** - Пузырьковый эффект с blur
- **`floating-minimal`** - Минималистичный стиль

#### **📐 Fullwidth Menus (На всю ширину):**
- **`fullwidth-wave`** - Волновой дизайн на всю ширину
- **`fullwidth-tab`** - Классические табы
- **`fullwidth-dock`** - Док-стиль как в macOS

---

## 🛠️ ДОБАВЛЕНИЕ НОВОГО ТИПА МЕНЮ

### **1️⃣ СОЗДАНИЕ КОМПОНЕНТА**

#### **📁 Структура файлов:**
```
01-user-dashboard/src/blocks/menus/
├── your-menu-type/
│   └── YourMenuType.tsx
└── index.ts
```

#### **🎨 Шаблон компонента:**
```tsx
// YourMenuType.tsx
import React from 'react';

interface YourMenuTypeProps {
  items: Array<{
    id: string;
    label: string;
    icon: string;
    isActive: boolean;
  }>;
  selectedIndex: number;
  onItemClick: (index: number) => void;
  primaryColor: string;
  secondaryColor: string;
  className?: string;
  style?: React.CSSProperties;
}

export const YourMenuType: React.FC<YourMenuTypeProps> = ({
  items,
  selectedIndex,
  onItemClick,
  primaryColor,
  secondaryColor,
  className,
  style
}) => {
  return (
    <div 
      className={className}
      style={{
        // ВАЖНО: используйте position: 'relative' для правильного позиционирования
        position: 'relative',
        margin: '16px', // отступы от краев PhoneFrame
        ...style
      }}
    >
      {/* Ваш дизайн меню */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: primaryColor,
        borderRadius: '16px',
        padding: '12px',
        // Добавьте красивые эффекты
        boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
        backdropFilter: 'blur(10px)',
      }}>
        {items.map((item, index) => (
          <button
            key={item.id}
            onClick={() => onItemClick(index)}
            style={{
              background: 'none',
              border: 'none',
              padding: '8px 12px',
              borderRadius: '12px',
              color: index === selectedIndex ? secondaryColor : '#666',
              backgroundColor: index === selectedIndex ? 'rgba(255,255,255,0.2)' : 'transparent',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
          >
            <div>{item.icon}</div>
            <div style={{ fontSize: '12px', marginTop: '4px' }}>
              {item.label}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
```

### **2️⃣ РЕГИСТРАЦИЯ В СИСТЕМЕ**

#### **📝 Обновите types.ts:**
```typescript
// 01-user-dashboard/src/components/constructor/pages/menu/types.ts

export type MenuDesignType = 
  | 'floating-wave' 
  | 'floating-bubble' 
  | 'floating-minimal'
  | 'fullwidth-wave' 
  | 'fullwidth-tab' 
  | 'fullwidth-dock'
  | 'your-menu-type'; // ← Добавить сюда
```

#### **🏷️ Добавьте в MENU_DESIGN_TYPES:**
```typescript
export const MENU_DESIGN_TYPES = [
  // ... существующие типы
  {
    id: 'your-menu-type',
    label: 'Ваше меню',
    icon: '🎨' // emoji или иконка
  }
];
```

#### **📦 Экспортируйте компонент:**
```typescript
// 01-user-dashboard/src/blocks/menus/index.ts
export { YourMenuType } from './your-menu-type/YourMenuType';
```

### **3️⃣ ИНТЕГРАЦИЯ В PREVIEW**

#### **🖥️ Обновите PreviewPanel:**
```typescript
// 01-user-dashboard/src/components/constructor/panels/PreviewPanel/index.tsx

import { YourMenuType } from '../../../../blocks/menus';

const renderBottomMenu = () => {
  // ... существующие case'ы
  
  case 'your-menu-type':
    return (
      <YourMenuType
        items={pageSettings.menu.items}
        selectedIndex={pageSettings.menu.selectedIndex}
        onItemClick={handleMenuItemClick}
        primaryColor={pageSettings.menu.primaryColor}
        secondaryColor={pageSettings.menu.secondaryColor}
        className={commonClassName}
        style={commonStyle}
      />
    );
};
```

### **4️⃣ ДОБАВЛЕНИЕ В SSR**

#### **🌐 Обновите menuRenderer.js:**
```javascript
// ssr-service/renderers/menuRenderer.js

function renderYourMenuType(menuSettings) {
  const { items, selectedIndex, primaryColor, secondaryColor } = menuSettings;
  
  return `
    <div style="
      position: relative;
      margin: 16px;
      display: flex;
      justify-content: space-around;
      align-items: center;
      background-color: ${primaryColor};
      border-radius: 16px;
      padding: 12px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.15);
    ">
      ${items.map((item, index) => `
        <div style="
          padding: 8px 12px;
          border-radius: 12px;
          color: ${index === selectedIndex ? secondaryColor : '#666'};
          background-color: ${index === selectedIndex ? 'rgba(255,255,255,0.2)' : 'transparent'};
          text-align: center;
        ">
          <div>${item.icon}</div>
          <div style="font-size: 12px; margin-top: 4px;">${item.label}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderMenu(menuSettings) {
  switch (menuSettings.type) {
    // ... существующие case'ы
    case 'your-menu-type':
      return renderYourMenuType(menuSettings);
    default:
      return renderFloatingWave(menuSettings);
  }
}
```

---

## ⚙️ НАСТРОЙКА МЕНЮ В КОНСТРУКТОРЕ

### **🎛️ Доступные настройки:**

#### **📋 Основные параметры:**
- **`menuEnabled`** - Включено ли меню
- **`menuType`** - Тип дизайна меню
- **`menuItems`** - Массив элементов меню
- **`menuSelectedIndex`** - Активный элемент

#### **🎨 Цветовая схема:**
- **`menuPrimaryColor`** - Основной цвет
- **`menuSecondaryColor`** - Цвет акцента
- **`menuBackgroundColor`** - Цвет фона
- **`menuTextColor`** - Цвет текста

#### **💫 Элементы меню:**
```typescript
interface MenuItem {
  id: string;          // Уникальный ID
  label: string;       // Текст кнопки
  icon: string;        // Emoji или иконка
  isActive: boolean;   // Активна ли кнопка
}
```

---

## 🎨 ДИЗАЙН-ГАЙДЛАЙНЫ

### **📐 РАЗМЕРЫ И ОТСТУПЫ:**
```css
/* Рекомендуемые размеры */
.menu-container {
  margin: 16px;              /* Отступы от краев */
  padding: 12px;             /* Внутренние отступы */
  border-radius: 16px;       /* Скругление углов */
  min-height: 60px;          /* Минимальная высота */
}

.menu-item {
  padding: 8px 12px;         /* Отступы элемента */
  min-width: 44px;           /* Минимальная ширина (для touch) */
  min-height: 44px;          /* Минимальная высота (для touch) */
}
```

### **🌈 ЦВЕТОВАЯ ПАЛИТРА:**
```css
/* Рекомендуемые эффекты */
.floating-menu {
  box-shadow: 0 8px 32px rgba(0,0,0,0.15);
  backdrop-filter: blur(10px);
  background: rgba(255,255,255,0.9);
}

.fullwidth-menu {
  box-shadow: 0 -2px 10px rgba(0,0,0,0.1);
  background: #ffffff;
}
```

### **⚡ АНИМАЦИИ:**
```css
/* Плавные переходы */
.menu-item {
  transition: all 0.3s ease;
}

.menu-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

/* Keyframe анимации */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-3px); }
}
```

---

## 🚀 ЛУЧШИЕ ПРАКТИКИ

### **✅ DO (Рекомендуется):**

1. **📱 Мобильная оптимизация:**
   - Используйте `min-width: 44px` для touch-элементов
   - Тестируйте на разных размерах экрана
   - Добавляйте `user-select: none` для кнопок

2. **🎯 Доступность:**
   - Добавляйте `aria-label` для кнопок
   - Используйте семантичные HTML теги
   - Обеспечьте keyboard navigation

3. **⚡ Производительность:**
   - Используйте `transform` вместо изменения `position`
   - Добавляйте `will-change` для анимируемых элементов
   - Оптимизируйте `backdrop-filter`

4. **🎨 Дизайн:**
   - Следуйте Telegram Design Guidelines
   - Используйте системные шрифты
   - Соблюдайте контрастность цветов

### **❌ DON'T (Избегайте):**

1. **🚫 Позиционирование:**
   - НЕ используйте `position: fixed` - меню "вылезет" за PhoneFrame
   - НЕ используйте `position: absolute` без container
   - НЕ забывайте про `overflow: hidden` для анимаций

2. **📏 Размеры:**
   - НЕ делайте элементы меньше 44px
   - НЕ используйте фиксированные размеры в px для width
   - НЕ забывайте про отступы от краев

3. **🎭 Эффекты:**
   - НЕ злоупотребляйте `backdrop-filter` (влияет на производительность)
   - НЕ используйте слишком яркие тени
   - НЕ делайте слишком агрессивные анимации

---

## 🐛 TROUBLESHOOTING

### **❗ Частые проблемы:**

#### **1. Меню "вылезает" за границы PhoneFrame:**
```typescript
// ❌ Неправильно
<div style={{ position: 'fixed', bottom: 0 }}>

// ✅ Правильно  
<div style={{ position: 'relative', margin: '16px' }}>
```

#### **2. Анимации вызывают overflow:**
```css
/* ✅ Добавьте containment */
.menu-container {
  overflow: hidden;
  contain: layout style paint;
}
```

#### **3. Меню не отображается в SSR:**
```javascript
// ✅ Проверьте регистрацию в renderMenu()
case 'your-menu-type':
  return renderYourMenuType(menuSettings);
```

#### **4. Стили не применяются:**
```typescript
// ✅ Убедитесь, что className и style передаются
<YourMenuType
  className={commonClassName}
  style={commonStyle}
  // ... other props
/>
```

---

## 📋 ЧЕКЛИСТ ДОБАВЛЕНИЯ МЕНЮ

### **🎯 Frontend (Constructor):**
- [ ] Создан компонент в `/blocks/menus/your-type/`
- [ ] Добавлен тип в `types.ts`
- [ ] Зарегистрирован в `MENU_DESIGN_TYPES`
- [ ] Экспортирован в `index.ts`
- [ ] Добавлен case в `renderBottomMenu()`
- [ ] Тестирование в PhoneFrame

### **🌐 Backend (SSR):**
- [ ] Создана функция `renderYourMenuType()`
- [ ] Добавлен case в `renderMenu()`
- [ ] Обновлен switch в `webapp.js`
- [ ] Тестирование в реальном боте

### **🎨 Design & UX:**
- [ ] Соответствует Telegram Guidelines
- [ ] Работает на мобильных устройствах
- [ ] Есть hover/active состояния
- [ ] Плавные анимации
- [ ] Доступность (a11y)

### **📁 Деплой:**
- [ ] Скопированы файлы на сервер
- [ ] Перезапущен Docker контейнер
- [ ] Проверка в production

---

## 🔄 ПРОЦЕСС ДЕПЛОЯ

### **📤 Загрузка на сервер:**
```bash
# Frontend файлы
scp -r 01-user-dashboard/src/blocks/menus/your-type/ root@31.128.44.208:/var/www/sitetest/01-user-dashboard/src/blocks/menus/

# SSR файлы  
scp ssr-service/renderers/menuRenderer.js root@31.128.44.208:/var/www/sitetest/ssr-service/renderers/

# Перезапуск
ssh root@31.128.44.208 "cd /var/www/sitetest && docker-compose -f docker-compose.dev.yml restart frontend"
```

---

## 📚 ДОПОЛНИТЕЛЬНЫЕ РЕСУРСЫ

### **🔗 Полезные ссылки:**
- [Telegram Bot API - Payments](https://core.telegram.org/bots/api#payments)
- [Telegram WebApp Guidelines](https://core.telegram.org/bots/webapps)
- [CSS Containment](https://developer.mozilla.org/en-US/docs/Web/CSS/contain)

### **📖 Связанные документы:**
- `PHONEFRAME_VIEWPORT_ANALYSIS.md` - Анализ проблем viewport
- `teleshop.mdc` - Общие правила проекта
- `telegram-bot-webapps.mdc` - Специфика WebApp

---

*📝 Документ обновлен: $(date)*
*🔄 Версия: 1.0*