'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Bars3Icon,
  MagnifyingGlassIcon,
  BellIcon,
  UserCircleIcon,
  CpuChipIcon,
  UsersIcon,
  ServerIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import adminApi from '@/lib/admin/adminApi';

interface AdminHeaderProps {
  adminData: any;
  onSidebarToggle: () => void;
  sidebarOpen: boolean;
}

interface LiveStats {
  online_users: number;
  active_bots: number;
  current_load: number;
  requests_per_minute: number;
  errors_per_minute: number;
  database_connections: number;
}

interface Notification {
  id: number;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  timestamp: string;
  read: boolean;
}

export default function AdminHeader({ adminData, onSidebarToggle, sidebarOpen }: AdminHeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [liveStats, setLiveStats] = useState<LiveStats | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Обновление времени
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Загрузка live статистики
  useEffect(() => {
    const loadLiveStats = async () => {
      try {
        const stats = await adminApi.getLiveStats();
        setLiveStats(stats);
      } catch (error) {
        console.error('Error loading live stats:', error);
      }
    };

    loadLiveStats();
    
    // Обновляем каждые 30 секунд
    const interval = setInterval(loadLiveStats, 30000);
    return () => clearInterval(interval);
  }, []);

  // Мок уведомления (позже заменить на реальные)
  useEffect(() => {
    setNotifications([
      {
        id: 1,
        title: 'Высокая нагрузка',
        message: 'CPU сервера превысил 85%',
        type: 'warning',
        timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
        read: false
      },
      {
        id: 2,
        title: 'Новый пользователь',
        message: 'Зарегистрировался пользователь @newuser123',
        type: 'info',
        timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
        read: false
      },
      {
        id: 3,
        title: 'Ошибка бота',
        message: 'Бот "Магазин одежды" остановлен из-за ошибки',
        type: 'error',
        timestamp: new Date(Date.now() - 30 * 60000).toISOString(),
        read: true
      }
    ]);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getStatusColor = (value: number, type: 'load' | 'errors') => {
    if (type === 'load') {
      if (value < 50) return 'text-green-400';
      if (value < 80) return 'text-yellow-400';
      return 'text-red-400';
    } else {
      if (value < 5) return 'text-green-400';
      if (value < 15) return 'text-yellow-400';
      return 'text-red-400';
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'error':
        return <ExclamationTriangleIcon className="w-5 h-5 text-red-400" />;
      case 'warning':
        return <ExclamationTriangleIcon className="w-5 h-5 text-yellow-400" />;
      case 'success':
        return <CheckCircleIcon className="w-5 h-5 text-green-400" />;
      default:
        return <BellIcon className="w-5 h-5 text-blue-400" />;
    }
  };

  const formatTime = (timestamp: string) => {
    const diff = Date.now() - new Date(timestamp).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Только что';
    if (minutes < 60) return `${minutes} мин назад`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} ч назад`;
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <header className="bg-gray-900 border-b border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Левая часть - кнопка меню и поиск */}
        <div className="flex items-center space-x-4">
          {/* Кнопка меню для мобильных */}
          <button
            onClick={onSidebarToggle}
            className="lg:hidden p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors text-gray-400 hover:text-white"
          >
            <Bars3Icon className="w-5 h-5" />
          </button>

          {/* Поиск */}
          <div className="hidden md:block">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск пользователей, ботов..."
                className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent w-80"
              />
            </div>
          </div>
        </div>

        {/* Центральная часть - live статистика */}
        {liveStats && (
          <div className="hidden xl:flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <UsersIcon className="w-5 h-5 text-blue-400" />
              <span className="text-sm text-gray-400">Online:</span>
              <span className="text-sm font-medium text-white">{liveStats.online_users}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <CpuChipIcon className="w-5 h-5 text-cyan-400" />
              <span className="text-sm text-gray-400">Боты:</span>
              <span className="text-sm font-medium text-white">{liveStats.active_bots}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <ServerIcon className={`w-5 h-5 ${getStatusColor(liveStats.current_load, 'load')}`} />
              <span className="text-sm text-gray-400">Нагрузка:</span>
              <span className={`text-sm font-medium ${getStatusColor(liveStats.current_load, 'load')}`}>
                {liveStats.current_load}%
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <ExclamationTriangleIcon className={`w-5 h-5 ${getStatusColor(liveStats.errors_per_minute, 'errors')}`} />
              <span className="text-sm text-gray-400">Ошибки/мин:</span>
              <span className={`text-sm font-medium ${getStatusColor(liveStats.errors_per_minute, 'errors')}`}>
                {liveStats.errors_per_minute}
              </span>
            </div>
          </div>
        )}

        {/* Правая часть - уведомления, время, профиль */}
        <div className="flex items-center space-x-4">
          {/* Время */}
          <div className="hidden md:flex items-center space-x-2 text-gray-400">
            <ClockIcon className="w-5 h-5" />
            <span className="text-sm font-medium">
              {currentTime.toLocaleTimeString('ru-RU', { 
                hour: '2-digit', 
                minute: '2-digit',
                second: '2-digit'
              })}
            </span>
          </div>

          {/* Уведомления */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors text-gray-400 hover:text-white"
            >
              <BellIcon className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Dropdown уведомлений */}
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 mt-2 w-80 bg-gray-800 rounded-lg shadow-xl border border-gray-600 z-50"
              >
                <div className="p-4 border-b border-gray-700">
                  <h3 className="text-lg font-semibold text-white">Уведомления</h3>
                  <p className="text-sm text-gray-400">{unreadCount} непрочитанных</p>
                </div>
                
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 border-b border-gray-700 hover:bg-gray-700 transition-colors ${
                        !notification.read ? 'bg-gray-750' : ''
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        {getNotificationIcon(notification.type)}
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-white">{notification.title}</h4>
                          <p className="text-sm text-gray-400 mt-1">{notification.message}</p>
                          <p className="text-xs text-gray-500 mt-2">{formatTime(notification.timestamp)}</p>
                        </div>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="p-4 border-t border-gray-700">
                  <button className="text-sm text-purple-400 hover:text-purple-300">
                    Показать все уведомления
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Профиль админа */}
          <div className="relative">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center space-x-3 p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
            >
              <UserCircleIcon className="w-8 h-8 text-purple-400" />
              {adminData && (
                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-white">{adminData.login}</p>
                  <p className="text-xs text-gray-400">Super Admin</p>
                </div>
              )}
            </button>

            {/* Dropdown профиля */}
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 mt-2 w-64 bg-gray-800 rounded-lg shadow-xl border border-gray-600 z-50"
              >
                <div className="p-4 border-b border-gray-700">
                  <div className="flex items-center space-x-3">
                    <UserCircleIcon className="w-12 h-12 text-purple-400" />
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        {adminData?.first_name} {adminData?.last_name}
                      </h3>
                      <p className="text-sm text-gray-400">{adminData?.login}</p>
                      <p className="text-xs text-purple-400">Super Administrator</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-2">
                  <button className="w-full text-left px-3 py-2 text-sm text-gray-300 hover:bg-gray-700 rounded">
                    Профиль
                  </button>
                  <button className="w-full text-left px-3 py-2 text-sm text-gray-300 hover:bg-gray-700 rounded">
                    Настройки
                  </button>
                  <button className="w-full text-left px-3 py-2 text-sm text-red-400 hover:bg-gray-700 rounded">
                    Выйти
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Мобильный поиск */}
      <div className="md:hidden mt-4">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Поиск..."
            className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent w-full"
          />
        </div>
      </div>
    </header>
  );
} 