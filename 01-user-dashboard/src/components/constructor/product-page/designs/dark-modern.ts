import { DesignConfig } from './types'

export const darkModernDesign: DesignConfig = {
  id: 'dark-modern',
  name: 'Dark Modern',
  description: 'Современный темный дизайн с цветными акцентами',
  icon: '🌙',
  styles: {
    container: 'bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 min-h-screen relative',
    content: 'p-6 space-y-6',
    title: 'text-3xl font-bold text-white leading-tight mb-4 tracking-tight',
    price: 'text-4xl font-bold text-white mb-2',
    oldPrice: 'text-xl text-gray-400 line-through ml-3',
    section: 'bg-gray-800/50 backdrop-blur-sm p-5 rounded-2xl border border-gray-700/50 space-y-4',
    sectionTitle: 'text-lg font-semibold text-white mb-4 pb-2 border-b border-gray-600',
    text: 'text-gray-300 leading-relaxed text-base',
    button: 'w-full py-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-2xl font-bold text-lg transition-all transform hover:scale-[1.02] shadow-lg hover:shadow-red-500/25',
    characteristic: 'flex justify-between py-3 px-4 bg-gray-700/30 rounded-xl border border-gray-600/30 text-gray-300 hover:bg-gray-600/30 transition-colors'
  }
} 