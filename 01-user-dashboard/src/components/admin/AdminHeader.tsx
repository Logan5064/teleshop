'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BellIcon,
  UserCircleIcon,
  MagnifyingGlassIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  ChevronDownIcon
} from '@heroicons/react/24/outline';

export default function AdminHeader() {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, text: 'Новый пользователь зарегистрировался', time: '2 мин назад', type: 'info' },
    { id: 2, text: 'Критическая ошибка в API', time: '5 мин назад', type: 'error' },
    { id: 3, text: 'Бэкап базы данных завершен', time: '1 час назад', type: 'success' }
  ];

  const stats = [
    { label: 'Онлайн пользователей', value: '1,247' },
    { label: 'Активных ботов', value: '89' },
    { label: 'Доход сегодня', value: '₽156,800' }
  ];

  return (
    <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Live Stats */}
        <div className="flex items-center space-x-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-xs text-gray-400">{stat.label}</p>
              <p className="text-sm font-semibold text-white">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Search & Actions */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Поиск..."
              className="bg-gray-700 text-white pl-10 pr-4 py-2 rounded-lg border border-gray-600 focus:border-purple-500 focus:outline-none w-64"
            />
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-gray-400 hover:text-white transition-colors"
            >
              <BellIcon className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </button>

            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 mt-2 w-80 bg-gray-800 rounded-lg shadow-lg border border-gray-700 z-50"
              >
                <div className="p-4 border-b border-gray-700">
                  <h3 className="text-white font-semibold">Уведомления</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications.map((notification) => (
                    <div key={notification.id} className="p-4 border-b border-gray-700 hover:bg-gray-700">
                      <p className="text-white text-sm">{notification.text}</p>
                      <p className="text-gray-400 text-xs mt-1">{notification.time}</p>
                    </div>
                  ))}
                </div>
                <div className="p-2">
                  <button className="w-full text-purple-400 hover:text-purple-300 text-sm">
                    Показать все уведомления
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Settings */}
          <button className="p-2 text-gray-400 hover:text-white transition-colors">
            <Cog6ToothIcon className="w-6 h-6" />
          </button>

          {/* Profile Menu */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <UserCircleIcon className="w-8 h-8 text-gray-400" />
              <div className="text-left">
                <p className="text-white text-sm font-medium">Admin</p>
                <p className="text-gray-400 text-xs">Logan5064</p>
              </div>
              <ChevronDownIcon className="w-4 h-4 text-gray-400" />
            </button>

            {showProfileMenu && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg border border-gray-700 z-50"
              >
                <div className="p-2">
                  <button className="w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-700 rounded transition-colors">
                    Профиль
                  </button>
                  <button className="w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-700 rounded transition-colors">
                    Настройки
                  </button>
                  <hr className="my-2 border-gray-700" />
                  <button className="w-full text-left px-3 py-2 text-red-400 hover:text-red-300 hover:bg-gray-700 rounded transition-colors flex items-center space-x-2">
                    <ArrowRightOnRectangleIcon className="w-4 h-4" />
                    <span>Выйти</span>
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
} 