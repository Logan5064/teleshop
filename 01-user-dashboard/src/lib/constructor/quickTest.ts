// Быстрый тест V2 конвертации для запуска в консоли браузера
// Копируй и вставляй в DevTools → Console

import { convertV1toV2, convertV2toV1, detectDataFormat, DesignDataV1 } from './dataConverter'
import { BlockData, BlockType, BlockDataType } from '@/types/blocks'

/**
 * Быстрый тест конвертации V1 ↔ V2 для отладки в консоли браузера
 * 
 * Использование:
 * 1. Откройте DevTools → Console
 * 2. Вызовите: runQuickV2Test()
 * 3. Проверьте логи
 */

export function runQuickV2Test() {
  console.log('🧪 БЫСТРЫЙ ТЕСТ V2 КОНВЕРТАЦИИ')
  console.log('================================')
  
  // Создаем тестовые данные V1
  const testBlocks: BlockData[] = [
    {
      id: 'hero_001',
      type: 'hero' as BlockType,
      order: 0,
      data: {} as BlockDataType // Используем type assertion для совместимости
    },
    {
      id: 'products_001',
      type: 'products' as BlockType, 
      order: 1,
      data: {} as BlockDataType // Используем type assertion для совместимости
    },
    {
      id: 'text_001',
      type: 'text' as BlockType,
      order: 2, 
      data: {} as BlockDataType // Используем type assertion для совместимости
    }
  ]

  const sampleV1Data: DesignDataV1 = {
    blocks: testBlocks,
    globalBackground: {
      enabled: true,
      backgroundType: 'gradient',
      gradientColors: ['#667eea', '#764ba2'],
      gradientDirection: 'diagonal'
    }
  }

  console.log('📊 ИСХОДНЫЕ ДАННЫЕ V1:')
  console.log(`   Блоков: ${sampleV1Data.blocks.length}`)
  console.log(`   Формат: ${detectDataFormat(sampleV1Data)}`)
  console.log(`   Фон: ${sampleV1Data.globalBackground.enabled ? 'включен' : 'выключен'}`)

  // Конвертация V1 → V2
  const v2Data = convertV1toV2(sampleV1Data)
  console.log('\n🔄 КОНВЕРТАЦИЯ V1 → V2:')
  console.log(`   Версия: ${v2Data.version}`)
  console.log(`   Layout: ${v2Data.layout.length} элементов`)
  console.log(`   Blocks: ${Object.keys(v2Data.blocks).length} блоков`)
  console.log(`   Глобальных настроек: ${Object.keys(v2Data.globalBackground).length}`)
  console.log(`   Layout массив:`, v2Data.layout)

  // Показываем первый блок детально
  if (v2Data.layout.length > 0) {
    const firstBlockId = v2Data.layout[0]
    const firstBlock = v2Data.blocks[firstBlockId]
    console.log(`   Первый блок (${firstBlockId}):`)
    console.log(`      Тип: ${firstBlock.type}`)
    console.log(`      Данные:`, Object.keys(firstBlock.data))
  }

  // Обратная конвертация V2 → V1
  const backToV1 = convertV2toV1(v2Data)
  console.log('\n🔙 ОБРАТНАЯ КОНВЕРТАЦИЯ V2 → V1:')
  console.log(`   Блоков: ${backToV1.blocks.length}`)
  console.log(`   Фон: ${backToV1.globalBackground.enabled ? 'включен' : 'выключен'}`)

  // Проверка целостности
  const originalCount = sampleV1Data.blocks.length
  const finalCount = backToV1.blocks.length
  const isIntact = originalCount === finalCount

  console.log('\n✅ РЕЗУЛЬТАТ ТЕСТА:')
  console.log(`   Исходных блоков: ${originalCount}`)
  console.log(`   Финальных блоков: ${finalCount}`)
  console.log(`   Целостность: ${isIntact ? '✅ СОХРАНЕНА' : '❌ НАРУШЕНА'}`)

  if (isIntact) {
    console.log('\n🎉 ТЕСТ ПРОЙДЕН УСПЕШНО!')
    console.log('Система V2 конвертации работает корректно.')
  } else {
    console.log('\n⚠️ ОБНАРУЖЕНЫ ПРОБЛЕМЫ!')
    console.log('Требуется дополнительная отладка конвертации.')
  }

  return {
    success: isIntact,
    originalData: sampleV1Data,
    v2Data,
    convertedBack: backToV1
  }
}

// Делаем функцию доступной в глобальной области для вызова из консоли
if (typeof window !== 'undefined') {
  (window as any).runQuickV2Test = runQuickV2Test
  console.log('🔧 Функция runQuickV2Test() доступна в консоли браузера')
} 