'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  UserGroupIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  EyeIcon,
  ChatBubbleLeftIcon,
  NoSymbolIcon,
  CheckCircleIcon,
  ClockIcon,
  GlobeAltIcon,
  DevicePhoneMobileIcon,
  CalendarIcon,
  ChartBarIcon,
  UserPlusIcon,
  UsersIcon,
  ExclamationTriangleIcon,
  ShieldCheckIcon,
  StarIcon,
  FireIcon
} from '@heroicons/react/24/outline';

interface PlatformUser {
  id: string;
  telegramId: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  languageCode?: string;
  isActive: boolean;
  isBlocked: boolean;
  isPremium: boolean;
  registrationDate: string;
  lastActivity: string;
  totalSessions: number;
  totalShops: number;
  subscription: 'free' | 'premium' | 'business' | 'enterprise';
  country?: string;
  city?: string;
  deviceType: 'mobile' | 'desktop' | 'tablet';
  referralSource?: string;
  totalRevenue: number;
}

interface UserStats {
  total: number;
  active: number;
  blocked: number;
  premium: number;
  newToday: number;
  newThisWeek: number;
  newThisMonth: number;
  avgSessions: number;
  totalRevenue: number;
}

export default function PlatformUsersPage() {
  const [users, setUsers] = useState<PlatformUser[]>([
    {
      id: '1',
      telegramId: '123456789',
      username: 'john_doe',
      firstName: 'John',
      lastName: 'Doe',
      languageCode: 'en',
      isActive: true,
      isBlocked: false,
      isPremium: true,
      registrationDate: '2024-01-10',
      lastActivity: '2024-01-16 14:30',
      totalSessions: 45,
      totalShops: 3,
      subscription: 'premium',
      country: 'USA',
      city: 'New York',
      deviceType: 'mobile',
      referralSource: 'google',
      totalRevenue: 2999
    },
    {
      id: '2',
      telegramId: '987654321',
      username: 'shopowner_ru',
      firstName: 'Анна',
      lastName: 'Петрова',
      languageCode: 'ru',
      isActive: true,
      isBlocked: false,
      isPremium: true,
      registrationDate: '2024-01-05',
      lastActivity: '2024-01-16 12:15',
      totalSessions: 128,
      totalShops: 7,
      subscription: 'business',
      country: 'Russia',
      city: 'Moscow',
      deviceType: 'desktop',
      referralSource: 'telegram',
      totalRevenue: 8999
    },
    {
      id: '3',
      telegramId: '456789123',
      username: 'newbie_2024',
      firstName: 'Mike',
      lastName: 'Johnson',
      languageCode: 'en',
      isActive: false,
      isBlocked: false,
      isPremium: false,
      registrationDate: '2024-01-15',
      lastActivity: '2024-01-15 09:45',
      totalSessions: 2,
      totalShops: 0,
      subscription: 'free',
      country: 'Canada',
      city: 'Toronto',
      deviceType: 'mobile',
      referralSource: 'friend',
      totalRevenue: 0
    },
    {
      id: '4',
      telegramId: '789123456',
      username: 'blocked_user',
      firstName: 'Спамер',
      lastName: 'Заблокированный',
      languageCode: 'ru',
      isActive: false,
      isBlocked: true,
      isPremium: false,
      registrationDate: '2024-01-03',
      lastActivity: '2024-01-08 16:20',
      totalSessions: 15,
      totalShops: 1,
      subscription: 'free',
      country: 'Russia',
      city: 'Saint Petersburg',
      deviceType: 'desktop',
      referralSource: 'spam',
      totalRevenue: 0
    }
  ]);

  const [filteredUsers, setFilteredUsers] = useState<PlatformUser[]>(users);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'active' | 'premium' | 'blocked' | 'new'>('all');
  const [isLoading, setIsLoading] = useState(false);

  const userStats: UserStats = {
    total: users.length,
    active: users.filter(u => u.isActive && !u.isBlocked).length,
    blocked: users.filter(u => u.isBlocked).length,
    premium: users.filter(u => u.isPremium).length,
    newToday: users.filter(u => u.registrationDate === '2024-01-16').length,
    newThisWeek: users.filter(u => {
      const regDate = new Date(u.registrationDate);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return regDate >= weekAgo;
    }).length,
    newThisMonth: users.filter(u => {
      const regDate = new Date(u.registrationDate);
      const monthAgo = new Date();
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      return regDate >= monthAgo;
    }).length,
    avgSessions: Math.round(users.reduce((sum, u) => sum + u.totalSessions, 0) / users.length),
    totalRevenue: users.reduce((sum, u) => sum + u.totalRevenue, 0)
  };

  useEffect(() => {
    let filtered = users;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(user =>
        user.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.telegramId.includes(searchTerm)
      );
    }

    // Status filter
    switch (selectedFilter) {
      case 'active':
        filtered = filtered.filter(u => u.isActive && !u.isBlocked);
        break;
      case 'premium':
        filtered = filtered.filter(u => u.isPremium);
        break;
      case 'blocked':
        filtered = filtered.filter(u => u.isBlocked);
        break;
      case 'new':
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        filtered = filtered.filter(u => new Date(u.registrationDate) >= weekAgo);
        break;
    }

    setFilteredUsers(filtered);
  }, [searchTerm, selectedFilter, users]);

  const handleUserAction = async (userId: string, action: 'block' | 'unblock' | 'message' | 'view') => {
    setIsLoading(true);
    
    // Имитация API вызова
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (action === 'block') {
      setUsers(prev => prev.map(u => 
        u.id === userId ? { ...u, isBlocked: true, isActive: false } : u
      ));
    } else if (action === 'unblock') {
      setUsers(prev => prev.map(u => 
        u.id === userId ? { ...u, isBlocked: false } : u
      ));
    }
    
    setIsLoading(false);
  };

  const getSubscriptionColor = (subscription: string) => {
    switch (subscription) {
      case 'free': return 'text-gray-400 bg-gray-400/20';
      case 'premium': return 'text-blue-400 bg-blue-400/20';
      case 'business': return 'text-purple-400 bg-purple-400/20';
      case 'enterprise': return 'text-yellow-400 bg-yellow-400/20';
      default: return 'text-gray-400 bg-gray-400/20';
    }
  };

  const getSubscriptionIcon = (subscription: string) => {
    switch (subscription) {
      case 'premium': return CheckCircleIcon;
      case 'business': return StarIcon;
      case 'enterprise': return FireIcon;
      default: return UserGroupIcon;
    }
  };

  const formatRevenue = (amount: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB'
    }).format(amount);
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
              <div className="p-3 bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl">
                <UserGroupIcon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Пользователи платформы</h1>
                <p className="text-gray-400">Управление всеми пользователями Auth Bot</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                <ChatBubbleLeftIcon className="w-5 h-5" />
                <span>Массовая рассылка</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
                <ChartBarIcon className="w-5 h-5" />
                <span>Аналитика</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Всего пользователей</p>
                <p className="text-2xl font-bold text-white">{userStats.total.toLocaleString()}</p>
              </div>
              <UsersIcon className="w-8 h-8 text-blue-400" />
            </div>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Активных</p>
                <p className="text-2xl font-bold text-green-400">{userStats.active}</p>
              </div>
              <CheckCircleIcon className="w-8 h-8 text-green-400" />
            </div>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Premium пользователей</p>
                <p className="text-2xl font-bold text-purple-400">{userStats.premium}</p>
              </div>
              <StarIcon className="w-8 h-8 text-purple-400" />
            </div>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Доход</p>
                <p className="text-2xl font-bold text-yellow-400">{formatRevenue(userStats.totalRevenue)}</p>
              </div>
              <ChartBarIcon className="w-8 h-8 text-yellow-400" />
            </div>
          </div>
        </motion.div>

        {/* Additional Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Новые пользователи</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Сегодня:</span>
                <span className="text-green-400 font-medium">+{userStats.newToday}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">За неделю:</span>
                <span className="text-blue-400 font-medium">+{userStats.newThisWeek}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">За месяц:</span>
                <span className="text-purple-400 font-medium">+{userStats.newThisMonth}</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Активность</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Средние сессии:</span>
                <span className="text-white font-medium">{userStats.avgSessions}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Заблокированных:</span>
                <span className="text-red-400 font-medium">{userStats.blocked}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Конверсия в Premium:</span>
                <span className="text-yellow-400 font-medium">{((userStats.premium / userStats.total) * 100).toFixed(1)}%</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">География</h3>
            <div className="space-y-3">
              {Object.entries(filteredUsers.reduce((acc, user) => {
                const country = user.country || 'Unknown';
                acc[country] = (acc[country] || 0) + 1;
                return acc;
              }, {} as Record<string, number>)).slice(0, 3).map(([country, count]) => (
                <div key={country} className="flex justify-between">
                  <span className="text-gray-400">{country}:</span>
                  <span className="text-white font-medium">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gray-800 border border-gray-700 rounded-2xl p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-wrap gap-2">
              {['all', 'active', 'premium', 'blocked', 'new'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter as any)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    selectedFilter === filter
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {filter === 'all' && 'Все'}
                  {filter === 'active' && 'Активные'}
                  {filter === 'premium' && 'Premium'}
                  {filter === 'blocked' && 'Заблокированные'}
                  {filter === 'new' && 'Новые'}
                </button>
              ))}
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Поиск пользователей..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <button className="flex items-center space-x-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors">
                <FunnelIcon className="w-5 h-5" />
                <span>Фильтры</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Users Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden"
        >
          <div className="p-6 border-b border-gray-700">
            <h3 className="text-xl font-semibold text-white">
              Пользователи ({filteredUsers.length})
            </h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-700/50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Пользователь</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Подписка</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Активность</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Статистика</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Доход</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Действия</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {filteredUsers.map((user, index) => {
                  const SubscriptionIcon = getSubscriptionIcon(user.subscription);
                  return (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-gray-700/30 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            user.isBlocked ? 'bg-red-500/20' : user.isPremium ? 'bg-purple-500/20' : 'bg-gray-600'
                          }`}>
                            {user.isBlocked ? (
                              <NoSymbolIcon className="w-5 h-5 text-red-400" />
                            ) : user.isPremium ? (
                              <StarIcon className="w-5 h-5 text-purple-400" />
                            ) : (
                              <UsersIcon className="w-5 h-5 text-gray-400" />
                            )}
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <p className="text-white font-medium">
                                {user.firstName} {user.lastName}
                              </p>
                              {!user.isActive && !user.isBlocked && (
                                <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded-full">
                                  Неактивен
                                </span>
                              )}
                              {user.isBlocked && (
                                <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs rounded-full">
                                  Заблокирован
                                </span>
                              )}
                            </div>
                            <p className="text-gray-400 text-sm">@{user.username}</p>
                            <p className="text-gray-500 text-xs">ID: {user.telegramId}</p>
                          </div>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <SubscriptionIcon className="w-5 h-5 text-purple-400" />
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSubscriptionColor(user.subscription)}`}>
                            {user.subscription.toUpperCase()}
                          </span>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2 text-sm">
                            <CalendarIcon className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-300">Рег: {user.registrationDate}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm">
                            <ClockIcon className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-300">Активность: {user.lastActivity}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm">
                            <GlobeAltIcon className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-300">{user.country}, {user.city}</span>
                          </div>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4">
                        <div className="space-y-1 text-sm">
                          <div className="text-gray-300">
                            Сессии: <span className="text-white font-medium">{user.totalSessions}</span>
                          </div>
                          <div className="text-gray-300">
                            Магазины: <span className="text-white font-medium">{user.totalShops}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <DevicePhoneMobileIcon className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-300">{user.deviceType}</span>
                          </div>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4">
                        <div className="text-lg font-semibold text-green-400">
                          {formatRevenue(user.totalRevenue)}
                        </div>
                        {user.referralSource && (
                          <div className="text-xs text-gray-400">
                            Источник: {user.referralSource}
                          </div>
                        )}
                      </td>
                      
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleUserAction(user.id, 'view')}
                            className="p-2 text-gray-400 hover:text-blue-400 hover:bg-gray-700 rounded-lg transition-colors"
                          >
                            <EyeIcon className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleUserAction(user.id, 'message')}
                            className="p-2 text-gray-400 hover:text-green-400 hover:bg-gray-700 rounded-lg transition-colors"
                          >
                            <ChatBubbleLeftIcon className="w-5 h-5" />
                          </button>
                          {user.isBlocked ? (
                            <button
                              onClick={() => handleUserAction(user.id, 'unblock')}
                              disabled={isLoading}
                              className="p-2 text-gray-400 hover:text-green-400 hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50"
                            >
                              <CheckCircleIcon className="w-5 h-5" />
                            </button>
                          ) : (
                            <button
                              onClick={() => handleUserAction(user.id, 'block')}
                              disabled={isLoading}
                              className="p-2 text-gray-400 hover:text-red-400 hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50"
                            >
                              <NoSymbolIcon className="w-5 h-5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
} 