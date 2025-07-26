# 📚 **ПОЛНАЯ ИНСТРУКЦИЯ ПО РАБОТЕ С БЛОКАМИ TELESHOP**

## 🏗️ **АРХИТЕКТУРА СИСТЕМЫ БЛОКОВ**

### **Двойная структура Frontend + SSR:**
```
Frontend (Next.js)                    SSR Service (Node.js)
├── 01-user-dashboard/                ├── ssr-service/
│   └── src/blocks/                   │   └── blocks/
│       ├── discounts/                │       ├── discounts/
│       ├── menus/                    │       ├── menus/
│       ├── categories/               │       ├── categories/
│       └── sliders/                  │       └── sliders/
└── components/constructor/           └── renderer.js
```

### **Принцип работы:**
1. **Frontend** - интерактивный конструктор для админов
2. **SSR** - server-side rendering для WebApp пользователей  
3. **Синхронизация** - блоки должны выглядеть **ИДЕНТИЧНО**

---

## 🆕 **ДОБАВЛЕНИЕ НОВОГО БЛОКА**

### **ШАГ 1: Создание Frontend компонента**

#### **1.1 Структура папки:**
```typescript
// 01-user-dashboard/src/blocks/{category}/{block-name}/{BlockName}.tsx
01-user-dashboard/src/blocks/discounts/new-offer/NewOffer.tsx
```

#### **1.2 Шаблон Frontend компонента:**
```typescript
'use client'

/**
 * 🎯 NEW OFFER - Новое предложение (НОВАЯ СТРУКТУРА)
 * Описание блока и его назначения
 * С ИНТЕГРАЦИЕЙ teleshop-design-system и Telegram Core
 */

import React from 'react'
import { BaseBlockProps } from '../../shared/types'
import { 
  TelegramColors,
  Shadows,
  BorderRadius,
  Spacing,
  Transitions,
  FontSizes,
  FontWeights,
  getResponsiveSize
} from '../../../lib/teleshop-design-system'
import { useScreenSize } from '../../../components/telegram'

// SVG Иконка (обязательно настоящая SVG, НЕ emoji!)
const NewOfferIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="[SVG PATH DATA]"/>
  </svg>
)

export interface NewOfferData {
  title?: string
  description?: string
  discount?: string
  primaryColor?: string
  secondaryColor?: string
  // другие props...
}

export interface NewOfferProps extends BaseBlockProps {
  data: NewOfferData
}

export const NewOffer: React.FC<NewOfferProps> = ({
  data,
  className = '',
  style = {},
  onTap
}) => {
  const screenSize = useScreenSize()
  
  const {
    title = 'Новое предложение',
    description = 'Описание по умолчанию',
    discount = '25%',
    primaryColor = '#3B82F6',
    secondaryColor = '#60A5FA'
  } = data || {}

  // ОБЯЗАТЕЛЬНЫЕ стили с design system
  const containerStyle: React.CSSProperties = {
    margin: `${Spacing.sm} 0`,
    borderRadius: BorderRadius.telegram.card,
    position: 'relative',
    cursor: onTap ? 'pointer' : 'default',
    padding: Spacing.lg,
    color: '#FFFFFF',
    background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
    boxShadow: Shadows.telegram.card,
    transition: Transitions.all,
    fontFamily: 'system-ui, -apple-system, sans-serif',
    ...style
  }

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md
  }

  const titleStyle: React.CSSProperties = {
    fontSize: FontSizes.telegram.normal,
    fontWeight: FontWeights.bold,
    margin: 0,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  // Hover анимации
  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(-2px)'
    e.currentTarget.style.boxShadow = Shadows.telegram.floating
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'translateY(0)'
    e.currentTarget.style.boxShadow = Shadows.telegram.card
  }

  return (
    <div 
      className={className}
      style={containerStyle}
      onClick={onTap}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Header с иконкой */}
      <div style={headerStyle}>
        <NewOfferIcon size={getResponsiveSize(24, screenSize.screenWidth)} />
        <span style={titleStyle}>{title}</span>
      </div>

      {/* Остальная структура блока */}
      {/* ... */}
    </div>
  )
} 
```

### **ШАГ 2: Создание SSR компонента**

#### **2.1 Структура файла:**
```javascript
// ssr-service/blocks/{category}/{BlockName}.js
ssr-service/blocks/discounts/NewOffer.js
```

