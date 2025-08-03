import { DesignConfig } from './types'

export const premiumDesign: DesignConfig = {
  id: 'premium',
  name: 'Премиум',
  description: 'Роскошный дизайн с градиентами',
  icon: '💎',
  styles: {
    container: 'bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 min-h-screen relative overflow-hidden',
    content: 'p-6 space-y-8 relative z-10',
    title: 'text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 leading-tight mb-4 drop-shadow-lg',
    price: 'text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 drop-shadow-lg',
    oldPrice: 'text-xl text-gray-300 line-through ml-4 opacity-60',
    section: 'bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-white/30 space-y-5 hover:from-white/25 hover:to-white/15 transition-all',
    sectionTitle: 'text-xl font-bold text-white mb-4 pb-3 border-b border-gradient-to-r from-purple-400 to-pink-400',
    text: 'text-gray-100 leading-relaxed text-base',
    button: 'w-full py-5 rounded-3xl font-black text-xl transition-all bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white shadow-2xl hover:shadow-yellow-500/25 transform hover:scale-[1.05] hover:rotate-1 relative overflow-hidden',
    characteristic: 'flex justify-between py-4 px-4 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm hover:bg-white/20 transition-all text-gray-100'
  }
} 