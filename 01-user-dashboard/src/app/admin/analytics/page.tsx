'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ChartBarIcon,
  GlobeAltIcon,
  UsersIcon,
  CurrencyDollarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  DevicePhoneMobileIcon,
  ComputerDesktopIcon,
  DeviceTabletIcon,
  CalendarIcon,
  ClockIcon,
  MapIcon
} from '@heroicons/react/24/outline';
import adminApi from '@/lib/admin/adminApi';
import type { AnalyticsData, RevenueData } from '@/lib/admin/adminTypes';

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [revenue, setRevenue] = useState<RevenueData | null>(null);
  const [period, setPeriod] = useState('30d');
  const [loading, setLoading] = useState(true);
  const [activeChart, setActiveChart] = useState('users');

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        setLoading(true);
        const [analyticsData, revenueData] = await Promise.all([
          adminApi.getAnalytics(period),
          adminApi.getRevenueData(period)
        ]);
        setAnalytics(analyticsData);
        setRevenue(revenueData);
      } catch (error) {
        console.error('Error loading analytics:', error);
        
        // Мок данные для демонстрации
        setAnalytics({
          usersByCountry: [
            { country: 'Россия', users: 456, percentage: 36.6 },
            { country: 'Украина', users: 234, percentage: 18.8 },
            { country: 'Казахстан', users: 123, percentage: 9.9 },
            { country: 'Беларусь', users: 89, percentage: 7.1 },
            { country: 'Узбекистан', users: 67, percentage: 5.4 },
            { country: 'Германия', users: 45, percentage: 3.6 },
            { country: 'США', users: 34, percentage: 2.7 },
            { country: 'Другие', users: 199, percentage: 15.9 }
          ],
          deviceStats: {
            mobile: 823,
            desktop: 298,
            tablet: 126
          },
          languageStats: [
            { language: 'Русский', users: 892, percentage: 71.5 },
            { language: 'Английский', users: 234, percentage: 18.8 },
            { language: 'Украинский', users: 89, percentage: 7.1 },
            { language: 'Другие', users: 32, percentage: 2.6 }
          ],
          hourlyTraffic: Array.from({ length: 24 }, (_, i) => ({
            hour: i,
            users: Math.floor(Math.random() * 100) + 20,
            requests: Math.floor(Math.random() * 500) + 100
          })),
          conversionFunnel: {
            visitors: 12547,
            registrations: 1247,
            bot_creations: 234,
            first_orders: 156,
            repeat_customers: 89
          }
        });

        setRevenue({
          totalRevenue: 127834.50,
          monthlyRevenue: 23456.78,
          dailyRevenue: 1234.56,
          revenueByPlan: [
            { plan: 'Free', revenue: 0, users: 823 },
            { plan: 'Basic', revenue: 12456.78, users: 234 },
            { plan: 'Pro', revenue: 67890.12, users: 156 },
            { plan: 'Enterprise', revenue: 47487.60, users: 34 }
          ],
          revenueHistory: Array.from({ length: 30 }, (_, i) => ({
            date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            revenue: Math.floor(Math.random() * 2000) + 500,
            orders: Math.floor(Math.random() * 50) + 10
          })),
          projectedRevenue: 156789.34,
          growthRate: 23.5
        });
      } finally {
        setLoading(false);
      }
    };

    loadAnalytics();
  }, [period]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Загрузка аналитики...</p>
        </div>
      </div>
    );
  }

  const MetricCard = ({ title, value, change, icon: Icon, color, format = 'number' }: any) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-800 rounded-xl p-6 border border-gray-700"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm">{title}</p>
          <p className="text-2xl font-bold text-white mt-1">
            {format === 'currency' ? `$${value.toLocaleString()}` : 
             format === 'percentage' ? `${value}%` : value.toLocaleString()}
          </p>
          {change !== undefined && (
            <div className={`flex items-center mt-2 text-sm ${change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {change >= 0 ? (
                <ArrowTrendingUpIcon className="w-4 h-4 mr-1" />
              ) : (
                <ArrowTrendingDownIcon className="w-4 h-4 mr-1" />
              )}
              <span>{Math.abs(change)}% за период</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </motion.div>
  );

  const ProgressBar = ({ label, value, total, color }: any) => {
    const percentage = (value / total) * 100;
    return (
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-300">{label}</span>
          <span className="text-white">{value.toLocaleString()}</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div 
            className={`h-2 rounded-full ${color}`}
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
        <div className="text-xs text-gray-400 text-right">
          {percentage.toFixed(1)}% от общего
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Заголовок и период */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Аналитика платформы</h1>
          <p className="text-gray-400 mt-1">Подробная статистика и метрики</p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="7d">7 дней</option>
            <option value="30d">30 дней</option>
            <option value="90d">3 месяца</option>
            <option value="1y">1 год</option>
          </select>
          <div className="flex items-center space-x-2 text-sm text-gray-400">
            <ClockIcon className="w-4 h-4" />
            <span>Обновлено: {new Date().toLocaleTimeString('ru-RU')}</span>
          </div>
        </div>
      </div>

      {/* Основные метрики */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Общий доход"
          value={revenue?.totalRevenue || 0}
          change={23.5}
          icon={CurrencyDollarIcon}
          color="bg-green-600"
          format="currency"
        />
        <MetricCard
          title="Конверсия"
          value={((analytics?.conversionFunnel.bot_creations || 0) / (analytics?.conversionFunnel.registrations || 1) * 100).toFixed(1)}
          change={5.2}
          icon={ArrowTrendingUpIcon}
          color="bg-purple-600"
          format="percentage"
        />
        <MetricCard
          title="Активные пользователи"
          value={analytics?.usersByCountry.reduce((sum, c) => sum + c.users, 0) || 0}
          change={12.8}
          icon={UsersIcon}
          color="bg-blue-600"
        />
        <MetricCard
          title="Средний чек"
          value={Math.floor((revenue?.totalRevenue || 0) / (analytics?.conversionFunnel.first_orders || 1))}
          change={8.1}
          icon={ChartBarIcon}
          color="bg-orange-600"
          format="currency"
        />
      </div>

      {/* География и устройства */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* География */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gray-800 rounded-xl p-6 border border-gray-700"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">География пользователей</h3>
            <GlobeAltIcon className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {analytics?.usersByCountry.map((country, index) => (
              <ProgressBar
                key={country.country}
                label={country.country}
                value={country.users}
                total={analytics.usersByCountry.reduce((sum, c) => sum + c.users, 0)}
                color={`bg-gradient-to-r ${index === 0 ? 'from-blue-500 to-purple-500' : 
                                        index === 1 ? 'from-purple-500 to-pink-500' :
                                        index === 2 ? 'from-green-500 to-blue-500' :
                                        'from-gray-500 to-gray-600'}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Устройства */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gray-800 rounded-xl p-6 border border-gray-700"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Устройства</h3>
            <ComputerDesktopIcon className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <DevicePhoneMobileIcon className="w-8 h-8 text-blue-400" />
                <div>
                  <p className="text-white font-medium">Мобильные</p>
                  <p className="text-gray-400 text-sm">
                    {((analytics?.deviceStats.mobile || 0) / ((analytics?.deviceStats.mobile || 0) + (analytics?.deviceStats.desktop || 0) + (analytics?.deviceStats.tablet || 0)) * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-white">{analytics?.deviceStats.mobile.toLocaleString()}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <ComputerDesktopIcon className="w-8 h-8 text-purple-400" />
                <div>
                  <p className="text-white font-medium">Десктоп</p>
                  <p className="text-gray-400 text-sm">
                    {((analytics?.deviceStats.desktop || 0) / ((analytics?.deviceStats.mobile || 0) + (analytics?.deviceStats.desktop || 0) + (analytics?.deviceStats.tablet || 0)) * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-white">{analytics?.deviceStats.desktop.toLocaleString()}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <DeviceTabletIcon className="w-8 h-8 text-green-400" />
                <div>
                  <p className="text-white font-medium">Планшеты</p>
                  <p className="text-gray-400 text-sm">
                    {((analytics?.deviceStats.tablet || 0) / ((analytics?.deviceStats.mobile || 0) + (analytics?.deviceStats.desktop || 0) + (analytics?.deviceStats.tablet || 0)) * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-white">{analytics?.deviceStats.tablet.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Воронка конверсии */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 rounded-xl p-6 border border-gray-700"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white">Воронка конверсии</h3>
          <ChartBarIcon className="w-5 h-5 text-gray-400" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            { label: 'Посетители', value: analytics?.conversionFunnel.visitors || 0, color: 'bg-blue-600' },
            { label: 'Регистрации', value: analytics?.conversionFunnel.registrations || 0, color: 'bg-purple-600' },
            { label: 'Создали ботов', value: analytics?.conversionFunnel.bot_creations || 0, color: 'bg-green-600' },
            { label: 'Первые заказы', value: analytics?.conversionFunnel.first_orders || 0, color: 'bg-orange-600' },
            { label: 'Повторные покупки', value: analytics?.conversionFunnel.repeat_customers || 0, color: 'bg-red-600' }
          ].map((step, index) => (
            <div key={step.label} className="text-center">
              <div className={`${step.color} rounded-lg p-4 mb-3`}>
                <p className="text-2xl font-bold text-white">{step.value.toLocaleString()}</p>
              </div>
              <p className="text-sm text-gray-300">{step.label}</p>
              {index > 0 && (
                <p className="text-xs text-gray-500 mt-1">
                  {(step.value / (index === 1 ? analytics?.conversionFunnel.visitors || 1 : 
                                 index === 2 ? analytics?.conversionFunnel.registrations || 1 :
                                 index === 3 ? analytics?.conversionFunnel.bot_creations || 1 :
                                 analytics?.conversionFunnel.first_orders || 1) * 100).toFixed(1)}% конверсия
                </p>
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Почасовая активность */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 rounded-xl p-6 border border-gray-700"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white">Активность по часам</h3>
          <CalendarIcon className="w-5 h-5 text-gray-400" />
        </div>
        
        <div className="grid grid-cols-12 gap-2">
          {analytics?.hourlyTraffic.map((hour) => (
            <div key={hour.hour} className="text-center">
              <div 
                className="bg-purple-600 rounded mb-2 transition-all hover:bg-purple-500"
                style={{ 
                  height: `${Math.max(10, (hour.users / Math.max(...analytics.hourlyTraffic.map(h => h.users))) * 60)}px`,
                  minHeight: '10px'
                }}
                title={`${hour.hour}:00 - ${hour.users} пользователей`}
              ></div>
              <p className="text-xs text-gray-400">{hour.hour}</p>
            </div>
          ))}
        </div>
        
        <div className="flex justify-between items-center mt-4 text-sm text-gray-400">
          <span>00:00</span>
          <span>Пиковое время: 14:00-18:00</span>
          <span>23:00</span>
        </div>
      </motion.div>

      {/* Доходы по планам */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 rounded-xl p-6 border border-gray-700"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white">Доходы по тарифным планам</h3>
          <CurrencyDollarIcon className="w-5 h-5 text-gray-400" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {revenue?.revenueByPlan.map((plan, index) => (
            <div key={plan.plan} className="bg-gray-700 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-white font-medium">{plan.plan}</h4>
                <span className={`w-3 h-3 rounded-full ${
                  index === 0 ? 'bg-gray-500' :
                  index === 1 ? 'bg-blue-500' :
                  index === 2 ? 'bg-purple-500' : 'bg-yellow-500'
                }`}></span>
              </div>
              <p className="text-2xl font-bold text-white mb-1">
                ${plan.revenue.toLocaleString()}
              </p>
              <p className="text-sm text-gray-400">
                {plan.users} пользователей
              </p>
              <p className="text-xs text-gray-500 mt-2">
                Средний доход: ${plan.users > 0 ? (plan.revenue / plan.users).toFixed(2) : '0.00'}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
} 