#### **2.2 Шаблон SSR компонента:**
```javascript
/**
 * 🎯 NEW OFFER - SSR версия для server-side rendering
 * ТОЧНАЯ КОПИЯ Frontend блока с настоящими SVG иконками
 */

const React = require('react')

// 🎨 Design System константы (ТОЧНЫЕ копии из frontend)
const TelegramColors = {
  background: '#FFFFFF',
  secondaryBackground: '#F0F0F0',
  text: '#000000',
  hint: '#999999',
  link: '#007AFF',
  button: '#007AFF',
  buttonText: '#FFFFFF',
  destructive: '#FF3B30'
}

const Shadows = {
  telegram: {
    card: '0 4px 16px rgba(0, 0, 0, 0.15)',
    floating: '0 8px 24px rgba(0, 0, 0, 0.15)'
  }
}

const BorderRadius = {
  telegram: {
    button: '12px',
    card: '16px',
    modal: '20px',
    avatar: '50%'
  }
}

const Spacing = {
  xs: '4px',
  sm: '8px', 
  md: '16px',
  lg: '24px',
  xl: '32px',
  telegram: {
    mini: '2px',
    small: '6px',
    normal: '12px',
    medium: '18px',
    large: '24px',
    huge: '36px'
  }
}

const Transitions = {
  all: 'all 0.2s ease'
}

const FontSizes = {
  xs: '12px',
  sm: '14px', 
  base: '16px',
  lg: '18px',
  telegram: {
    small: '13px',
    normal: '16px',
    large: '18px'
  }
}

const FontWeights = {
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700'
}

// 🎯 Настоящая SVG иконка (ТОЧНАЯ копия из frontend)
const NewOfferIcon = ({ size = 24 }) => {
  return React.createElement('svg', {
    width: size,
    height: size,
    fill: 'currentColor',
    viewBox: '0 0 24 24'
  }, 
    React.createElement('path', {
      d: '[ТОЧНО ТАКОЙ ЖЕ SVG PATH КАК В FRONTEND]'
    })
  )
}

// Адаптивные размеры (упрощенная версия getResponsiveSize)
const getResponsiveSize = (baseSize, screenWidth = 390) => {
  if (screenWidth < 320) return Math.floor(baseSize * 0.8)
  if (screenWidth < 375) return Math.floor(baseSize * 0.9)
  if (screenWidth > 480) return Math.floor(baseSize * 1.1)
  return baseSize
}

// 🎯 Главный компонент (ТОЧНАЯ КОПИЯ frontend структуры)
const NewOffer = ({ data = {} }) => {
  const {
    title = 'Новое предложение',
    description = 'Описание по умолчанию',
    discount = '25%',
    primaryColor = '#3B82F6',
    secondaryColor = '#60A5FA'
  } = data

  const screenWidth = 390 // Симуляция экрана

  // ТОЧНЫЕ СТИЛИ ИЗ FRONTEND
  const containerStyle = {
    margin: `${Spacing.sm} 0`,
    borderRadius: BorderRadius.telegram.card,
    position: 'relative',
    cursor: 'default',
    padding: Spacing.lg,
    color: '#FFFFFF',
    background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
    boxShadow: Shadows.telegram.card,
    transition: Transitions.all,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  const headerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md
  }

  const titleStyle = {
    fontSize: FontSizes.telegram.normal,
    fontWeight: FontWeights.bold,
    margin: 0,
    fontFamily: 'system-ui, -apple-system, sans-serif'
  }

  return React.createElement('div', {
    style: containerStyle
  }, [
    // Header с иконкой (точная копия frontend)
    React.createElement('div', {
      key: 'header',
      style: headerStyle
    }, [
      React.createElement(NewOfferIcon, { 
        key: 'icon', 
        size: getResponsiveSize(24, screenWidth) 
      }),
      React.createElement('span', {
        key: 'title',
        style: titleStyle
      }, title)
    ]),

    // Остальная структура (точная копия frontend)
    // ...
  ])
}

module.exports = NewOffer
```

### **ШАГ 3: Регистрация в renderer.js**

#### **3.1 Импорт компонента:**
```javascript
// ssr-service/renderer.js

// Добавить импорт
const NewOffer = require('./blocks/discounts/NewOffer')
```

#### **3.2 Добавление в switch:**
```javascript
// В switch блоке добавить:
case 'new-offer':
  component = React.createElement(NewOffer, { data })
  break
```

### **ШАГ 4: Добавление в конструктор**

#### **4.1 Регистрация в блоках конструктора:**
```typescript
// 01-user-dashboard/src/components/constructor/blocks/discounts/NewOffer.tsx
// (создать аналогичный файл для конструктора)
```

#### **4.2 Добавление в списки блоков:**
```typescript
// Найти где регистрируются блоки для конструктора и добавить новый блок
```

---

## ⚙️ **СОЗДАНИЕ НАСТРОЕК БЛОКОВ**

### **🎯 Каждый блок может иметь персональные настройки:**

После создания блока нужно добавить **панель настроек** в конструкторе, чтобы пользователи могли кастомизировать его внешний вид и поведение.

### **ШАГ 1: Создание компонента настроек**

#### **1.1 Структура папки:**
```typescript
// 01-user-dashboard/src/components/constructor/settings/blocks/{block-name}/
01-user-dashboard/src/components/constructor/settings/blocks/spring-sale/SpringSaleSettings.tsx
```

