// Утилита конвертации данных конструктора TeleShop
// Безопасная миграция старый формат ↔ новый формат

import { BlockData, BlockType, BlockDataType } from '@/types/blocks'
import { GlobalBackgroundSettings } from '@/types/constructor'

// Простой генератор UUID без внешних зависимостей
function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c == 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

// === ТИПЫ НОВОГО ФОРМАТА ===

export interface DesignDataV2 {
  version: 2
  layout: string[]  // массив UUID блоков в порядке отображения
  blocks: Record<string, BlockData>  // словарь блоков по UUID
  globalBackground: GlobalBackgroundSettings
}

export interface DesignDataV1 {
  blocks: BlockData[]
  globalBackground: GlobalBackgroundSettings
}

// === УТИЛИТЫ ===

/**
 * Генерирует уникальный ID для блока
 */
export function generateBlockId(): string {
  return generateUUID()
}

/**
 * Обеспечивает стабильный ID для блока
 * Если у блока уже есть ID - возвращает его, иначе генерирует новый
 */
export function ensureStableBlockId(block: BlockData): string {
  if (block.id) {
    return block.id
  }
  return generateUUID()
}

// === КОНВЕРТАЦИЯ ===

/**
 * Конвертирует старый формат в новый (V1 → V2)
 */
export function convertV1toV2(oldData: DesignDataV1): DesignDataV2 {
  console.log('🔄 Конвертация V1 → V2:', { blocksCount: oldData.blocks?.length || 0 })
  
  if (!oldData.blocks || !Array.isArray(oldData.blocks)) {
    console.warn('⚠️ Нет blocks в старом формате, создаем пустой дизайн')
    return {
      version: 2,
      layout: [],
      blocks: {},
      globalBackground: {
        enabled: false,
        backgroundType: 'solid',
        backgroundColor: '#ffffff'
      }
    }
  }

  // Создаем layout (порядок UUID)
  const layout = oldData.blocks.map(block => {
    // Генерируем стабильный UUID если ID временный
    if (block.id.startsWith('block_') && block.id.length > 20) {
      return `block_${generateUUID().replace(/-/g, '').slice(0, 8)}`
    }
    return block.id
  })
  
  // Создаем blocks (настройки по UUID)
  const blocks: Record<string, BlockData> = {}
  oldData.blocks.forEach((block, index) => {
    blocks[layout[index]] = {
      id: layout[index], // Убедимся, что ID стабилен
      type: block.type,
      order: index,
      data: block.data || {}
    }
  })
  
  // Глобальные настройки
  const globalBackground: GlobalBackgroundSettings = oldData.globalBackground || {
    enabled: false,
    backgroundType: 'solid',
    backgroundColor: '#ffffff'
  }
  
  console.log('✅ Конвертация V1 → V2 завершена:', { 
    layoutLength: layout.length, 
    blocksCount: Object.keys(blocks).length 
  })
  
  return {
    version: 2,
    layout,
    blocks,
    globalBackground
  }
}

/**
 * Конвертирует новый формат в старый (V2 → V1)
 */
export function convertV2toV1(newData: DesignDataV2): DesignDataV1 {
  console.log('🔄 Обратная конвертация V2 → V1:', { layoutLength: newData.layout?.length || 0 })
  
  if (!newData.layout || !newData.blocks) {
    console.warn('⚠️ Некорректный V2 формат')
    return { 
      blocks: [],
      globalBackground: {
        enabled: false,
        backgroundType: 'solid',
        backgroundColor: '#ffffff'
      }
    }
  }

  // Создаем массив блоков с order
  const blocks: BlockData[] = newData.layout.map((blockId, index) => {
    const blockConfig = newData.blocks[blockId]
    
    if (!blockConfig) {
      console.warn(`⚠️ Блок ${blockId} не найден в blocks`)
      return null
    }
    
    return {
      id: blockConfig.id, // Используем стабильный ID
      type: blockConfig.type,
      order: index,
      data: blockConfig.data || {}
    }
  }).filter(Boolean) as BlockData[]
  
  const result: DesignDataV1 = { 
    blocks,
    globalBackground: newData.globalBackground || {
      enabled: false,
      backgroundType: 'solid',
      backgroundColor: '#ffffff'
    }
  }
  
  console.log('✅ Обратная конвертация завершена:', { blocksCount: blocks.length })
  
  return result
}

/**
 * Определяет формат данных
 */
export function detectDataFormat(data: any): "v1" | "v2" | "unknown" {
  if (data?.version === 2 && data?.layout && data?.blocks) {
    return "v2"
  }
  
  if (data?.blocks && Array.isArray(data.blocks)) {
    return "v1"
  }
  
  return "unknown"
}

/**
 * Универсальная функция для работы с любым форматом
 * БЕЗОПАСНО: автоматически определяет и конвертирует
 */
export function normalizeDesignData(data: any): DesignDataV2 {
  const format = detectDataFormat(data)
  
  switch (format) {
    case "v2":
      return data as DesignDataV2
    case "v1":
      return convertV1toV2(data as DesignDataV1)
    default:
      console.warn('⚠️ Неизвестный формат данных, создаем пустой дизайн')
              return {
          version: 2,
          layout: [],
          blocks: {},
          globalBackground: {
            enabled: false,
            backgroundType: 'solid',
            backgroundColor: '#ffffff'
          }
        }
  }
}

/**
 * Безопасное получение данных в формате V2
 */
export function ensureV2Format(data: any): DesignDataV2 {
  const format = detectDataFormat(data)
  
  switch (format) {
    case "v2":
      return data as DesignDataV2
      
    case "v1":
      return convertV1toV2(data as DesignDataV1)
      
    default:
      console.warn('⚠️ Неизвестный формат данных, создаем пустой дизайн')
      return {
        version: 2,
        layout: [],
        blocks: {},
        globalBackground: {
          enabled: false,
          backgroundType: 'solid',
          backgroundColor: '#ffffff'
        }
      }
  }
}

/**
 * Проверяет является ли ID временным
 */
export function isTemporaryId(id: string): boolean {
  return id.startsWith('block_') && /^\d+$/.test(id.replace('block_', ''))
} 