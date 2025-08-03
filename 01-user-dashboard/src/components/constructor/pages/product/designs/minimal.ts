import { DesignConfig } from './types'

export const minimalDesign: DesignConfig = {
  id: 'minimal',
  name: 'Минималистичный',
  description: 'Чистый дизайн с акцентом на контент',
  icon: '✨',
  styles: {
    container: 'bg-gray-50',
    content: 'p-8 space-y-10 max-w-md mx-auto',
    title: 'text-3xl font-extralight text-gray-900 leading-tight tracking-wide mb-4',
    price: 'text-4xl font-thin text-gray-900 tracking-wider',
    oldPrice: 'text-xl text-gray-400 line-through font-thin ml-4',
    section: 'space-y-4 py-2',
    sectionTitle: 'text-sm font-medium text-gray-500 uppercase tracking-widest border-b border-gray-300 pb-3 mb-4',
    text: 'text-gray-600 leading-loose font-light text-lg',
    button: 'w-full py-5 bg-gray-900 hover:bg-gray-800 text-white font-light text-lg transition-all border-0 tracking-wide',
    characteristic: 'flex justify-between py-4 border-b border-gray-200 last:border-0 text-lg font-light'
  }
} 