#### **1.2 Шаблон компонента настроек:**
```typescript
'use client'

import React from 'react'
import { SettingsSection, SettingsGroup, SettingsField, ColorPicker } from '../../shared'
import { getBlockDefaults } from '@/lib/constructor/blockDefaults'
import { ArrowPathIcon, TrashIcon } from '@heroicons/react/24/outline'

// Типы данных для блока
export interface BlockNameData {
  title: string
  description: string
  primaryColor: string
  secondaryColor: string
  // другие настройки...
}

export interface BlockNameSettingsProps {
  data: BlockNameData
  onUpdate: (newData: Partial<BlockNameData>) => void
  onDelete?: () => void
}

export default function BlockNameSettings({ 
  data, 
  onUpdate, 
  onDelete 
}: BlockNameSettingsProps) {
  
  const handleResetToDefaults = () => {
    const defaults = getBlockDefaults('block-name')
    onUpdate(defaults)
  }

  return (
    <div className="space-y-6">
      {/* Основные настройки */}
      <SettingsSection title="📝 Основные настройки">
        <SettingsGroup title="Тексты" variant="content">
          <SettingsField 
            label="Заголовок"
            description="Основной текст блока"
          >
            <input
              type="text"
              value={data.title || ''}
              onChange={(e) => onUpdate({ title: e.target.value })}
              placeholder="Введите заголовок..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </SettingsField>

          <SettingsField 
            label="Описание"
            description="Дополнительная информация"
          >
            <textarea
              value={data.description || ''}
              onChange={(e) => onUpdate({ description: e.target.value })}
              placeholder="Введите описание..."
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </SettingsField>
        </SettingsGroup>
      </SettingsSection>

      {/* Цветовая схема */}
      <SettingsSection title="🎨 Цвета">
        <SettingsGroup title="Градиент" variant="appearance">
          <SettingsField 
            label="Основной цвет"
            description="Цвет градиента слева"
          >
            <ColorPicker
              label="Основной цвет"
              value={data.primaryColor || '#3B82F6'}
              onChange={(color) => onUpdate({ primaryColor: color })}
            />
          </SettingsField>

          <SettingsField 
            label="Второй цвет"
            description="Цвет градиента справа"
          >
            <ColorPicker
              label="Второй цвет"
              value={data.secondaryColor || '#60A5FA'}
              onChange={(color) => onUpdate({ secondaryColor: color })}
            />
          </SettingsField>
        </SettingsGroup>
      </SettingsSection>

      {/* Действия */}
      <SettingsSection title="⚙️ Действия">
        <SettingsGroup title="Управление" variant="default">
          <div className="flex gap-2">
            <button
              onClick={handleResetToDefaults}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
            >
              <ArrowPathIcon className="w-4 h-4" />
              Сбросить
            </button>
            
            {onDelete && (
              <button
                onClick={onDelete}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors"
              >
                <TrashIcon className="w-4 h-4" />
                Удалить
              </button>
            )}
          </div>
        </SettingsGroup>
      </SettingsSection>
    </div>
  )
}
```

### **ШАГ 2: Регистрация в SettingsPanel**

#### **2.1 Добавить импорт:**
```typescript
// 01-user-dashboard/src/components/constructor/panels/SettingsPanel.tsx

import BlockNameSettings from '../settings/blocks/block-name/BlockNameSettings'
```

#### **2.2 Добавить в маппинг:**
```typescript
const SETTINGS_COMPONENTS_MAP = {
  'asymmetrical-grid': AsymmetricalGridSettings,
  'banner-carousel': BannerCarouselSettings,
  'hero-banner': HeroBannerSettings,
  'spring-sale': SpringSaleSettings,
  'block-name': BlockNameSettings,  // ← ДОБАВИТЬ ЭТУ СТРОЧКУ
  // другие блоки...
}
```

#### **2.3 Добавить название блока:**
```typescript
const getBlockTypeName = (type: string): string => {
  const names: Record<string, string> = {
    'asymmetrical-grid': 'Асимметричная сетка',
    'banner-carousel': 'Карусель баннеров',
    'hero-banner': 'Hero Баннеры',
    'spring-sale': 'Весенняя акция',
    'block-name': 'Название Блока',  // ← ДОБАВИТЬ ЭТУ СТРОЧКУ
    // другие блоки...
  }
  return names[type] || type
}
```

#### **2.4 Добавить обработчик рендеринга:**
```typescript
// В функции renderBlockSettings() добавить:

// BLOCK NAME блок
if (selectedBlock.type === 'block-name') {
  const SettingsComponent = SETTINGS_COMPONENTS_MAP['block-name'] as React.ComponentType<any>
  const data = selectedBlock.data as any
  
  return (
    <div className="space-y-6">
      {/* Информация о блоке */}
      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-gray-900">{getBlockTypeName(selectedBlock.type)}</h3>
          <div className="flex gap-1">
            <button
              onClick={() => onDuplicateBlock(selectedBlock.id)}
              className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
              title="Дублировать блок"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </button>
            <button
              onClick={() => onDeleteBlock(selectedBlock.id)}
              className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
              title="Удалить блок"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Компонент настроек */}
      <SettingsComponent
        data={data}
        onUpdate={(updates: any) => {
          onEditBlock(selectedBlock.id, { ...data, ...updates })
        }}
        onDelete={() => onDeleteBlock(selectedBlock.id)}
      />
    </div>
  )
}
```

