'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  UserCircleIcon,
  CpuChipIcon,
  CurrencyDollarIcon,
  CalendarIcon,
  GlobeAltIcon,
  ShieldExclamationIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowUpIcon,
  ArrowDownIcon
} from '@heroicons/react/24/outline';
import adminApi from '@/lib/admin/adminApi';
import type { PlatformUser, UserFilters } from '@/lib/admin/adminTypes';

export default function UsersPage() {
  const [users, setUsers] = useState<PlatformUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<UserFilters>({
    search: '',
    subscription_plan: '',
    is_active: undefined,
    country: '',
    sort_by: 'created_at',
    sort_order: 'desc'
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    pages: 0
  });
  const [selectedUser, setSelectedUser] = useState<PlatformUser | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  // Загрузка пользователей
  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        const response = await adminApi.getAllUsers(pagination.page, pagination.limit, filters);
        setUsers(response.users);
        setPagination(prev => ({
          ...prev,
          total: response.total,
          pages: response.pages
        }));
      } catch (error) {
        console.error('Error loading users:', error);
        
        // Мок данные для демонстрации
        const mockUsers: PlatformUser[] = Array.from({ length: 20 }, (_, i) => ({
          id: i + 1,
          telegram_id: `${123456789 + i}`,
          username: `user${i + 1}`,
          first_name: `User${i + 1}`,
          last_name: `LastName${i + 1}`,
          email: `user${i + 1}@example.com`,
          phone: `+7${Math.random().toString().slice(2, 12)}`,
          is_active: Math.random() > 0.2,
          subscription_plan: ['free', 'basic', 'pro', 'enterprise'][Math.floor(Math.random() * 4)] as any,
          subscription_expires: Math.random() > 0.5 ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() : undefined,
          bots_count: Math.floor(Math.random() * 5),
          shops_count: Math.floor(Math.random() * 3),
          total_orders: Math.floor(Math.random() * 100),
          total_revenue: Math.floor(Math.random() * 10000),
          created_at: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
          last_login: Math.random() > 0.3 ? new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString() : undefined,
          last_activity: Math.random() > 0.2 ? new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString() : undefined,
          total_logins: Math.floor(Math.random() * 500),
          language_code: ['ru', 'en', 'es', 'de'][Math.floor(Math.random() * 4)],
          country: ['RU', 'US', 'DE', 'ES', 'FR'][Math.floor(Math.random() * 5)],
          referral_source: Math.random() > 0.5 ? ['google', 'telegram', 'social', 'direct'][Math.floor(Math.random() * 4)] : undefined,
          telegram_profile: {
            is_premium: Math.random() > 0.8,
            photo_url: Math.random() > 0.5 ? `https://example.com/avatar${i}.jpg` : undefined,
            bio: Math.random() > 0.7 ? `Bio for user ${i + 1}` : undefined
          }
        }));
        
        setUsers(mockUsers);
        setPagination(prev => ({ ...prev, total: 1247, pages: 63 }));
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, [pagination.page, pagination.limit, filters]);

  const handleFilterChange = (key: keyof UserFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handleSort = (field: string) => {
    const newOrder = filters.sort_by === field && filters.sort_order === 'asc' ? 'desc' : 'asc';
    setFilters(prev => ({
      ...prev,
      sort_by: field as any,
      sort_order: newOrder
    }));
  };

  const toggleUserStatus = async (userId: number, isActive: boolean) => {
    try {
      await adminApi.toggleUserStatus(userId, isActive);
      setUsers(prev => prev.map(user => 
        user.id === userId ? { ...user, is_active: isActive } : user
      ));
    } catch (error) {
      console.error('Error toggling user status:', error);
    }
  };

  const getSubscriptionBadge = (plan: string) => {
    const colors = {
      free: 'bg-gray-600 text-gray-200',
      basic: 'bg-blue-600 text-blue-100',
      pro: 'bg-purple-600 text-purple-100',
      enterprise: 'bg-gold-600 text-yellow-100'
    };
    return colors[plan as keyof typeof colors] || colors.free;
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

  const SortButton = ({ field, children }: { field: string; children: React.ReactNode }) => (
    <button
      onClick={() => handleSort(field)}
      className="flex items-center space-x-1 text-left hover:text-purple-400 transition-colors"
    >
      <span>{children}</span>
      {filters.sort_by === field && (
        filters.sort_order === 'asc' ? 
          <ArrowUpIcon className="w-4 h-4" /> : 
          <ArrowDownIcon className="w-4 h-4" />
      )}
    </button>
  );

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Управление пользователями</h1>
          <p className="text-gray-400 mt-1">
            Всего пользователей: {pagination.total.toLocaleString()}
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors text-white"
          >
            <FunnelIcon className="w-5 h-5" />
            <span>Фильтры</span>
          </button>
        </div>
      </div>

      {/* Поиск и фильтры */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: showFilters ? 1 : 0, height: showFilters ? 'auto' : 0 }}
        className="bg-gray-800 rounded-xl p-6 border border-gray-700 overflow-hidden"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Поиск */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Поиск</label>
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={filters.search || ''}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                placeholder="Имя, email, Telegram ID..."
                className="pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent w-full"
              />
            </div>
          </div>

          {/* Подписка */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Подписка</label>
            <select
              value={filters.subscription_plan || ''}
              onChange={(e) => handleFilterChange('subscription_plan', e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="">Все планы</option>
              <option value="free">Free</option>
              <option value="basic">Basic</option>
              <option value="pro">Pro</option>
              <option value="enterprise">Enterprise</option>
            </select>
          </div>

          {/* Статус */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Статус</label>
            <select
              value={filters.is_active === undefined ? '' : filters.is_active.toString()}
              onChange={(e) => handleFilterChange('is_active', e.target.value === '' ? undefined : e.target.value === 'true')}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="">Все статусы</option>
              <option value="true">Активные</option>
              <option value="false">Заблокированные</option>
            </select>
          </div>

          {/* Страна */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Страна</label>
            <select
              value={filters.country || ''}
              onChange={(e) => handleFilterChange('country', e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="">Все страны</option>
              <option value="RU">Россия</option>
              <option value="US">США</option>
              <option value="DE">Германия</option>
              <option value="ES">Испания</option>
              <option value="FR">Франция</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Таблица пользователей */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  <SortButton field="created_at">Пользователь</SortButton>
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Подписка
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  <SortButton field="bots_count">Активность</SortButton>
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  <SortButton field="revenue">Доходы</SortButton>
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  <SortButton field="last_activity">Последняя активность</SortButton>
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Статус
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
                      <span className="ml-3 text-gray-400">Загрузка пользователей...</span>
                    </div>
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-gray-400">
                    Пользователи не найдены
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-gray-750 transition-colors"
                  >
                    {/* Пользователь */}
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center">
                          {user.telegram_profile?.photo_url ? (
                            <img 
                              src={user.telegram_profile.photo_url} 
                              alt=""
                              className="w-10 h-10 rounded-full"
                            />
                          ) : (
                            <UserCircleIcon className="w-6 h-6 text-white" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">
                            {user.first_name} {user.last_name}
                          </p>
                          <p className="text-xs text-gray-400">
                            @{user.username} • ID: {user.telegram_id}
                          </p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    </td>

                    {/* Подписка */}
                    <td className="px-6 py-4">
                      <div>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSubscriptionBadge(user.subscription_plan)}`}>
                          {user.subscription_plan.toUpperCase()}
                        </span>
                        {user.subscription_expires && (
                          <p className="text-xs text-gray-400 mt-1">
                            до {formatDate(user.subscription_expires)}
                          </p>
                        )}
                      </div>
                    </td>

                    {/* Активность */}
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center space-x-1">
                          <CpuChipIcon className="w-4 h-4 text-purple-400" />
                          <span className="text-white">{user.bots_count}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <GlobeAltIcon className="w-4 h-4 text-blue-400" />
                          <span className="text-white">{user.shops_count}</span>
                        </div>
                        <div className="text-gray-400">
                          {user.total_orders} заказов
                        </div>
                      </div>
                    </td>

                    {/* Доходы */}
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-1">
                        <CurrencyDollarIcon className="w-4 h-4 text-green-400" />
                        <span className="text-sm font-medium text-white">
                          ${user.total_revenue.toLocaleString()}
                        </span>
                      </div>
                    </td>

                    {/* Последняя активность */}
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        {user.last_activity ? (
                          <>
                            <p className="text-white">{formatDate(user.last_activity)}</p>
                            <p className="text-gray-400">{user.country}</p>
                          </>
                        ) : (
                          <span className="text-gray-500">Не активен</span>
                        )}
                      </div>
                    </td>

                    {/* Статус */}
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleUserStatus(user.id, !user.is_active)}
                        className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium transition-colors ${
                          user.is_active 
                            ? 'bg-green-900 text-green-300 hover:bg-green-800'
                            : 'bg-red-900 text-red-300 hover:bg-red-800'
                        }`}
                      >
                        {user.is_active ? (
                          <>
                            <CheckCircleIcon className="w-3 h-3" />
                            <span>Активен</span>
                          </>
                        ) : (
                          <>
                            <XCircleIcon className="w-3 h-3" />
                            <span>Заблокирован</span>
                          </>
                        )}
                      </button>
                    </td>

                    {/* Действия */}
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setSelectedUser(user)}
                          className="p-2 text-gray-400 hover:text-blue-400 hover:bg-gray-700 rounded transition-colors"
                          title="Просмотр"
                        >
                          <EyeIcon className="w-4 h-4" />
                        </button>
                        <button
                          className="p-2 text-gray-400 hover:text-yellow-400 hover:bg-gray-700 rounded transition-colors"
                          title="Редактировать"
                        >
                          <PencilIcon className="w-4 h-4" />
                        </button>
                        <button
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