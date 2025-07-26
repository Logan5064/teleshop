'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  UsersIcon,
  CpuChipIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  ServerIcon,
  ExclamationTriangleIcon,
  GlobeAltIcon,
  ShoppingBagIcon,
  EyeIcon,
  ClockIcon,
  ShieldCheckIcon,
  BellIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon
} from '@heroicons/react/24/outline';
import adminApi from '@/lib/admin/adminApi';
import StatCard from '@/components/admin/StatCard';
import type { PlatformStats, SystemHealth, PlatformUser, PlatformBot } from '@/lib/admin/adminTypes';

export default function AdminDashboard() {
  const [stats, setStats] = useState<PlatformStats | null>(null);
  const [systemHealth, setSystemHealth] = useState<SystemHealth | null>(null);
  const [recentUsers, setRecentUsers] = useState<PlatformUser[]>([]);
  const [recentBots, setRecentBots] = useState<PlatformBot[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        
        // Загружаем все данные параллельно
        const [statsData, healthData, usersData, botsData] = await Promise.all([
          adminApi.getPlatformStats(),
          adminApi.getSystemHealth(),
          adminApi.getAllUsers(1, 5, { sort_by: 'created_at', sort_order: 'desc' }),
          adminApi.getAllBots(1, 5, { sort_by: 'created_at', sort_order: 'desc' })
        ]);

        setStats(statsData);
        setSystemHealth(healthData);
        setRecentUsers(usersData.users);
        setRecentBots(botsData.bots);
      } catch (error) {
        console.error('Error loading dashboard data:', error);
        
        // Мок данные для демонстрации
        setStats({
          totalUsers: 1247,
          activeUsers: 892,
          totalBots: 89,
          activeBots: 73,
          totalShops: 156,
          totalOrders: 3421,
          totalRevenue: 127834.50,
          usersGrowth: { daily: 12, weekly: 85, monthly: 324 },
          dailyActiveUsers: 456,
          weeklyActiveUsers: 678,
          monthlyActiveUsers: 892,
          botsCreatedToday: 3,
          botsActiveToday: 67,
          systemHealth: {
            status: 'healthy',
            uptime: 99.8,
            responseTime: 245,
            errorRate: 0.02
          }
        });

        setSystemHealth({
          servers: [
            { name: 'Web Server', status: 'online', cpu_usage: 45, memory_usage: 67, disk_usage: 34, uptime: 15.2 },
            { name: 'API Server', status: 'online', cpu_usage: 52, memory_usage: 78, disk_usage: 29, uptime: 15.2 },
            { name: 'Bot Manager', status: 'online', cpu_usage: 38, memory_usage: 45, disk_usage: 21, uptime: 14.8 }
          ],
          database: {
            status: 'healthy',
            connections: 23,
            query_time: 45,
            size: 2.4,
            backup_status: 'completed'
          },
          api: {
            response_time: 245,
            success_rate: 99.8,
            requests_per_minute: 1834,
            error_rate: 0.02
          },
          external_services: [
            { name: 'Telegram API', status: 'online', response_time: 123 },
            { name: 'Payment Gateway', status: 'online', response_time: 456 },
            { name: 'CDN', status: 'online', response_time: 67 }
          ]
        });
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Загрузка данных...</p>
        </div>
      </div>
    );
  }

  const HealthIndicator = ({ status, label }: { status: string; label: string }) => (
    <div className="flex items-center space-x-2">
      <div className={`w-3 h-3 rounded-full ${
        status === 'healthy' || status === 'online' ? 'bg-green-400' :
        status === 'warning' ? 'bg-yellow-400' : 'bg-red-400'
      }`}></div>
      <span className="text-sm text-gray-300">{label}</span>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-gray-400 mt-1">Обзор SaaS платформы TeleShop</p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-400">
          <ClockIcon className="w-4 h-4" />
          <span>Обновлено: {new Date().toLocaleTimeString('ru-RU')}</span>
        </div>
      </div>

      {/* Основная статистика */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Всего пользователей"
          value={stats?.totalUsers || 0}
          change={15.2}
          icon={UsersIcon}
          color="bg-blue-600"
        />
        <StatCard
          title="Активные боты"
          value={stats?.activeBots || 0}
          change={8.1}
          icon={CpuChipIcon}
          color="bg-purple-600"
        />
        <StatCard
          title="Общий доход"
          value={stats?.totalRevenue || 0}
          change={23.5}
          icon={CurrencyDollarIcon}
          color="bg-green-600"
          format="currency"
        />
        <StatCard
          title="Всего заказов"
          value={stats?.totalOrders || 0}
          change={12.8}
          icon={ShoppingBagIcon}
          color="bg-orange-600"
        />
      </div>

      {/* Дополнительная статистика */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Активные пользователи"
          value={stats?.activeUsers || 0}
          change={5.7}
          icon={EyeIcon}
          color="bg-cyan-600"
        />
        <StatCard
          title="Всего ботов"
          value={stats?.totalBots || 0}
          change={18.3}
          icon={CpuChipIcon}
          color="bg-indigo-600"
        />
        <StatCard
          title="Магазины"
          value={stats?.totalShops || 0}
          change={14.2}
          icon={GlobeAltIcon}
          color="bg-pink-600"
        />
        <StatCard
          title="Рост за день"
          value={stats?.usersGrowth.daily || 0}
          change={undefined}
          icon={ArrowTrendingUpIcon}
          color="bg-emerald-600"
        />
      </div>

      {/* Системное здоровье и мониторинг */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Статус серверов */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gray-800 rounded-xl p-6 border border-gray-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Серверы</h3>
            <ServerIcon className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {systemHealth?.servers.map((server, index) => (
              <div key={index} className="flex items-center justify-between">
                <HealthIndicator status={server.status} label={server.name} />
                <div className="text-sm text-gray-400">
                  CPU: {server.cpu_usage}%
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* База данных */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-800 rounded-xl p-6 border border-gray-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">База данных</h3>
            <ShieldCheckIcon className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            <HealthIndicator status={systemHealth?.database.status || 'healthy'} label="PostgreSQL" />
            <div className="text-sm text-gray-400">
              <p>Соединения: {systemHealth?.database.connections || 0}</p>
              <p>Время запроса: {systemHealth?.database.query_time || 0}ms</p>
              <p>Размер: {systemHealth?.database.size || 0}GB</p>
            </div>
          </div>
        </motion.div>

        {/* API метрики */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gray-800 rounded-xl p-6 border border-gray-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">API</h3>
            <ChartBarIcon className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Успешность:</span>
              <span className="text-green-400">{systemHealth?.api.success_rate || 0}%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Время ответа:</span>
              <span className="text-blue-400">{systemHealth?.api.response_time || 0}ms</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Запросов/мин:</span>
              <span className="text-purple-400">{systemHealth?.api.requests_per_minute || 0}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Последние пользователи и боты */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Новые пользователи */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gray-800 rounded-xl p-6 border border-gray-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Новые пользователи</h3>
            <UsersIcon className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {[1,2,3,4,5].map((i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-white">U{i}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">user{i}@example.com</p>
                    <p className="text-xs text-gray-400">{i} час назад</p>
                  </div>
                </div>
                <div className="text-xs text-gray-400">
                  {i === 1 ? 'Pro' : i === 2 ? 'Basic' : 'Free'}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Новые боты */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-800 rounded-xl p-6 border border-gray-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Новые боты</h3>
            <CpuChipIcon className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {[1,2,3,4,5].map((i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                    <CpuChipIcon className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Бот {i}</p>
                    <p className="text-xs text-gray-400">{i * 2} часа назад</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${i <= 3 ? 'bg-green-400' : 'bg-gray-400'}`}></div>
                  <span className="text-xs text-gray-400">
                    {i <= 3 ? 'Активен' : 'Остановлен'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Быстрые действия */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gray-800 rounded-xl p-6 border border-gray-700"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Быстрые действия</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors text-white text-center">
            <UsersIcon className="w-6 h-6 mx-auto mb-2" />
            <span className="text-sm">Управление пользователями</span>
          </button>
          <button className="p-4 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors text-white text-center">
            <CpuChipIcon className="w-6 h-6 mx-auto mb-2" />
            <span className="text-sm">Мониторинг ботов</span>
          </button>
          <button className="p-4 bg-green-600 hover:bg-green-700 rounded-lg transition-colors text-white text-center">
            <ChartBarIcon className="w-6 h-6 mx-auto mb-2" />
            <span className="text-sm">Аналитика</span>
          </button>
          <button className="p-4 bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors text-white text-center">
            <BellIcon className="w-6 h-6 mx-auto mb-2" />
            <span className="text-sm">Уведомления</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
} 