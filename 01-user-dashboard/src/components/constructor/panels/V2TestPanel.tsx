'use client'

import React, { useState } from 'react'
import { BlockData } from '@/types/blocks'
import { GlobalBackgroundSettings } from '@/types/constructor'
import { 
  convertV1toV2, 
  convertV2toV1, 
  detectDataFormat,
  DesignDataV1 
} from '@/lib/constructor/dataConverter'

interface V2TestPanelProps {
  blocks: BlockData[]
  globalBackground: GlobalBackgroundSettings
  visible?: boolean
  onToggle?: () => void
}

export default function V2TestPanel({ 
  blocks, 
  globalBackground, 
  visible = false, 
  onToggle 
}: V2TestPanelProps) {
  const [testResult, setTestResult] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)
  
  const runConversionTest = async () => {
    setIsLoading(true)
    setTestResult('')
    
    try {
      console.log('🧪 ЗАПУСК ТЕСТА V2 КОНВЕРТАЦИИ')
      
      // Создаем V1 данные из текущего состояния
      const sampleV1Data: DesignDataV1 = {
        blocks: blocks,
        globalBackground: {
          enabled: true,
          backgroundType: 'gradient',
          gradientColors: ['#667eea', '#764ba2'],
          gradientDirection: 'diagonal'
        }
      }

      console.log('🧪 Тест конвертации V1 → V2 → V1')
      console.log('Исходные данные V1:', {
        blocksCount: sampleV1Data.blocks.length,
        hasGlobalBackground: !!sampleV1Data.globalBackground
      })

      // V1 → V2
      const v2Data = convertV1toV2(sampleV1Data)
      console.log('Данные V2:', {
        version: v2Data.version,
        layoutLength: v2Data.layout.length,
        blocksCount: Object.keys(v2Data.blocks).length,
        hasGlobalBackground: !!v2Data.globalBackground
      })

      // V2 → V1
      const backToV1 = convertV2toV1(v2Data)
      console.log('Обратно в V1:', {
        blocksCount: backToV1.blocks.length,
        hasGlobalBackground: !!backToV1.globalBackground
      })

      // Проверка целостности
      const finalCount = backToV1.blocks.length
      const originalCount = sampleV1Data.blocks.length

      if (finalCount === originalCount) {
        console.log('✅ Тест пройден! Количество блоков сохранилось')
        setTestResult('✅ Тест пройден успешно!')
      } else {
        console.log('❌ Тест провален! Потеря данных')
        setTestResult(`❌ Ошибка: было ${originalCount}, стало ${finalCount}`)
      }

      // Детальная информация о V2
      if (v2Data.layout.length > 0) {
        const stats = `
📊 Детальная статистика V2:
    • Версия: ${v2Data.version}
    • Layout блоков: ${v2Data.layout.length}
    • Словарь блоков: ${Object.keys(v2Data.blocks).length}
    • Глобальных настроек: ${Object.keys(v2Data.globalBackground).length}
    • Первый блок ID: ${v2Data.layout[0]}
    • Первый блок тип: ${v2Data.blocks[v2Data.layout[0]]?.type}
      `
        console.log(stats)
        setTestResult(prev => prev + stats)
      }
      
    } catch (error) {
      console.error('❌ Ошибка теста:', error)
      setTestResult(`❌ ОШИБКА ТЕСТА:\n${error instanceof Error ? error.message : String(error)}`)
    } finally {
      setIsLoading(false)
    }
  }
  
  if (!visible) return null
  
  return (
    <div className="fixed bottom-4 right-4 w-96 bg-white rounded-xl shadow-xl border border-gray-200 p-4 z-50">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-800">🧪 V2 Тест</h3>
        <button
          onClick={onToggle}
          className="text-gray-400 hover:text-gray-600 text-xl"
        >
          ×
        </button>
      </div>
      
      <div className="space-y-3">
        <div className="text-sm text-gray-600">
          Тестирование новой системы сохранения данных V2
        </div>
        
        <button
          onClick={runConversionTest}
          disabled={isLoading || blocks.length === 0}
          className={`w-full py-2 px-4 rounded-lg font-medium transition-all ${
            isLoading || blocks.length === 0
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Тестирование...
            </span>
          ) : (
            `Запустить тест (${blocks.length} блоков)`
          )}
        </button>
        
        {testResult && (
          <div className="bg-gray-50 rounded-lg p-3 text-xs font-mono whitespace-pre-line max-h-64 overflow-y-auto">
            {testResult}
          </div>
        )}
        
        <div className="text-xs text-gray-500">
          💡 Тест проверяет конвертацию данных без изменения реального дизайна
        </div>
      </div>
    </div>
  )
} 