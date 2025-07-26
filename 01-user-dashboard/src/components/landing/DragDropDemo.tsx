'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TelegramPreviewDemo } from './TelegramPreviewDemo';
import { FloatingBlocks } from './FloatingBlocks';

interface DroppedBlock {
  id: string;
  type: 'product' | 'gallery' | 'text' | 'button';
  content: string;
}

export const DragDropDemo = () => {
  const [droppedBlocks, setDroppedBlocks] = useState<DroppedBlock[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [draggedBlock, setDraggedBlock] = useState<string | null>(null);
  const dropZoneRef = useRef<HTMLDivElement>(null);

  const handleDragStart = (blockId: string, blockType: 'product' | 'gallery' | 'text' | 'button') => {
    setDraggedBlock(blockId);
  };

  const handleDragEnd = () => {
    setDraggedBlock(null);
    setIsDragOver(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    if (!dropZoneRef.current?.contains(e.relatedTarget as Node)) {
      setIsDragOver(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (draggedBlock) {
      const blockType = draggedBlock.split('-')[0] as 'product' | 'gallery' | 'text' | 'button';
      const newBlock: DroppedBlock = {
        id: `${blockType}-${Date.now()}`,
        type: blockType,
        content: `${blockType} content`
      };

      setDroppedBlocks(prev => [...prev, newBlock]);
      
      // Success animation
      const dropZone = dropZoneRef.current;
      if (dropZone) {
        dropZone.classList.add('animate-pulse');
        setTimeout(() => dropZone.classList.remove('animate-pulse'), 500);
      }
    }
  };

  const clearBlocks = () => {
    setDroppedBlocks([]);
  };

  return (
         <div className="flex items-start gap-6 min-h-[650px]">
       
              {/* Left Side - Floating Blocks */}
        <div className="flex-shrink-0 w-52">
         <FloatingBlocks onDragStart={handleDragStart} />
         
         {/* Clear Button */}
        {droppedBlocks.length > 0 && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={clearBlocks}
            className="w-full mt-6 px-4 py-3 bg-red-500/80 backdrop-blur-xl border border-red-400/60 text-white text-sm font-semibold rounded-2xl shadow-xl shadow-red-500/20 hover:bg-red-500/90 transition-all duration-300"
          >
            🗑️ Очистить превью
          </motion.button>
        )}
      </div>

      {/* Right Side - Telegram Preview */}
      <div className="flex-1 flex justify-center">
        <div
          ref={dropZoneRef}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            relative transition-all duration-300
            ${isDragOver ? 'scale-105' : 'scale-100'}
          `}
        >
          {/* Drop Zone Indicator */}
          <AnimatePresence>
            {isDragOver && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-[3rem] border-4 border-dashed border-indigo-400/60 z-10 flex items-center justify-center backdrop-blur-sm"
              >
                <div className="text-center">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="text-6xl mb-4"
                  >
                    📱
                  </motion.div>
                                     <div className="text-lg font-bold text-indigo-700 mb-2">
                     Отпустите блок здесь!
                   </div>
                   <div className="text-sm text-indigo-600">
                     ✨ Добавить в магазин
                   </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Enhanced Telegram Preview */}
          <EnhancedTelegramPreview 
            droppedBlocks={droppedBlocks}
            onRemoveBlock={(blockId) => {
              setDroppedBlocks(prev => prev.filter(block => block.id !== blockId));
            }}
          />

          {/* Success Particles */}
          <AnimatePresence>
            {droppedBlocks.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute -top-4 -right-4"
              >
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                    animate={{ 
                      opacity: [0, 1, 0], 
                      scale: [0, 1, 0],
                      x: Math.random() * 40 - 20,
                      y: Math.random() * 40 - 20
                    }}
                    transition={{ 
                      duration: 2,
                      delay: i * 0.1,
                      repeat: Infinity,
                      repeatDelay: 3
                    }}
                    className="absolute w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full"
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

// Enhanced Telegram Preview with remove functionality
const EnhancedTelegramPreview: React.FC<{
  droppedBlocks: DroppedBlock[];
  onRemoveBlock: (blockId: string) => void;
}> = ({ droppedBlocks, onRemoveBlock }) => {
  
  const renderBlock = (block: DroppedBlock) => {
    const baseClasses = "group relative bg-white/80 backdrop-blur-sm border border-white/60 shadow-sm mb-2 hover:bg-white/90 transition-all duration-300";
    
    switch (block.type) {
      case 'product':
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            className={`${baseClasses} rounded-xl p-3`}
          >
            <button
              onClick={() => onRemoveBlock(block.id)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-600"
            >
              ×
            </button>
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
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            className={`${baseClasses} rounded-xl p-2`}
          >
            <button
              onClick={() => onRemoveBlock(block.id)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-600"
            >
              ×
            </button>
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
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            className={`${baseClasses} rounded-xl p-3`}
          >
            <button
              onClick={() => onRemoveBlock(block.id)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-600"
            >
              ×
            </button>
            <div className="text-xs font-semibold text-slate-700 mb-1">Добро пожаловать!</div>
            <div className="text-xs text-slate-600">Это текстовый блок с описанием...</div>
          </motion.div>
        );
      
      case 'button':
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            className="mb-2 group relative"
          >
            <button
              onClick={() => onRemoveBlock(block.id)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-600 z-10"
            >
              ×
            </button>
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
       <div className="relative w-72 h-[550px] bg-white/20 backdrop-blur-2xl border border-white/30 rounded-[3rem] shadow-2xl shadow-slate-400/20 p-2">
        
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
           <div className="flex-1 p-3 space-y-2 overflow-y-auto max-h-[450px]">
            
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
                <div key={block.id}>
                  {renderBlock(block)}
                </div>
              ))}
            </AnimatePresence>

            {/* Placeholder when empty */}
            {droppedBlocks.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <motion.div
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="text-4xl mb-4"
                >
                  ✨
                </motion.div>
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