'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  RocketLaunchIcon,
  StopIcon,
  PlayIcon,
  UsersIcon,
  ChartBarIcon,
  BoltIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  GlobeAltIcon,
  ChatBubbleLeftRightIcon,
  CommandLineIcon,
  CpuChipIcon,
  SignalIcon,
  ServerIcon,
  UserGroupIcon,
  SpeakerWaveIcon,
  PaperAirplaneIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline';

interface AuthBotStatus {
  isOnline: boolean;
  uptime: string;
  version: string;
  lastUpdate: string;
  memoryUsage: number;
  cpuUsage: number;
  activeConnections: number;
}

interface BotStats {
  totalUsers: number;
  newUsersToday: number;
  activeUsersLast24h: number;
  totalAuthentications: number;
  authsToday: number;
  successRate: number;
  avgResponseTime: number;
  errorRate: number;
}

interface RecentActivity {
  id: string;
  type: 'auth' | 'registration' | 'command' | 'error';
  user: string;
  message: string;
  timestamp: string;
  status: 'success' | 'error' | 'warning';
}

export default function AuthBotManagementPage() {
  const [botStatus, setBotStatus] = useState<AuthBotStatus>({
    isOnline: true,
    uptime: '7 дней 14 часов',
    version: 'v2.1.4',
    lastUpdate: '2024-01-15 14:30',
    memoryUsage: 342,
    cpuUsage: 15,
    activeConnections: 1247
  });

  const [botStats, setBotStats] = useState<BotStats>({
    totalUsers: 15847,
    newUsersToday: 126,
    activeUsersLast24h: 3421,
    totalAuthentications: 89234,
    authsToday: 891,
    successRate: 98.7,
    avgResponseTime: 234,
    errorRate: 1.3
  });

  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([
    {
      id: '1',
      type: 'auth',
      user: '@user12345',
      message: 'Успешная авторизация',
      timestamp: '14:32:15',
      status: 'success'
    },
    {
      id: '2',
      type: 'registration',
      user: '@newuser789',
      message: 'Новая регистрация',
      timestamp: '14:31:42',
      status: 'success'
    },
    {
      id: '3',
      type: 'command',
      user: '@admin',
      message: 'Команда /stats выполнена',
      timestamp: '14:30:18',
      status: 'success'
    },
    {
      id: '4',
      type: 'error',
      user: '@user567',
      message: 'Ошибка авторизации - неверный код',
      timestamp: '14:29:33',
      status: 'error'
    },
    {
      id: '5',
      type: 'auth',
      user: '@developer1',
      message: 'Авторизация администратора',
      timestamp: '14:28:51',
      status: 'success'
    }
  ]);

  const [isLoading, setIsLoading] = useState(false);

  // Имитация загрузки данных
  useEffect(() => {
    const interval = setInterval(() => {
      setBotStats(prev => ({
        ...prev,
        activeUsersLast24h: prev.activeUsersLast24h + Math.floor(Math.random() * 5),
        authsToday: prev.authsToday + Math.floor(Math.random() * 3)
      }));

      setBotStatus(prev => ({
        ...prev,
        activeConnections: prev.activeConnections + Math.floor(Math.random() * 10 - 5),
        cpuUsage: Math.max(5, Math.min(95, prev.cpuUsage + Math.floor(Math.random() * 6 - 3))),
        memoryUsage: Math.max(200, Math.min(800, prev.memoryUsage + Math.floor(Math.random() * 20 - 10)))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleBotAction = async (action: 'restart' | 'stop' | 'start') => {
    setIsLoading(true);
    // Имитация API вызова
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (action === 'restart') {
      setBotStatus(prev => ({ ...prev, uptime: '0 минут', lastUpdate: new Date().toLocaleString() }));
    } else if (action === 'stop') {
      setBotStatus(prev => ({ ...prev, isOnline: false }));
    } else if (action === 'start') {
      setBotStatus(prev => ({ ...prev, isOnline: true, uptime: '0 минут' }));
    }
    
    setIsLoading(false);
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'auth': return CheckCircleIcon;
      case 'registration': return UserGroupIcon;
      case 'command': return CommandLineIcon;
      case 'error': return ExclamationTriangleIcon;
      default: return ChatBubbleLeftRightIcon;
    }
  };

  const getActivityColor = (status: string) => {
    switch (status) {
      case 'success': return 'text-green-400';
      case 'error': return 'text-red-400';
      case 'warning': return 'text-yellow-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl">
                <RocketLaunchIcon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Auth Bot Management</h1>
                <p className="text-gray-400">Управление центральным ботом авторизации платформы</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
                botStatus.isOnline ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
              }`}>
                <div className={`w-2 h-2 rounded-full ${
                  botStatus.isOnline ? 'bg-green-400 animate-pulse' : 'bg-red-400'
                }`}></div>
                <span className="font-medium">
                  {botStatus.isOnline ? 'ОНЛАЙН' : 'ОФЛАЙН'}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4">Быстрые действия</h2>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => handleBotAction('restart')}
                disabled={isLoading}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
              >
                <BoltIcon className="w-5 h-5" />
                <span>Перезапустить</span>
              </button>
              
              {botStatus.isOnline ? (
                <button
                  onClick={() => handleBotAction('stop')}
                  disabled={isLoading}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                >
                  <StopIcon className="w-5 h-5" />
                  <span>Остановить</span>
                </button>
              ) : (
                <button
                  onClick={() => handleBotAction('start')}
                  disabled={isLoading}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                >
                  <PlayIcon className="w-5 h-5" />
                  <span>Запустить</span>
                </button>
              )}
              
              <button className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
                <SpeakerWaveIcon className="w-5 h-5" />
                <span>Создать рассылку</span>
              </button>
              
              <button className="flex items-center space-x-2 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg transition-colors">
                <DocumentTextIcon className="w-5 h-5" />
                <span>Просмотр логов</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Status Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Время работы</p>
                <p className="text-2xl font-bold text-white">{botStatus.uptime}</p>
              </div>
              <ClockIcon className="w-8 h-8 text-blue-400" />
            </div>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Память</p>
                <p className="text-2xl font-bold text-white">{botStatus.memoryUsage} MB</p>
              </div>
              <ServerIcon className="w-8 h-8 text-green-400" />
            </div>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">CPU</p>
                <p className="text-2xl font-bold text-white">{botStatus.cpuUsage}%</p>
              </div>
              <CpuChipIcon className="w-8 h-8 text-purple-400" />
            </div>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Соединения</p>
                <p className="text-2xl font-bold text-white">{botStatus.activeConnections}</p>
              </div>
              <SignalIcon className="w-8 h-8 text-yellow-400" />
            </div>
          </div>
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8"
        >
          {/* User Statistics */}
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
              <UsersIcon className="w-6 h-6 mr-3 text-blue-400" />
              Статистика пользователей
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-400 text-sm">Всего пользователей</p>
                <p className="text-2xl font-bold text-white">{botStats.totalUsers.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Новых сегодня</p>
                <p className="text-2xl font-bold text-green-400">+{botStats.newUsersToday}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Активных за 24ч</p>
                <p className="text-2xl font-bold text-blue-400">{botStats.activeUsersLast24h.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Авторизаций сегодня</p>
                <p className="text-2xl font-bold text-purple-400">{botStats.authsToday}</p>
              </div>
            </div>
          </div>

          {/* Performance Statistics */}
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
              <ChartBarIcon className="w-6 h-6 mr-3 text-green-400" />
              Производительность
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-400 text-sm">Успешность</p>
                <p className="text-2xl font-bold text-green-400">{botStats.successRate}%</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Время ответа</p>
                <p className="text-2xl font-bold text-blue-400">{botStats.avgResponseTime}ms</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Всего авторизаций</p>
                <p className="text-2xl font-bold text-white">{botStats.totalAuthentications.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Ошибки</p>
                <p className="text-2xl font-bold text-red-400">{botStats.errorRate}%</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gray-800 border border-gray-700 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white flex items-center">
              <ChatBubbleLeftRightIcon className="w-6 h-6 mr-3 text-purple-400" />
              Последняя активность
            </h3>
            <button className="text-purple-400 hover:text-purple-300 transition-colors">
              Просмотреть все
            </button>
          </div>
          
          <div className="space-y-4">
            {recentActivity.map((activity, index) => {
              const Icon = getActivityIcon(activity.type);
              return (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center space-x-4 p-4 bg-gray-700/50 rounded-lg"
                >
                  <Icon className={`w-5 h-5 ${getActivityColor(activity.status)}`} />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-white font-medium">{activity.message}</p>
                      <span className="text-gray-400 text-sm">{activity.timestamp}</span>
                    </div>
                    <p className="text-gray-400 text-sm">{activity.user}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
} 