### **🎨 ДОСТУПНЫЕ КОМПОНЕНТЫ НАСТРОЕК:**

#### **Базовые поля:**
```typescript
// Текстовое поле
<SettingsField label="Заголовок" description="Основной текст">
  <input
    type="text"
    value={data.title || ''}
    onChange={(e) => onUpdate({ title: e.target.value })}
    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
  />
</SettingsField>

// Многострочное поле
<SettingsField label="Описание" description="Подробный текст">
  <textarea
    value={data.description || ''}
    onChange={(e) => onUpdate({ description: e.target.value })}
    rows={3}
    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
  />
</SettingsField>

// Color Picker
<SettingsField label="Цвет" description="Выберите цвет">
  <ColorPicker
    label="Цвет"
    value={data.color || '#3B82F6'}
    onChange={(color) => onUpdate({ color })}
  />
</SettingsField>
```

#### **Слайдеры и диапазоны:**
```typescript
// Слайдер процентов
<SettingsField label={`Скидка: ${data.discount || '50%'}`}>
  <div className="space-y-2">
    <input
      type="range"
      min="1"
      max="99"
      value={parseInt(data.discount?.replace('%', '') || '50')}
      onChange={(e) => onUpdate({ discount: `${e.target.value}%` })}
      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
    />
    <div className="flex justify-between text-xs text-gray-500">
      <span>1%</span>
      <span className="font-medium text-blue-600">{data.discount || '50%'}</span>
      <span>99%</span>
    </div>
  </div>
</SettingsField>

// Число с ограничениями
<SettingsField label="Количество элементов" description="От 1 до 10">
  <input
    type="number"
    min="1"
    max="10"
    value={data.count || 5}
    onChange={(e) => onUpdate({ count: parseInt(e.target.value) })}
    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
  />
</SettingsField>
```

#### **Переключатели и чекбоксы:**
```typescript
// Переключатель
<SettingsField label="Показать иконку" description="Включить/выключить иконку">
  <label className="flex items-center">
    <input
      type="checkbox"
      checked={data.showIcon || false}
      onChange={(e) => onUpdate({ showIcon: e.target.checked })}
      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
    />
    <span className="ml-2 text-sm text-gray-700">
      {data.showIcon ? 'Показать' : 'Скрыть'}
    </span>
  </label>
</SettingsField>

// Выбор из вариантов
<SettingsField label="Стиль кнопки" description="Выберите стиль">
  <select
    value={data.buttonStyle || 'default'}
    onChange={(e) => onUpdate({ buttonStyle: e.target.value })}
    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
  >
    <option value="default">По умолчанию</option>
    <option value="outline">Контур</option>
    <option value="ghost">Прозрачная</option>
    <option value="solid">Заливка</option>
  </select>
</SettingsField>
```

### **🔧 ТИПЫ ВАРИАНТОВ SETTINGSGROUP:**

```typescript
// Варианты для разных типов настроек
<SettingsGroup title="Контент" variant="content">     // Для текстов и контента
<SettingsGroup title="Внешний вид" variant="appearance"> // Для цветов и стилей  
<SettingsGroup title="Размещение" variant="layout">      // Для позиций и размеров
<SettingsGroup title="Эффекты" variant="effects">        // Для анимаций и эффектов
<SettingsGroup title="Анимация" variant="animation">     // Для настроек анимации
<SettingsGroup title="Общее" variant="default">          // Для остальных настроек
```

### **📚 ПРИМЕРЫ ГОТОВЫХ НАСТРОЕК:**

#### **SpringSale (реальный пример):**
- ✅ **Тексты**: title, description, buttonText
- ✅ **Слайдер**: discount (1-99%)
- ✅ **Цвета**: primaryColor, secondaryColor
- ✅ **Действия**: сброс, удаление

#### **Типичные настройки для разных блоков:**

**Для скидочных блоков:**
- Заголовок, описание, процент скидки
- Цвета градиента, цвет текста
- Код промо, срок действия

**Для меню блоков:**
- Список элементов меню
- Активный элемент, стиль выделения
- Цвет фона, цвет текста

**Для категорий блоков:**
- Список категорий с иконками
- Количество колонок, стиль отображения
- Цвета категорий, размер иконок

**Для слайдеров:**
- Список изображений/контента
- Автопрокрутка, скорость, эффекты
- Индикаторы, стрелки навигации

---

## 🔄 **ОБНОВЛЕНИЕ СУЩЕСТВУЮЩЕГО БЛОКА**

### **ШАГ 1: Изменения во Frontend**
1. Отредактировать файл в `01-user-dashboard/src/blocks/{category}/{block-name}/`
2. **ОБЯЗАТЕЛЬНО** использовать design system константы
3. **ОБЯЗАТЕЛЬНО** использовать настоящие SVG иконки

