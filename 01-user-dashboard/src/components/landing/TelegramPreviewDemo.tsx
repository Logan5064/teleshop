'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBagIcon, 
  PhotoIcon, 
  ChatBubbleLeftIcon,
  SparklesIcon 
} from '@heroicons/react/24/outline';

interface DroppedBlock {
  id: string;
  type: 'product' | 'gallery' | 'text' | 'button';
  content: string;
}

export const TelegramPreviewDemo = () => {
  const [droppedBlocks, setDroppedBlocks] = useState<DroppedBlock[]>([]);

  const renderBlock = (block: DroppedBlock) => {
    switch (block.type) {
      case 'product':
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/80 backdrop-blur-sm rounded-xl p-3 mb-2 border border-white/60 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-400 rounded-lg"></div>
              <div>
                <div className="text-xs font-semibold text-slate-700">Товар</div>
                <div className="text-xs text-slate-500">1 290 ₽</div>
              </div>
            </div>
            <div className="text-xs text-slate-600 mb-2">Описание товара...</div>
            <button className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs py-1.5 rounded-lg font-medium">
              Купить
            </button>
          </motion.div>
        );
      
      case 'gallery':
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/80 backdrop-blur-sm rounded-xl p-2 mb-2 border border-white/60 shadow-sm"
          >
            <div className="grid grid-cols-3 gap-1">
              {[1, 2, 3].map((i) => (
                <div key={i} className="aspect-square bg-gradient-to-br from-pink-300 to-orange-300 rounded-lg"></div>
              ))}
            </div>
          </motion.div>
        );
      
      case 'text':
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/80 backdrop-blur-sm rounded-xl p-3 mb-2 border border-white/60 shadow-sm"
          >
            <div className="text-xs font-semibold text-slate-700 mb-1">Добро пожаловать!</div>
            <div className="text-xs text-slate-600">Это текстовый блок с описанием...</div>
          </motion.div>
        );
      
      case 'button':
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-2"
          >
            <button className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white text-xs py-2 rounded-xl font-semibold shadow-lg">
              🛒 Перейти в каталог
            </button>
          </motion.div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="relative">
      {/* Phone Frame */}
      <div className="relative w-80 h-[600px] bg-white/20 backdrop-blur-2xl border border-white/30 rounded-[3rem] shadow-2xl shadow-slate-400/20 p-2">
        
        {/* Phone Screen */}
        <div className="w-full h-full bg-gradient-to-b from-slate-100 to-slate-200 rounded-[2.5rem] overflow-hidden relative">
          
          {/* Telegram Header */}
          <div className="bg-white/90 backdrop-blur-sm border-b border-white/60 px-4 py-3 flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">TS</span>
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-800">TeleShop Demo</div>
              <div className="text-xs text-green-500">● онлайн</div>
            </div>
          </div>

          {/* Chat Content */}
          <div className="flex-1 p-4 space-y-2 overflow-y-auto max-h-[500px]">
            
            {/* Welcome Message */}
            <div className="flex justify-start mb-4">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl rounded-tl-sm px-4 py-2 max-w-xs border border-white/60 shadow-sm">
                <div className="text-sm text-slate-700">
                  👋 Добро пожаловать в магазин!
                </div>
              </div>
            </div>

            {/* Dropped Blocks */}
            <AnimatePresence>
              {droppedBlocks.map((block) => (
                <motion.div
                  key={block.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  {renderBlock(block)}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Placeholder when empty */}
            {droppedBlocks.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <SparklesIcon className="w-12 h-12 text-slate-400 mb-4" />
                <div className="text-sm text-slate-500 font-medium mb-2">Перетащите блоки сюда</div>
                <div className="text-xs text-slate-400">Создайте свой магазин</div>
              </motion.div>
            )}
          </div>

          {/* Input Area */}
          <div className="bg-white/90 backdrop-blur-sm border-t border-white/60 px-4 py-3">
            <div className="bg-slate-100 rounded-full px-4 py-2 text-sm text-slate-500">
              Напишите сообщение...
            </div>
          </div>
        </div>

        {/* Phone Details */}
        <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-slate-400 rounded-full"></div>
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-slate-400 rounded-full"></div>
      </div>

      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-[3rem] blur-2xl -z-10"></div>
    </div>
  );
}; 