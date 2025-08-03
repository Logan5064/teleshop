import { DesignConfig } from './types'

export const cardDesign: DesignConfig = {
  id: 'card',
  name: 'Карточный',
  description: 'Элементы в отдельных карточках',
  icon: '🃏',
  styles: {
    container: 'bg-gradient-to-br from-slate-100 to-slate-200 min-h-screen',
    content: 'p-5 space-y-5',
    title: 'text-2xl font-bold text-gray-900 leading-tight bg-white p-4 rounded-2xl shadow-md border-l-4 border-indigo-500',
    price: 'text-3xl font-bold text-indigo-600 bg-white p-4 rounded-2xl shadow-md',
    oldPrice: 'text-lg text-gray-500 line-through ml-3 opacity-75',
    section: 'bg-white p-6 rounded-2xl shadow-lg border border-gray-200 space-y-4 hover:shadow-xl transition-shadow',
    sectionTitle: 'text-lg font-bold text-gray-900 bg-indigo-50 -mx-6 -mt-6 px-6 py-3 rounded-t-2xl border-b border-indigo-100',
    text: 'text-gray-700 leading-relaxed text-base',
    button: 'w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-lg transition-all transform hover:scale-[1.02] shadow-xl hover:shadow-2xl',
    characteristic: 'flex justify-between py-3 px-4 bg-gray-50 rounded-xl border border-gray-200 hover:bg-indigo-50 transition-colors'
  }
} 