### **ШАГ 2: Синхронизация с SSR**
1. Открыть соответствующий файл в `ssr-service/blocks/{category}/`
2. **ТОЧНО СКОПИРОВАТЬ** все изменения из frontend:
   - SVG иконки (каждый path элемент)
   - Стили (каждое CSS свойство)
   - Структуру (порядок элементов)
   - Цвета по умолчанию
   - Размеры и отступы

### **ШАГ 3: Проверка соответствия**
```bash
# Frontend (конструктор): http://localhost:3000
# SSR WebApp: http://localhost:3001/webapp/{shop_id}
```

**ВАЖНО:** Блоки должны выглядеть **АБСОЛЮТНО ИДЕНТИЧНО**!

---

## 🎨 **ДИЗАЙН-СИСТЕМА ТРЕБОВАНИЯ**

### **Обязательные константы:**

#### **TelegramColors:**
```javascript
const TelegramColors = {
  background: '#FFFFFF',
  secondaryBackground: '#F0F0F0', 
  text: '#000000',
  hint: '#999999',
  link: '#007AFF',
  button: '#007AFF',
  buttonText: '#FFFFFF',
  destructive: '#FF3B30'
}
```

#### **Shadows:**
```javascript
const Shadows = {
  telegram: {
    card: '0 4px 16px rgba(0, 0, 0, 0.15)',
    floating: '0 8px 24px rgba(0, 0, 0, 0.15)'
  }
}
```

#### **BorderRadius:**
```javascript
const BorderRadius = {
  telegram: {
    button: '12px',
    card: '16px', 
    modal: '20px',
    avatar: '50%'
  }
}
```

#### **Spacing:**
```javascript
const Spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px', 
  lg: '24px',
  xl: '32px',
  telegram: {
    mini: '2px',
    small: '6px',
    normal: '12px',
    medium: '18px', 
    large: '24px',
    huge: '36px'
  }
}
```

#### **FontSizes:**
```javascript
const FontSizes = {
  xs: '12px',
  sm: '14px',
  base: '16px',
  lg: '18px',
  telegram: {
    small: '13px',
    normal: '16px', 
    large: '18px'
  }
}
```

#### **FontWeights:**
```javascript
const FontWeights = {
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700'
}
```

---

## 🔧 **ТЕХНИЧЕСКИЕ ТРЕБОВАНИЯ**

### **Frontend (TypeScript):**
- ✅ Использовать `React.FC<Props>` типизацию
- ✅ Импортировать все из `teleshop-design-system`
- ✅ Использовать `useScreenSize()` для адаптивности
- ✅ Добавлять hover анимации
- ✅ Использовать `BaseBlockProps` интерфейс

### **SSR (JavaScript):**
- ✅ Использовать `React.createElement()` 
- ✅ **НЕ ИСПОЛЬЗОВАТЬ** JSX синтаксис
- ✅ Копировать **ВСЕ** константы из frontend
- ✅ Использовать `getResponsiveSize()` функцию
- ✅ Экспортировать через `module.exports`

### **SVG Иконки:**
```javascript
// ✅ ПРАВИЛЬНО (настоящая SVG):
const Icon = ({ size = 24 }) => {
  return React.createElement('svg', {
    width: size,
    height: size,
    fill: 'currentColor',
    viewBox: '0 0 24 24'
  }, 
    React.createElement('path', {
      d: 'M12 2l3.09 6.26L22 9.27l-5 4.87...'
    })
  )
}

// ❌ НЕПРАВИЛЬНО (emoji):
const BadIcon = () => '🎫'
```

---

## 🎬 **АНИМАЦИИ В БЛОКАХ TELESHOP**

### **🎯 ФИЛОСОФИЯ АНИМАЦИИ:**

Создаем **"живые" и отзывчивые интерфейсы**, которые ощущаются как **нативные мобильные приложения**, а не веб-страницы. Анимация должна быть **целенаправленной, плавной и оптимизированной** для мобильных устройств.

**🔑 Ключевой принцип:** Мы проектируем для **касаний, свайпов и скролла**, а не для наведения курсора мыши.

### **✅ РАЗРЕШЕННЫЕ И РЕКОМЕНДУЕМЫЕ АНИМАЦИИ:**

#### **1. CSS-анимации (Работают "из коробки")**

**Transitions (Плавные переходы):**
```javascript
// В SSR блоках добавляем в стили:
const buttonStyle = {
  backgroundColor: 'rgba(255, 255, 255, 0.2)',
  transition: 'all 0.2s ease-out', // ✅ Плавные переходы
  transform: 'scale(1)',
  cursor: 'pointer'
}

// Для Frontend блоков:
const handleMouseEnter = (e) => {
  // НЕ ИСПОЛЬЗУЕМ :hover! Используем :active
}

const handleTouchStart = (e) => {
  e.currentTarget.style.transform = 'scale(0.95)' // ✅ Эффект нажатия
}

const handleTouchEnd = (e) => {
  e.currentTarget.style.transform = 'scale(1)'
}
```

