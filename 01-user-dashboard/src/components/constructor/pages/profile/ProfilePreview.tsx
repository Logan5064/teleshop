'use client'

import React from 'react'
import { usePageSettings } from '@/hooks/constructor/usePageSettings'
import TelegramHeader from '../../TelegramHeader'

interface ProfilePreviewProps {
  className?: string
  botName?: string
}

export default function ProfilePreview({ className = '', botName }: ProfilePreviewProps) {
  const { pageSettings } = usePageSettings()
  const profileSettings = pageSettings?.profile || {}

  return (
    <div className="w-full h-full flex flex-col bg-white">
      {/* Telegram шапка */}
      <TelegramHeader botName={botName} title="Профиль" />
      
      {/* Содержимое профиля */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="profile-header">
        <div className="profile-avatar">
          <div className="avatar-placeholder">
            👤
          </div>
        </div>
        <div className="profile-info">
          <h2>Имя пользователя</h2>
          <p>@username</p>
        </div>
      </div>

      <div className="profile-sections">
        <div className="profile-section">
          <h3>Мои заказы</h3>
          <div className="orders-list">
            <div className="order-item">
              <span>Заказ #12345</span>
              <span className="order-status">Доставлен</span>
            </div>
            <div className="order-item">
              <span>Заказ #12344</span>
              <span className="order-status">В пути</span>
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h3>Настройки</h3>
          <div className="settings-list">
            <div className="setting-item">
              <span>Уведомления</span>
              <input type="checkbox" defaultChecked />
            </div>
            <div className="setting-item">
              <span>Язык</span>
              <select defaultValue="ru">
                <option value="ru">Русский</option>
                <option value="en">English</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .profile-preview {
          padding: 20px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .profile-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 24px;
          padding-bottom: 16px;
          border-bottom: 1px solid #eee;
        }

        .profile-avatar {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: #f0f0f0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .avatar-placeholder {
          font-size: 24px;
          color: #666;
        }

        .profile-info h2 {
          margin: 0 0 4px 0;
          font-size: 18px;
          font-weight: 600;
        }

        .profile-info p {
          margin: 0;
          color: #666;
          font-size: 14px;
        }

        .profile-sections {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .profile-section h3 {
          margin: 0 0 12px 0;
          font-size: 16px;
          font-weight: 600;
        }

        .orders-list, .settings-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .order-item, .setting-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px;
          background: #f8f9fa;
          border-radius: 8px;
        }

        .order-status {
          font-size: 12px;
          padding: 4px 8px;
          border-radius: 4px;
          background: #e3f2fd;
          color: #1976d2;
        }

        .setting-item input, .setting-item select {
          padding: 4px 8px;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 14px;
        }
      `}</style>
      </div>
    </div>
  )
}