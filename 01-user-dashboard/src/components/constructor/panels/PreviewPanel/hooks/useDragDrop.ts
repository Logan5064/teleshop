import { useState } from 'react';
import { BlockData } from '@/types/blocks';

interface UseDragDropProps {
  onBlockDrop: (blockType: string) => void;
  onBottomMenuSet: (menuBlock: BlockData) => void;
}

export const useDragDrop = ({ onBlockDrop, onBottomMenuSet }: UseDragDropProps) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Drag over triggered')
    setIsDragOver(true);
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Drag enter triggered')
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Drag leave triggered')
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX;
    const y = e.clientY;
    
    if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) {
      setIsDragOver(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const blockType = e.dataTransfer.getData('text/plain');
    if (!blockType) return;
    
    // Список типов меню
    const menuTypes = ['floating-menu', 'wave-menu', 'segmented-menu', 'animated-menu', 'shadow-menu', 'glow-menu'];
    
    if (menuTypes.includes(blockType)) {
      // Если это меню - заменяем bottomMenu
      const newMenuBlock: BlockData = {
        id: `menu-${Date.now()}`,
        type: blockType as any,
        data: {}, // Будет заполнено дефолтными данными
        order: 0 // Добавляем обязательное поле order
      };
      onBottomMenuSet(newMenuBlock);
    } else {
      // Обычные блоки добавляем в список
      onBlockDrop(blockType);
    }
  };

  return {
    isDragOver,
    handleDragOver,
    handleDragEnter,
    handleDragLeave,
    handleDrop
  };
}; 