'use client';
import React from 'react';
import { useScreenSize } from '../telegram';
import useConstructorScreenSize from '../../hooks/useConstructorScreenSize';

/**
 * 🧪 Тестовый компонент для сравнения размеров экрана
 * 
 * Показывает разницу между старым и новым хуками
 */
export default function TestScreenSize() {
  const oldScreenSize = useScreenSize();
  const newScreenSize = useConstructorScreenSize();

  return (
    <div style={{
      padding: '20px',
      backgroundColor: '#f5f5f5',
      borderRadius: '12px',
      margin: '20px',
      fontFamily: 'system-ui'
    }}>
      <h3 style={{ margin: '0 0 16px 0', color: '#333' }}>🧪 Тест размеров экрана</h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        {/* Старый хук */}
        <div style={{
          padding: '12px',
          backgroundColor: '#ffebee',
          borderRadius: '8px',
          border: '2px solid #f44336'
        }}>
          <h4 style={{ margin: '0 0 8px 0', color: '#d32f2f' }}>❌ Старый useScreenSize</h4>
          <p style={{ margin: '4px 0', fontSize: '14px' }}>
            <strong>Ширина:</strong> {oldScreenSize.screenWidth}px
          </p>
          <p style={{ margin: '4px 0', fontSize: '14px' }}>
            <strong>Тип:</strong> {oldScreenSize.isMobile ? 'Mobile' : oldScreenSize.isTablet ? 'Tablet' : 'Desktop'}
          </p>
          <p style={{ margin: '4px 0', fontSize: '12px', color: '#666' }}>
            Проблема: возвращает размер окна браузера
          </p>
        </div>

        {/* Новый хук */}
        <div style={{
          padding: '12px',
          backgroundColor: '#e8f5e8',
          borderRadius: '8px',
          border: '2px solid #4caf50'
        }}>
          <h4 style={{ margin: '0 0 8px 0', color: '#2e7d32' }}>✅ Новый useConstructorScreenSize</h4>
          <p style={{ margin: '4px 0', fontSize: '14px' }}>
            <strong>Ширина:</strong> {newScreenSize.screenWidth}px
          </p>
          <p style={{ margin: '4px 0', fontSize: '14px' }}>
            <strong>Тип:</strong> {newScreenSize.isMobile ? 'Mobile' : newScreenSize.isTablet ? 'Tablet' : 'Desktop'}
          </p>
          <p style={{ margin: '4px 0', fontSize: '12px', color: '#666' }}>
            Решение: фиксированные 390px для конструктора
          </p>
        </div>
      </div>

      {/* Индикатор правильности */}
      <div style={{
        marginTop: '16px',
        padding: '12px',
        backgroundColor: newScreenSize.screenWidth === 390 ? '#e8f5e8' : '#ffebee',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        {newScreenSize.screenWidth === 390 ? (
          <span style={{ color: '#2e7d32', fontWeight: 'bold' }}>
            ✅ Отлично! Новый хук возвращает правильные 390px
          </span>
        ) : (
          <span style={{ color: '#d32f2f', fontWeight: 'bold' }}>
            ❌ Что-то не так. Ожидалось 390px, получено {newScreenSize.screenWidth}px
          </span>
        )}
      </div>
    </div>
  );
}