**Keyframes (Появление блоков):**
```javascript
// Анимация появления блока (добавить в containerStyle)
const containerStyle = {
  // ... остальные стили
  animation: 'fadeInUp 0.5s ease-out forwards',
}

// В CSS (добавить в head документа)
const keyframes = `
@keyframes fadeInUp {
  from { 
    opacity: 0; 
    transform: translateY(20px); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
}
`
```

#### **2. Интерактивные анимации (Frontend)**

**State-driven анимации:**
```typescript
// В Frontend блоках
export const AnimatedBlock: React.FC<Props> = ({ data }) => {
  const [isActive, setIsActive] = useState(false)
  
  const containerStyle: React.CSSProperties = {
    // ... базовые стили
    transform: isActive ? 'scale(1.02)' : 'scale(1)',
    transition: Transitions.all,
    boxShadow: isActive ? Shadows.telegram.floating : Shadows.telegram.card
  }

  const handleTap = () => {
    setIsActive(true)
    setTimeout(() => setIsActive(false), 150) // Эффект нажатия
    onTap?.()
  }
}
```

**Scroll-triggered анимации:**
```typescript
// С использованием Intersection Observer
const [isVisible, setIsVisible] = useState(false)
const ref = useRef<HTMLDivElement>(null)

useEffect(() => {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      setIsVisible(true)
    }
  })
  
  if (ref.current) observer.observe(ref.current)
  return () => observer.disconnect()
}, [])

const animatedStyle = {
  opacity: isVisible ? 1 : 0,
  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
  transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
}
```

### **🚫 ЗАПРЕЩЕННЫЕ АНИМАЦИИ:**

#### **❌ 1. Hover-анимации:**
```javascript
// ❌ НЕ ДЕЛАТЬ ТАК:
const badStyle = {
  ':hover': {
    transform: 'scale(1.1)', // НЕ РАБОТАЕТ на мобильных!
    backgroundColor: '#ff0000'
  }
}

// ✅ ДЕЛАТЬ ТАК:
const goodStyle = {
  transition: 'all 0.2s ease-out'
}

const handleTouchStart = (e) => {
  e.currentTarget.style.transform = 'scale(0.98)' // Эффект нажатия
}
```

#### **❌ 2. Mouse-tracking анимации:**
```javascript
// ❌ НЕ ДЕЛАТЬ ТАК:
const handleMouseMove = (e) => {
  // Параллакс по курсору - НЕ РАБОТАЕТ на телефоне!
  const x = e.clientX
  const y = e.clientY
  setParallax({ x, y })
}

// ✅ ДЕЛАТЬ ТАК:
const handleScroll = () => {
  // Параллакс по скроллу - работает на всех устройствах
  const scrollY = window.scrollY
  setParallax(scrollY * 0.5)
}
```

#### **❌ 3. Навязчивые анимации:**
```javascript
// ❌ НЕ ДЕЛАТЬ ТАК:
const annoyingStyle = {
  animation: 'shake 0.5s infinite', // Бесконечное дрожание
}

// ✅ ДЕЛАТЬ ТАК:
const goodStyle = {
  animation: isJustAdded ? 'shakeOnce 0.3s ease-out' : 'none', // Однократно
}
```

### **📋 ПРАВИЛА РЕАЛИЗАЦИИ В БЛОКАХ:**

#### **1. Design System константы:**
```javascript
// Добавить в design system (для всех блоков)
const Transitions = {
  quick: 'all 0.15s ease-out',    // Быстрые отклики (кнопки)
  normal: 'all 0.25s ease-out',   // Обычные переходы
  slow: 'all 0.4s ease-in-out',   // Смена панелей
  bounce: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)' // Упругие эффекты
}

const Animations = {
  fadeIn: 'fadeIn 0.5s ease-out forwards',
  slideUp: 'slideUp 0.4s ease-out forwards',
  pulse: 'pulse 0.6s ease-in-out'
}
```

#### **2. Производительные свойства:**
```javascript
// ✅ АНИМИРУЕМ (GPU-ускоренные):
const performantStyle = {
  transform: 'translateX(10px) scale(1.05)', // ✅
  opacity: 0.8,                              // ✅
  filter: 'blur(2px)',                       // ✅
  transition: 'transform 0.2s, opacity 0.2s'
}

// ❌ НЕ АНИМИРУЕМ (вызывают перерисовку):
const slowStyle = {
  width: '200px',        // ❌ Медленно
  height: '100px',       // ❌ Медленно
  margin: '10px',        // ❌ Медленно
  padding: '20px'        // ❌ Медленно
}
```

#### **3. Шаблон анимированного блока:**
```javascript
// SSR версия с CSS-анимациями
const AnimatedBlock = ({ data = {} }) => {
  const containerStyle = {
    // ... обычные стили
    transition: Transitions.normal,
    animation: 'fadeInUp 0.5s ease-out forwards',
    // Активные состояния через CSS
    ':active': {
      transform: 'scale(0.98)',
      transition: Transitions.quick
    }
  }

  return React.createElement('div', {
    style: containerStyle,
    onTouchStart: (e) => {
      // Мгновенный отклик на касание
      e.currentTarget.style.transform = 'scale(0.98)'
    },
    onTouchEnd: (e) => {
      e.currentTarget.style.transform = 'scale(1)'
    }
  }, [
    // ... содержимое блока
  ])
}
```

```typescript
// Frontend версия с React-анимациями  
export const AnimatedBlock: React.FC<Props> = ({ data, onTap }) => {
  const [isPressed, setIsPressed] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  
  const containerStyle: React.CSSProperties = {
    // ... обычные стили
    transform: isPressed ? 'scale(0.98)' : 'scale(1)',
    opacity: isVisible ? 1 : 0,
    transition: Transitions.normal,
    ...style
  }

  const handleTouchStart = () => setIsPressed(true)
  const handleTouchEnd = () => {
    setIsPressed(false)
    onTap?.()
  }

  // Появление при скролле
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      style={containerStyle}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleTouchStart} // Поддержка десктопа
      onMouseUp={handleTouchEnd}
    >
      {/* ... содержимое */}
    </div>
  )
}
```

#### **4. Keyframes для SSR:**
```javascript
// Добавлять в <head> документа в SSR
const cssAnimations = `
<style>
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideInLeft {
  from { opacity: 0; transform: translateX(-30px); }
  to { opacity: 1; transform: translateX(0); }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

@keyframes shakeOnce {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-3px); }
  75% { transform: translateX(3px); }
}
</style>
`
```

