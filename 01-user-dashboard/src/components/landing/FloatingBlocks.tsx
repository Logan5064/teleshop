'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShoppingBagIcon, 
  PhotoIcon, 
  ChatBubbleLeftIcon,
  CursorArrowRaysIcon 
} from '@heroicons/react/24/outline';

interface FloatingBlockProps {
  id: string;
  type: 'product' | 'gallery' | 'text' | 'button';
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  color: string;
  delay: number;
}

const FloatingBlock: React.FC<FloatingBlockProps & { onDragStart: (id: string, type: string) => void }> = ({ 
  id, type, icon: Icon, title, description, color, delay, onDragStart 
}) => {
  const [isDragging, setIsDragging] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -100, rotate: -10 }}
      animate={{ 
        opacity: 1, 
        x: 0, 
        rotate: 0,
        y: [0, -10, 0] // Floating animation
      }}
      transition={{ 
        duration: 0.8, 
        delay,
        y: {
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }}
      whileHover={{ 
        scale: 1.05, 
        rotate: 5,
        transition: { duration: 0.2 }
      }}
      draggable
      onDragStart={(e) => {
        setIsDragging(true);
        onDragStart(id, type);
        // Добавляем эффект при начале драга
        e.currentTarget.style.opacity = '0.7';
      }}
      onDragEnd={() => {
        setIsDragging(false);
      }}
      className={`
        relative w-44 bg-white/80 backdrop-blur-xl border border-white/60 
        rounded-2xl p-3 shadow-xl shadow-slate-400/20 cursor-grab
        hover:bg-white/90 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-slate-500/30
        ${isDragging ? 'rotate-6 scale-110' : ''}
      `}
    >
      {/* Glass shine effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent rounded-2xl pointer-events-none"></div>
      
             {/* Icon container */}
       <div className={`
         relative w-10 h-10 bg-gradient-to-r ${color} rounded-xl 
         flex items-center justify-center mb-2 shadow-lg
       `}>
         <Icon className="w-5 h-5 text-white" />
       </div>

       {/* Content */}
       <div className="relative">
         <h3 className="text-sm font-bold text-slate-800 mb-1">{title}</h3>
         <p className="text-xs text-slate-600 leading-tight line-clamp-2">{description}</p>
       </div>

      {/* Drag indicator */}
      <div className="absolute top-2 right-2 opacity-40">
        <CursorArrowRaysIcon className="w-4 h-4 text-slate-500" />
      </div>

      {/* Floating particles */}
      <div className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full animate-pulse"></div>
      <div className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-gradient-to-r from-pink-400 to-orange-400 rounded-full animate-pulse delay-500"></div>
    </motion.div>
  );
};

export const FloatingBlocks: React.FC<{ onDragStart: (id: string, type: string) => void }> = ({ onDragStart }) => {
  const blocks: FloatingBlockProps[] = [
         {
       id: 'product-block',
       type: 'product',
       icon: ShoppingBagIcon,
       title: 'Карточка товара',
       description: 'Фото, цена и кнопка покупки',
       color: 'from-blue-500 to-purple-500',
       delay: 0.2
     },
     {
       id: 'gallery-block',
       type: 'gallery',
       icon: PhotoIcon,
       title: 'Галерея фото',
       description: 'Слайдер с превью товаров',
       color: 'from-pink-500 to-rose-500',
       delay: 0.4
     },
     {
       id: 'text-block',
       type: 'text',
       icon: ChatBubbleLeftIcon,
       title: 'Текстовый блок',
       description: 'Приветствие и описания',
       color: 'from-green-500 to-teal-500',
       delay: 0.6
     },
     {
       id: 'button-block',
       type: 'button',
       icon: CursorArrowRaysIcon,
       title: 'Кнопка действия',
       description: 'Переходы и навигация',
       color: 'from-orange-500 to-yellow-500',
       delay: 0.8
     }
  ];

  return (
    <div className="relative">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-8 text-center"
      >
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-xl border border-white/60 rounded-2xl shadow-xl shadow-slate-400/20 mb-4">
          <div className="w-2 h-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full animate-pulse"></div>
          <span className="text-slate-700 font-bold text-sm">ПЕРЕТАЩИТЕ БЛОКИ</span>
        </div>
        <p className="text-slate-600 text-sm font-light">
          Попробуйте drag & drop прямо сейчас!
        </p>
      </motion.div>

             {/* Floating Blocks */}
       <div className="space-y-4">
         {blocks.map((block) => (
           <FloatingBlock key={block.id} {...block} onDragStart={onDragStart} />
         ))}
       </div>

      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-purple-500/5 rounded-3xl blur-3xl -z-10"></div>
    </div>
  );
}; 