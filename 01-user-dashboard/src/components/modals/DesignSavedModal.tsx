'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  XMarkIcon, 
  LinkIcon, 
  EyeIcon, 
  DocumentDuplicateIcon,
  CheckIcon,
  ArrowTopRightOnSquareIcon
} from '@heroicons/react/24/outline'

interface DesignSavedModalProps {
  isOpen: boolean
  onClose: () => void
  shopId: number
  shopName: string
  blocksCount: number
}

export default function DesignSavedModal({ 
  isOpen, 
  onClose, 
  shopId, 
  shopName, 
  blocksCount 
}: DesignSavedModalProps) {
  const [copied, setCopied] = useState(false)
  
  const webappUrl = `http://localhost:3001/webapp/${shopId}`
  
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(webappUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      // Fallback для браузеров без поддержки clipboard API
      const textArea = document.createElement('textarea')
      textArea.value = webappUrl
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }
  
  const handleOpenPreview = () => {
    window.open(webappUrl, '_blank', 'width=400,height=800,scrollbars=yes,resizable=yes')
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4 text-white relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <CheckIcon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Дизайн сохранен!</h3>
                <p className="text-green-100 text-sm">Готов к просмотру</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Success Info */}
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-3">
                <CheckIcon className="w-4 h-4" />
                Успешно сохранено
              </div>
              
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900">{shopName}</h4>
                <p className="text-sm text-gray-600">
                  {blocksCount} {blocksCount === 1 ? 'блок' : blocksCount <= 4 ? 'блока' : 'блоков'} готовы к использованию
                </p>
              </div>
            </div>

            {/* WebApp Link */}
            <div className="bg-gray-50 rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-gray-700 font-medium">
                <LinkIcon className="w-4 h-4" />
                WebApp ссылка
              </div>
              
              <div className="bg-white border border-gray-200 rounded-lg p-3 font-mono text-sm text-gray-600 break-all">
                {webappUrl}
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={handleCopyLink}
                  className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    copied 
                      ? 'bg-green-100 text-green-700 border-green-200' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-gray-200'
                  } border`}
                >
                  {copied ? (
                    <>
                      <CheckIcon className="w-4 h-4" />
                      Скопировано!
                    </>
                  ) : (
                    <>
                      <DocumentDuplicateIcon className="w-4 h-4" />
                      Копировать
                    </>
                  )}
                </button>
                
                <button
                  onClick={handleOpenPreview}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
                >
                  <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                  Открыть
                </button>
              </div>
            </div>

            {/* Preview Button */}
            <button
              onClick={handleOpenPreview}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-4 rounded-xl font-medium flex items-center justify-center gap-2 hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <EyeIcon className="w-5 h-5" />
              Посмотреть WebApp
            </button>

            {/* Info */}
            <div className="text-xs text-gray-500 text-center space-y-1">
              <p>💡 Откроется в новой вкладке в формате мобильного приложения</p>
              <p>🔗 Поделитесь ссылкой с пользователями для тестирования</p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
} 