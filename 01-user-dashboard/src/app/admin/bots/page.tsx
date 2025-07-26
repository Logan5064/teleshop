'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  CpuChipIcon,
  PlayIcon,
  StopIcon,
  EyeIcon,
  TrashIcon,
  UsersIcon,
  ShoppingBagIcon,
  CurrencyDollarIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XCircleIcon,
  ChartBarIcon,
  ClockIcon,
  SignalIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';
import adminApi from '@/lib/admin/adminApi';
import type { PlatformBot, BotFilters } from '@/lib/admin/adminTypes';

export default function BotsPage() {
  const [bots, setBots] = useState<PlatformBot[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<BotFilters>({
    search: '',
    status: '',
    is_active: undefined,
    sort_by: 'created_at',
    sort_order: 'desc'
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    pages: 0
  });
  const [selectedBot, setSelectedBot] = useState<PlatformBot | null>(null);

  // Загрузка ботов
  useEffect(() => {
    const loadBots = async () => {
      try {
        setLoading(true);
        const response = await adminApi.getAllBots(pagination.page, pagination.limit, filters);
        setBots(response.bots);
        setPagination(prev => ({
          ...prev,
          total: response.total,
          pages: response.pages
        }));
      } catch (error) {
        console.error('Error loading bots:', error);
        
        // Мок данные для демонстрации
        const mockBots: PlatformBot[] = Array.from({ length: 20 }, (_, i) => ({
          id: i + 1,
          user_id: Math.floor(Math.random() * 100) + 1,
          shop_name: `Магазин ${i + 1}`,
          bot_token: `bot${i + 1}_token`,
          bot_username: `shop${i + 1}_bot`,
          is_active: Math.random() > 0.3,
          status: ['running', 'stopped', 'error', 'pending'][Math.floor(Math.random() * 4)] as any,
          subscribers_count: Math.floor(Math.random() * 1000),
          orders_count: Math.floor(Math.random() * 500),
          revenue: Math.floor(Math.random() * 50000),
          products_count: Math.floor(Math.random() * 100),
          categories_count: Math.floor(Math.random() * 20),
          created_at: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
          last_activity: Math.random() > 0.2 ? new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString() : undefined,
          messages_sent: Math.floor(Math.random() * 10000),
          commands_processed: Math.floor(Math.random() * 5000),
          owner: {
            telegram_id: `${123456789 + i}`,
            username: `user${i + 1}`,
            first_name: `User${i + 1}`
          },
          performance: {
            response_time: Math.floor(Math.random() * 1000) + 100,
            error_rate: Math.random() * 5,
            uptime_percentage: 95 + Math.random() * 5
          }
        }));
        
        setBots(mockBots);
        setPagination(prev => ({ ...prev, total: 89, pages: 5 }));
      } finally {
        setLoading(false);
      }
    };

    loadBots();
  }, [pagination.page, pagination.limit, filters]);

  const handleFilterChange = (key: keyof BotFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const toggleBotStatus = async (botId: number, isActive: boolean) => {
    try {
      await adminApi.toggleBotStatus(botId, isActive);
      setBots(prev => prev.map(bot => 
        bot.id === botId ? { ...bot, is_active: isActive, status: isActive ? 'running' : 'stopped' } : bot
      ));
    } catch (error) {
      console.error('Error toggling bot status:', error);
    }
  };

  const deleteBot = async (botId: number) => {
    if (!confirm('Вы уверены, что хотите удалить этого бота?')) return;
    
    try {
      await adminApi.deleteBot(botId);
      setBots(prev => prev.filter(bot => bot.id !== botId));
    } catch (error) {
      console.error('Error deleting bot:', error);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      running: { bg: 'bg-green-900', text: 'text-green-300', icon: CheckCircleIcon },
      stopped: { bg: 'bg-gray-900', text: 'text-gray-300', icon: XCircleIcon },
      error: { bg: 'bg-red-900', text: 'text-red-300', icon: ExclamationTriangleIcon },
      pending: { bg: 'bg-yellow-900', text: 'text-yellow-300', icon: ClockIcon }
    };
    const variant = variants[status as keyof typeof variants] || variants.stopped;
    const Icon = variant.icon;
    
    return (
      <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${variant.bg} ${variant.text}`}>
        <Icon className="w-3 h-3" />
        <span>{status === 'running' ? 'Работает' : status === 'stopped' ? 'Остановлен' : status === 'error' ? 'Ошибка' : 'Ожидание'}</span>
      </span>
    );
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPerformanceColor = (value: number, type: 'response' | 'error' | 'uptime') => {
    if (type === 'response') {
      if (value < 300) return 'text-green-400';
      if (value < 1000) return 'text-yellow-400';
      return 'text-red-400';
    } else if (type === 'error') {
      if (value < 1) return 'text-green-400';
      if (value < 3) return 'text-yellow-400';
      return 'text-red-400';
    } else {
      if (value > 99) return 'text-green-400';
      if (value > 95) return 'text-yellow-400';
      return 'text-red-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Мониторинг ботов</h1>
          <p className="text-gray-400 mt-1">
            Всего ботов: {pagination.total} • Активных: {bots.filter(b => b.is_active).length}
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span className="text-gray-400">Live мониторинг</span>
          </div>
        </div>
      </div>

      {/* Фильтры */}
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {/* Поиск */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-2">Поиск</label>
            <input
              type="text"
              value={filters.search || ''}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              placeholder="Название бота, владелец..."
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          {/* Статус */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Статус</label>
            <select
              value={filters.status || ''}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="">Все статусы</option>
              <option value="running">Работает</option>
              <option value="stopped">Остановлен</option>
              <option value="error">Ошибка</option>
              <option value="pending">Ожидание</option>
            </select>
          </div>

          {/* Активность */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Активность</label>
            <select
              value={filters.is_active === undefined ? '' : filters.is_active.toString()}
              onChange={(e) => handleFilterChange('is_active', e.target.value === '' ? undefined : e.target.value === 'true')}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="">Все боты</option>
              <option value="true">Активные</option>
              <option value="false">Неактивные</option>
            </select>
          </div>

          {/* Сортировка */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Сортировка</label>
            <select
              value={`${filters.sort_by}_${filters.sort_order}`}
              onChange={(e) => {
                const [sort_by, sort_order] = e.target.value.split('_');
                handleFilterChange('sort_by', sort_by);
                handleFilterChange('sort_order', sort_order);
              }}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="created_at_desc">Новые первыми</option>
              <option value="created_at_asc">Старые первыми</option>
              <option value="subscribers_count_desc">Больше подписчиков</option>
              <option value="revenue_desc">Больше доходов</option>
              <option value="orders_count_desc">Больше заказов</option>
            </select>
          </div>
        </div>
      </div>

      {/* Быстрая статистика */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Работающие боты</p>
              <p className="text-2xl font-bold text-green-400">
                {bots.filter(b => b.status === 'running').length}
              </p>
            </div>
            <CpuChipIcon className="w-8 h-8 text-green-400" />
          </div>
        </div>
        
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">С ошибками</p>
              <p className="text-2xl font-bold text-red-400">
                {bots.filter(b => b.status === 'error').length}
              </p>
            </div>
            <ExclamationTriangleIcon className="w-8 h-8 text-red-400" />
          </div>
        </div>
        
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Общий доход</p>
              <p className="text-2xl font-bold text-purple-400">
                ${bots.reduce((sum, bot) => sum + bot.revenue, 0).toLocaleString()}
              </p>
            </div>
            <CurrencyDollarIcon className="w-8 h-8 text-purple-400" />
          </div>
        </div>
        
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Подписчики</p>
              <p className="text-2xl font-bold text-blue-400">
                {bots.reduce((sum, bot) => sum + bot.subscribers_count, 0).toLocaleString()}
              </p>
            </div>
            <UsersIcon className="w-8 h-8 text-blue-400" />
          </div>
        </div>
      </div>

      {/* Таблица ботов */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Бот
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Статус
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Аудитория
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Продажи
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Производительность
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Владелец
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Действия
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center">
                    <div className="flex items-center justify-center">
                      <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                      <span className="ml-3 text-gray-400">Загрузка ботов...</span>
                    </div>
                  </td>
                </tr>
              ) : bots.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-gray-400">
                    Боты не найдены
                  </td>
                </tr>
              ) : (
                bots.map((bot) => (
                  <motion.tr
                    key={bot.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-gray-750 transition-colors"
                  >
                    {/* Бот */}
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center">
                          <CpuChipIcon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{bot.shop_name}</p>
                          <p className="text-xs text-gray-400">@{bot.bot_username}</p>
                          <p className="text-xs text-gray-500">ID: {bot.id}</p>
                        </div>
                      </div>
                    </td>

                    {/* Статус */}
                    <td className="px-6 py-4">
                      <div className="space-y-2">
                        {getStatusBadge(bot.status)}
                        {bot.last_activity && (
                          <p className="text-xs text-gray-400">
                            {formatDate(bot.last_activity)}
                          </p>
                        )}
                      </div>
                    </td>

                    {/* Аудитория */}
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-1">
                          <UsersIcon className="w-4 h-4 text-blue-400" />
                          <span className="text-sm text-white">{bot.subscribers_count.toLocaleString()}</span>
                          <span className="text-xs text-gray-400">подписчиков</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <GlobeAltIcon className="w-4 h-4 text-purple-400" />
                          <span className="text-sm text-white">{bot.products_count}</span>
                          <span className="text-xs text-gray-400">товаров</span>
                        </div>
                      </div>
                    </td>

                    {/* Продажи */}
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-1">
                          <CurrencyDollarIcon className="w-4 h-4 text-green-400" />
                          <span className="text-sm font-medium text-white">
                            ${bot.revenue.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <ShoppingBagIcon className="w-4 h-4 text-orange-400" />
                          <span className="text-sm text-white">{bot.orders_count}</span>
                          <span className="text-xs text-gray-400">заказов</span>
                        </div>
                      </div>
                    </td>

                    {/* Производительность */}
                    <td className="px-6 py-4">
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Время отклика:</span>
                          <span className={getPerformanceColor(bot.performance.response_time, 'response')}>
                            {bot.performance.response_time}ms
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Ошибки:</span>
                          <span className={getPerformanceColor(bot.performance.error_rate, 'error')}>
                            {bot.performance.error_rate.toFixed(1)}%
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Аптайм:</span>
                          <span className={getPerformanceColor(bot.performance.uptime_percentage, 'uptime')}>
                            {bot.performance.uptime_percentage.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Владелец */}
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm text-white">{bot.owner.first_name}</p>
                        <p className="text-xs text-gray-400">@{bot.owner.username}</p>
                        <p className="text-xs text-gray-500">ID: {bot.owner.telegram_id}</p>
                      </div>
                    </td>

                    {/* Действия */}
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setSelectedBot(bot)}
                          className="p-2 text-gray-400 hover:text-blue-400 hover:bg-gray-700 rounded transition-colors"
                          title="Подробности"
                        >
                          <EyeIcon className="w-4 h-4" />
                        </button>
                        
                        <button
                          onClick={() => toggleBotStatus(bot.id, !bot.is_active)}
                          className={`p-2 hover:bg-gray-700 rounded transition-colors ${
                            bot.is_active ? 'text-gray-400 hover:text-red-400' : 'text-gray-400 hover:text-green-400'
                          }`}
                          title={bot.is_active ? 'Остановить' : 'Запустить'}
                        >
                          {bot.is_active ? (
                            <StopIcon className="w-4 h-4" />
                          ) : (
                            <PlayIcon className="w-4 h-4" />
                          )}
                        </button>
                        
                        <button
                          onClick={() => deleteBot(bot.id)}
                          className="p-2 text-gray-400 hover:text-red-400 hover:bg-gray-700 rounded transition-colors"
                          title="Удалить"
                        >
                          <TrashIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Пагинация */}
        <div className="bg-gray-700 px-6 py-4 flex items-center justify-between">
          <div className="text-sm text-gray-400">
            Показано {(pagination.page - 1) * pagination.limit + 1}-{Math.min(pagination.page * pagination.limit, pagination.total)} из {pagination.total}
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setPagination(prev => ({ ...prev, page: Math.max(1, prev.page - 1) }))}
              disabled={pagination.page === 1}
              className="px-3 py-1 bg-gray-600 hover:bg-gray-500 disabled:opacity-50 disabled:cursor-not-allowed rounded text-white transition-colors"
            >
              Назад
            </button>
            <span className="text-sm text-gray-400">
              Страница {pagination.page} из {pagination.pages}
            </span>
            <button
              onClick={() => setPagination(prev => ({ ...prev, page: Math.min(prev.pages, prev.page + 1) }))}
              disabled={pagination.page === pagination.pages}
              className="px-3 py-1 bg-gray-600 hover:bg-gray-500 disabled:opacity-50 disabled:cursor-not-allowed rounded text-white transition-colors"
            >
              Вперед
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 