'use client'

import React, { useState } from 'react'

interface Design {
  id: number
  name: string
  description?: string
  created_at: string
  updated_at: string
  blocks_data: any[]
}

interface ManageDesignsModalProps {
  isOpen: boolean
  onClose: () => void
  designs: Design[]
  selectedDesign?: Design | null
  onSelectDesign: (design: Design) => void
  onEditDesign: (id: number, name: string, description?: string) => Promise<void>
  onDeleteDesign: (id: number) => Promise<void>
  onDuplicateDesign: (id: number) => Promise<void>
  shopName?: string
}

export default function ManageDesignsModal({
  isOpen,
  onClose,
  designs,
  selectedDesign,
  onSelectDesign,
  onEditDesign,
  onDeleteDesign,
  onDuplicateDesign,
  shopName
}: ManageDesignsModalProps) {
  const [editingDesign, setEditingDesign] = useState<Design | null>(null)
  const [editName, setEditName] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleEditStart = (design: Design) => {
    setEditingDesign(design)
    setEditName(design.name)
    setEditDescription(design.description || '')
  }

  const handleEditCancel = () => {
    setEditingDesign(null)
    setEditName('')
    setEditDescription('')
  }

  const handleEditSave = async () => {
    if (!editingDesign || !editName.trim()) return

    try {
      setIsLoading(true)
      await onEditDesign(
        editingDesign.id,
        editName.trim(),
        editDescription.trim() || undefined
      )
      setEditingDesign(null)
      setEditName('')
      setEditDescription('')
    } catch (error) {
      console.error('Ошибка обновления дизайна:', error)
      alert('Ошибка обновления дизайна')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (design: Design) => {
    if (!confirm(`Удалить дизайн "${design.name}"?`)) return

    try {
      setIsLoading(true)
      await onDeleteDesign(design.id)
    } catch (error) {
      console.error('Ошибка удаления дизайна:', error)
      alert('Ошибка удаления дизайна')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDuplicate = async (design: Design) => {
    try {
      setIsLoading(true)
      await onDuplicateDesign(design.id)
    } catch (error) {
      console.error('Ошибка дублирования дизайна:', error)
      alert('Ошибка дублирования дизайна')
    } finally {
      setIsLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col">
        {/* Заголовок */}
        <div className="p-6 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Управление дизайнами</h2>
              <p className="text-sm text-gray-500 mt-1">
                {designs.length} дизайнов для {shopName || 'магазина'}
              </p>
            </div>
            <button
              onClick={onClose}
              disabled={isLoading}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
            >
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Список дизайнов */}
        <div className="flex-1 overflow-y-auto p-6">
          {designs.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Нет дизайнов</h3>
              <p className="text-gray-500">Создайте первый дизайн для начала работы</p>
            </div>
          ) : (
            <div className="space-y-3">
              {designs.map((design) => (
                <div
                  key={design.id}
                  className={`p-4 rounded-xl border transition-all ${
                    selectedDesign?.id === design.id
                      ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                      : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                  }`}
                >
                  {editingDesign?.id === design.id ? (
                    // Режим редактирования
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm font-medium"
                        placeholder="Название дизайна"
                      />
                      <textarea
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
                        rows={2}
                        placeholder="Описание (опционально)"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={handleEditSave}
                          disabled={isLoading || !editName.trim()}
                          className="px-3 py-1.5 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded-lg font-medium transition-colors disabled:opacity-50"
                        >
                          Сохранить
                        </button>
                        <button
                          onClick={handleEditCancel}
                          disabled={isLoading}
                          className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm rounded-lg font-medium transition-colors disabled:opacity-50"
                        >
                          Отмена
                        </button>
                      </div>
                    </div>
                  ) : (
                    // Обычный режим
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0 cursor-pointer" onClick={() => onSelectDesign(design)}>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-gray-900 truncate">{design.name}</h3>
                          {selectedDesign?.id === design.id && (
                            <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">
                              Активный
                            </span>
                          )}
                        </div>
                        {design.description && (
                          <p className="text-sm text-gray-500 mb-2 line-clamp-2">{design.description}</p>
                        )}
                        <div className="flex items-center gap-4 text-xs text-gray-400">
                          <span>{design.blocks_data?.length || 0} блоков</span>
                          <span>Обновлен {formatDate(design.updated_at)}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1 ml-4">
                        <button
                          onClick={() => handleEditStart(design)}
                          disabled={isLoading}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
                          title="Редактировать"
                        >
                          <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDuplicate(design)}
                          disabled={isLoading}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
                          title="Дублировать"
                        >
                          <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDelete(design)}
                          disabled={isLoading}
                          className="p-2 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors disabled:opacity-50"
                          title="Удалить"
                        >
                          <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Кнопка закрытия */}
        <div className="p-6 border-t border-gray-100 flex-shrink-0">
          <button
            onClick={onClose}
            disabled={isLoading}
            className="w-full px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-colors disabled:opacity-50"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  )
} 