### **🧪 ТЕСТИРОВАНИЕ АНИМАЦИЙ:**

#### **Проверочный список:**
- [ ] **На реальном телефоне**: Анимация плавная и не тормозит
- [ ] **Касание работает**: `:active` состояния срабатывают при тапе
- [ ] **Нет hover-эффектов**: Элементы не "залипают" после касания
- [ ] **Время выполнения**: Анимации не длиннее 0.5с для UX
- [ ] **Батарея**: Нет бесконечных анимаций, разряжающих батарею

#### **Инструменты:**
```bash
# Тестирование производительности
# Chrome DevTools > Performance > Record
# Проверяем FPS и GPU usage

# Эмуляция медленных устройств
# Chrome DevTools > Performance > CPU throttling: 4x slowdown
```

### **⚡ БЫСТРЫЕ РЕЦЕПТЫ:**

#### **Эффект нажатия кнопки:**
```javascript
const buttonPressStyle = {
  transition: 'transform 0.1s ease-out',
  ':active': {
    transform: 'scale(0.95)'
  }
}
```

#### **Плавное появление блока:**
```javascript
const fadeInStyle = {
  animation: 'fadeInUp 0.4s ease-out forwards'
}
```

#### **Упругий эффект при добавлении в корзину:**
```javascript
const bounceStyle = {
  transition: 'transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  transform: isAdded ? 'scale(1.1)' : 'scale(1)'
}
```

#### **Smooth scroll для каруселей:**
```javascript
const carouselStyle = {
  scrollBehavior: 'smooth',
  scrollSnapType: 'x mandatory'
}
```

---

## 🧪 **ТЕСТИРОВАНИЕ**

### **Проверочный список:**

#### **1. Визуальное соответствие:**
- [ ] Открыть конструктор: `http://localhost:3000`
- [ ] Добавить блок в дизайн
- [ ] Сохранить и открыть WebApp: `http://localhost:3001/webapp/{shop_id}`
- [ ] Блоки выглядят **ИДЕНТИЧНО**

#### **2. Адаптивность:**
- [ ] Проверить на разных размерах экрана
- [ ] Иконки масштабируются правильно
- [ ] Шрифты адаптируются

#### **3. Интерактивность:**
- [ ] Hover эффекты работают (только frontend)
- [ ] Клики обрабатываются
- [ ] Анимации плавные

### **Инструменты отладки:**
```bash
# Логи SSR service:
docker-compose logs ssr-service

# Перезапуск контейнера:
docker-compose restart ssr-service

# Проверка рендеринга:
curl http://localhost:3001/webapp/123
```

---

## ⚠️ **КРИТИЧЕСКИЕ ПРАВИЛА**

### **🚫 ЗАПРЕЩЕНО:**
1. **Упрощать блоки** - только полные копии
2. **Использовать emoji** вместо SVG иконок
3. **Хардкодить размеры** - только через design system
4. **Пропускать hover анимации** во frontend
5. **Делать разные цвета** по умолчанию в Frontend/SSR

### **✅ ОБЯЗАТЕЛЬНО:**
1. **Точные копии** между Frontend и SSR
2. **Настоящие SVG иконки** с path элементами  
3. **Полная design system** во всех блоках
4. **Адаптивные размеры** через `getResponsiveSize()`
5. **Семейство шрифтов** `'system-ui, -apple-system, sans-serif'`

