import { DesignConfig } from './types'

export const classicDesign: DesignConfig = {
  id: 'classic',
  name: 'Классический',
  description: 'Стандартный дизайн с четкой структурой',
  icon: '📄',
  styles: {
    container: 'bg-white',
    content: 'p-6 space-y-6',
    title: 'text-2xl font-bold text-gray-900 leading-tight mb-2',
    price: 'text-3xl font-bold text-blue-600',
    oldPrice: 'text-xl text-gray-500 line-through ml-3',
    section: 'bg-gray-50 p-4 rounded-xl space-y-3 border border-gray-100',
    sectionTitle: 'text-lg font-bold text-gray-900 mb-3 pb-2 border-b-2 border-blue-500',
    text: 'text-gray-700 leading-relaxed text-base',
    button: 'w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg transition-all transform hover:scale-[1.02] shadow-lg',
    characteristic: 'flex justify-between py-3 px-2 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors'
  }
} 