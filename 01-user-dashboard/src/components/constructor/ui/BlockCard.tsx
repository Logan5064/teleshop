/**
 * 🎨 BLOCK CARD COMPONENT
 * Карточка блока в стиле дашборда (как StatsCard/BotCard)
 */

import React from 'react'
import { motion } from 'framer-motion'
import { ConstructorIcon, IconName } from '../icons'
import { PrimaryButton } from './Button'
import { PlusIcon } from '@heroicons/react/24/outline'

interface BlockCardProps {
  id: string
  name: string
  description: string
  icon: IconName
  category: 'discounts' | 'menus' | 'categories' | 'sliders' | 'contacts'
  onAdd: () => void
  onDragStart?: (e: React.DragEvent) => void
  onDragEnd?: () => void
  isDragging?: boolean
  className?: string
}

// Цветовые схемы категорий (как в дашборде)
const CATEGORY_COLORS = {
  discounts: {
    gradient: 'from-red-500 to-red-600',
    bg: 'bg-red-50',
    text: 'text-red-700'
  },
  menus: {
    gradient: 'from-blue-500 to-blue-600', 
    bg: 'bg-blue-50',
    text: 'text-blue-700'
  },
  categories: {
    gradient: 'from-green-500 to-green-600',
    bg: 'bg-green-50', 
    text: 'text-green-700'
  },
  sliders: {
    gradient: 'from-purple-500 to-purple-600',
    bg: 'bg-purple-50',
    text: 'text-purple-700'
  },
  contacts: {
    gradient: 'from-indigo-500 to-indigo-600',
    bg: 'bg-indigo-50',
    text: 'text-indigo-700'
  }
}

export const BlockCard: React.FC<BlockCardProps> = ({
  id,
  name,
  description,
  icon,
  category,
  onAdd,
  onDragStart,
  onDragEnd,
  isDragging = false,
  className = ''
}) => {
  const colors = CATEGORY_COLORS[category]

  return (
    <motion.div
      draggable
      onDragStart={onDragStart as any}
      onDragEnd={onDragEnd}
      onClick={onAdd}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`
        group cursor-pointer
        bg-white rounded-xl shadow-sm border border-gray-200 p-4
        hover:shadow-md transition-all duration-200
        ${isDragging ? 'opacity-50 scale-95' : ''}
        ${className}
      `}
    >
      <div className="flex items-center gap-3">
        {/* Иконка блока (как в StatsCard) */}
        <div className="flex-shrink-0">
          <div className={`
            w-12 h-12 rounded-lg bg-gradient-to-r ${colors.gradient} 
            flex items-center justify-center shadow-sm
          `}>
            <ConstructorIcon 
              name={icon} 
              className="text-white" 
              size="md"
            />
          </div>
        </div>

        {/* Контент */}
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-gray-900 text-sm mb-1 truncate">
            {name}
          </h4>
          <p className="text-xs text-gray-500 leading-tight line-clamp-2">
            {description}
          </p>
        </div>

        {/* Кнопка добавления (появляется при hover) */}
        <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onAdd()
            }}
            className="
              w-8 h-8 rounded-lg bg-gray-200/80 hover:bg-gray-300/80 
              border border-gray-300/60 
              flex items-center justify-center
              text-gray-700 hover:text-gray-900
              transition-all duration-200
              shadow-sm hover:shadow-md
            "
          >
            <PlusIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

             {/* Drag indicator (только при hover) */}
       <div className="mt-3 flex justify-end">
         <div className="opacity-0 group-hover:opacity-40 transition-opacity duration-200">
           <div className="flex gap-0.5">
             <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
             <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
             <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
           </div>
         </div>
       </div>
    </motion.div>
  )
}

// Компонент карточки категории (для заголовков в сетке)
interface CategoryHeaderProps {
  name: string
  icon: IconName
  count: number
  isSelected: boolean
  onClick: () => void
}

// Цветовые схемы для категорий (расширенные)
const getCategoryColors = (icon: IconName) => {
  const colorMap = {
    discounts: { gradient: 'from-red-500 to-red-600', ring: 'ring-red-500/20', bg: 'bg-red-50', text: 'text-red-700' },
    menus: { gradient: 'from-blue-500 to-blue-600', ring: 'ring-blue-500/20', bg: 'bg-blue-50', text: 'text-blue-700' },
    categories: { gradient: 'from-green-500 to-green-600', ring: 'ring-green-500/20', bg: 'bg-green-50', text: 'text-green-700' },
    sliders: { gradient: 'from-purple-500 to-purple-600', ring: 'ring-purple-500/20', bg: 'bg-purple-50', text: 'text-purple-700' }
  }
  return colorMap[icon as keyof typeof colorMap] || colorMap.discounts
}

export const CategoryHeader: React.FC<CategoryHeaderProps> = ({
  name,
  icon,
  count,
  isSelected,
  onClick
}) => {
  const colors = getCategoryColors(icon)
  
  return (
    <button
      onClick={onClick}
      className={`
        px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 text-left
        ${isSelected 
          ? `${colors.bg} ${colors.text}` 
          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }
      `}
    >
      {name}
    </button>
  )
} 