### **🔄 ПРОЦЕСС РАЗРАБОТКИ:**
1. **Сначала Frontend** - создать и протестировать
2. **Потом SSR** - точная копия без упрощений
3. **Тестирование** - визуальное сравнение
4. **Итерации** - до полного соответствия

---

## 📁 **СТРУКТУРА ФАЙЛОВ БЛОКОВ**

```
📂 DISCOUNTS (Скидки)
├── spring-sale/         🌸 Весенняя распродажа  
├── promo-code/          🎫 Промо-код
├── flash-sale/          ⚡ Мгновенная распродажа
├── sale-timer/          ⏰ Таймер распродажи
├── elegant-offer/       ✨ Элегантное предложение  
└── retro-coupon/        🎪 Ретро купон

📂 MENUS (Меню)
├── animated-menu/       ✨ Анимированное меню
├── glow-menu/          🌟 Светящееся меню
├── shadow-menu/        🎭 Теневое меню
├── segmented-menu/     📊 Сегментированное меню
└── [другие меню...]

📂 CATEGORIES (Категории)  
├── grid-categories/     🏗️ Сетка категорий
├── card-style-categories/ 🎯 Карточки категорий
├── minimal-categories/  ⚡ Минимальные категории
├── icon-categories/     🎨 Иконочные категории
└── [другие категории...]

📂 SLIDERS (Слайдеры)
├── hero-slider/         🎬 Главный слайдер
├── product-carousel/    🛍️ Карусель товаров  
├── testimonial-slider/  💬 Слайдер отзывов
└── [другие слайдеры...]
```

---

## 🚀 **БЫСТРЫЙ СТАРТ**

### **Добавить новый блок за 5 минут:**

1. **Скопировать существующий блок**
2. **Переименовать файлы и компоненты**
3. **Изменить SVG иконку**
4. **Обновить цвета по умолчанию**
5. **Добавить в renderer.js**
6. **Проверить в браузере**

### **Пример команд:**
```bash
# Скопировать существующий блок
cp -r 01-user-dashboard/src/blocks/discounts/promo-code 01-user-dashboard/src/blocks/discounts/new-offer

# Скопировать SSR версию  
cp ssr-service/blocks/discounts/PromoCode.js ssr-service/blocks/discounts/NewOffer.js

# Отредактировать файлы (поменять названия, иконки, цвета)
# Добавить в renderer.js импорт и case
# Тестировать!
```

---

## 🔍 **ЧАСТЫЕ ОШИБКИ И РЕШЕНИЯ**

### **❌ Блоки выглядят по-разному:**
**Решение:** Сравнить каждое CSS свойство построчно

### **❌ Иконки не отображаются:**
**Решение:** Проверить что используется `React.createElement` для SVG

### **❌ Размеры не адаптируются:**
**Решение:** Убедиться что используется `getResponsiveSize()`

### **❌ Шрифты выглядят иначе:**
**Решение:** Добавить `fontFamily: 'system-ui, -apple-system, sans-serif'`

### **❌ Блок не рендерится в SSR:**
**Решение:** Проверить импорт в `renderer.js` и правильность case

---

## 📈 **СУЩЕСТВУЮЩИЕ БЛОКИ (ГОТОВЫЕ К ИСПОЛЬЗОВАНИЮ)**

### **🎯 DISCOUNT БЛОКИ (6 шт):**
1. **SpringSale** ✅ - Весенняя распродажа с цветком
2. **PromoCode** ✅ - Промо-код с билетной иконкой  
3. **FlashSale** ✅ - Мгновенная распродажа с молнией
4. **SaleTimer** ✅ - Таймер с обратным отсчетом
5. **ElegantOffer** ✅ - Элегантное предложение со звездой
6. **RetroCoupon** ✅ - Ретро купон с винтажными звездами

### **🎛️ MENU БЛОКИ (6 шт):**
1. **AnimatedMenu** - Анимированное меню
2. **GlowMenu** - Светящееся меню  
3. **ShadowMenu** - Теневое меню
4. **SegmentedMenu** - Сегментированное меню
5. **CircularMenu** - Круговое меню
6. **SlideMenu** - Слайдовое меню

### **📂 CATEGORY БЛОКИ (5 шт):**
1. **GridCategories** - Сетка категорий
2. **CardStyleCategories** - Карточки категорий
3. **MinimalCategories** - Минимальные категории  
4. **IconCategories** - Иконочные категории
5. **ListCategories** - Список категорий

### **🎬 SLIDER БЛОКИ (4 шт):**
1. **HeroSlider** - Главный слайдер
2. **ProductCarousel** - Карусель товаров
3. **TestimonialSlider** - Слайдер отзывов  
4. **ImageGallery** - Галерея изображений

---

**🎯 Эта инструкция должна покрывать 100% сценариев работы с блоками TeleShop!** 