import { useState } from 'react';
import { BlockData } from '@/types/blocks';

interface UseDragDropProps {
  onBlockDrop: (blockType: string) => void;
}

export const useDragDrop = ({ onBlockDrop }: UseDragDropProps) => {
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
    
    // Все блоки (включая меню) добавляем через onBlockDrop
    // Логика замены меню будет в useBlocksManager
    onBlockDrop(blockType);
  };

  return {
    isDragOver,
    handleDragOver,
    handleDragEnter,
    handleDragLeave,
    handleDrop
  };
}; 