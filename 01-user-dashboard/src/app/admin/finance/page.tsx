'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  CurrencyDollarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  BanknotesIcon,
  CreditCardIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XCircleIcon,
  ChartBarIcon,
  CalendarIcon,
  ArrowPathIcon,
  EyeIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

interface FinancialMetrics {
  mrr: number;
  arr: number;
  churnRate: number;
  ltv: number;
  arpu: number;
  cac: number;
  paybackPeriod: number;
}

interface PaymentFlow {
  id: string;
  amount: number;
  status: 'success' | 'failed' | 'pending' | 'refunded';
  user: string;
  method: 'card' | 'crypto' | 'bank';
  timestamp: string;
  plan: string;
}

interface RevenueData {
  date: string;
  revenue: number;
  transactions: number;
  newCustomers: number;
}

export default function FinancePage() {
  const [metrics, setMetrics] = useState<FinancialMetrics>({
    mrr: 1245600,
    arr: 14947200,
    churnRate: 3.2,
    ltv: 15600,
    arpu: 2340,
    cac: 890,
    paybackPeriod: 4.2
  });

  const [payments, setPayments] = useState<PaymentFlow[]>([]);
  const [revenueData, setRevenueData] = useState<RevenueData[]>([]);
  const [timeRange, setTimeRange] = useState('30d');
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Генерация данных платежей в реальном времени
  useEffect(() => {
    const generatePayment = (): PaymentFlow => {
      const plans = ['Basic', 'Pro', 'Enterprise'];
      const methods = ['card', 'crypto', 'bank'] as const;
      const statuses = ['success', 'failed', 'pending'] as const;
      
      return {
        id: `pay_${Date.now()}_${Math.random().toString(36).slice(2)}`,
        amount: Math.floor(Math.random() * 10000) + 500,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        user: `user_${Math.floor(Math.random() * 1000)}`,
        method: methods[Math.floor(Math.random() * methods.length)],
        timestamp: new Date().toISOString(),
        plan: plans[Math.floor(Math.random() * plans.length)]
      };
    };

    // Генерируем начальные платежи
    const initialPayments = Array.from({ length: 20 }, generatePayment);
    setPayments(initialPayments);

    // Генерируем данные доходов
    const generateRevenueData = () => {
      const data: RevenueData[] = [];
      for (let i = 29; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        data.push({
          date: date.toISOString().split('T')[0],
          revenue: Math.floor(Math.random() * 50000) + 30000,
          transactions: Math.floor(Math.random() * 200) + 100,
          newCustomers: Math.floor(Math.random() * 50) + 10
        });
      }
      setRevenueData(data);
    };

    generateRevenueData();

    // Обновление в реальном времени
    if (autoRefresh) {
      const interval = setInterval(() => {
        const newPayment = generatePayment();
        setPayments(prev => [newPayment, ...prev.slice(0, 19)]);
      }, 3000 + Math.random() * 4000);

      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircleIcon className="w-5 h-5 text-green-400" />;
      case 'failed':
        return <XCircleIcon className="w-5 h-5 text-red-400" />;
      case 'pending':
        return <ClockIcon className="w-5 h-5 text-yellow-400" />;
      case 'refunded':
        return <ArrowPathIcon className="w-5 h-5 text-orange-400" />;
      default:
        return <ExclamationTriangleIcon className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-900 text-green-200 border-green-700';
      case 'failed':
        return 'bg-red-900 text-red-200 border-red-700';
      case 'pending':
        return 'bg-yellow-900 text-yellow-200 border-yellow-700';
      case 'refunded':
        return 'bg-orange-900 text-orange-200 border-orange-700';
      default:
        return 'bg-gray-900 text-gray-200 border-gray-700';
    }
  };

  const MetricCard = ({ title, value, change, format, icon: Icon }: any) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-800 p-6 rounded-xl border border-gray-700"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-400">{title}</h3>
        <Icon className="w-5 h-5 text-purple-400" />
      </div>
      
      <div className="flex items-end justify-between">
        <div>
          <p className="text-2xl font-bold text-white">
            {format === 'currency' ? `₽${value.toLocaleString()}` :
             format === 'percentage' ? `${value}%` :
             format === 'months' ? `${value} мес` :
             value.toLocaleString()}
          </p>
          {change && (
            <div className={`flex items-center text-sm mt-1 ${change > 0 ? 'text-green-400' : 'text-red-400'}`}>
              {change > 0 ? <ArrowTrendingUpIcon className="w-4 h-4 mr-1" /> : <ArrowTrendingDownIcon className="w-4 h-4 mr-1" />}
              <span>{Math.abs(change)}%</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Финансовая аналитика</h1>
          <p className="text-gray-400 mt-1">Полный контроль над доходами и платежами</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
          >
            <option value="7d">7 дней</option>
            <option value="30d">30 дней</option>
            <option value="90d">90 дней</option>
            <option value="1y">1 год</option>
          </select>
          
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              autoRefresh ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-600 hover:bg-gray-700'
            }`}
          >
            <EyeIcon className="w-5 h-5" />
            <span>{autoRefresh ? 'Live' : 'Paused'}</span>
          </button>
        </div>
      </div>

      {/* Ключевые метрики */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="MRR (Monthly Recurring Revenue)"
          value={metrics.mrr}
          change={12.5}
          format="currency"
          icon={CurrencyDollarIcon}
        />
        <MetricCard
          title="ARR (Annual Recurring Revenue)"
          value={metrics.arr}
          change={15.2}
          format="currency"
          icon={ArrowTrendingUpIcon}
        />
        <MetricCard
          title="Churn Rate"
          value={metrics.churnRate}
          change={-0.8}
          format="percentage"
          icon={ArrowTrendingDownIcon}
        />
        <MetricCard
          title="Customer LTV"
          value={metrics.ltv}
          change={8.3}
          format="currency"
          icon={BanknotesIcon}
        />
      </div>

      {/* Дополнительные метрики */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard
          title="ARPU (Average Revenue Per User)"
          value={metrics.arpu}
          change={5.7}
          format="currency"
          icon={ChartBarIcon}
        />
        <MetricCard
          title="CAC (Customer Acquisition Cost)"
          value={metrics.cac}
          change={-3.2}
          format="currency"
          icon={CreditCardIcon}
        />
        <MetricCard
          title="Payback Period"
          value={metrics.paybackPeriod}
          change={-0.5}
          format="months"
          icon={CalendarIcon}
        />
      </div>

      {/* График доходов */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 p-6 rounded-xl border border-gray-700"
      >
        <h3 className="text-xl font-semibold text-white mb-6">Динамика доходов</h3>
        <div className="h-64 flex items-end justify-between space-x-1">
          {revenueData.map((day, index) => {
            const height = (day.revenue / Math.max(...revenueData.map(d => d.revenue))) * 200;
            return (
              <div
                key={index}
                className="flex-1 bg-gradient-to-t from-purple-600 to-purple-400 rounded-t hover:from-purple-500 hover:to-purple-300 transition-colors cursor-pointer"
                style={{ height: `${height}px` }}
                title={`${day.date}: ₽${day.revenue.toLocaleString()}`}
              />
            );
          })}
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-2">
          <span>{revenueData[0]?.date}</span>
          <span>Сегодня</span>
        </div>
      </motion.div>

      {/* Платежи в реальном времени */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 p-6 rounded-xl border border-gray-700"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-white">Платежи в реальном времени</h3>
          {autoRefresh && (
            <div className="flex items-center space-x-2 text-green-400">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm">Live Updates</span>
            </div>
          )}
        </div>

        <div className="space-y-3 max-h-96 overflow-y-auto">
          {payments.map((payment) => (
            <motion.div
              key={payment.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center justify-between p-4 bg-gray-700 rounded-lg border border-gray-600"
            >
              <div className="flex items-center space-x-4">
                {getStatusIcon(payment.status)}
                <div>
                  <p className="text-white font-medium">₽{payment.amount.toLocaleString()}</p>
                  <p className="text-sm text-gray-400">{payment.user} • {payment.plan}</p>
                </div>
              </div>
              
              <div className="text-right">
                <span className={`px-2 py-1 rounded text-xs border ${getStatusColor(payment.status)}`}>
                  {payment.status}
                </span>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(payment.timestamp).toLocaleTimeString('ru-RU')}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Анализ подписок */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-800 p-6 rounded-xl border border-gray-700"
        >
          <h3 className="text-xl font-semibold text-white mb-6">Конверсия по планам</h3>
          <div className="space-y-4">
            {[
              { plan: 'Free → Basic', rate: 23.5, color: 'bg-blue-500' },
              { plan: 'Basic → Pro', rate: 15.2, color: 'bg-purple-500' },
              { plan: 'Pro → Enterprise', rate: 8.7, color: 'bg-yellow-500' }
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">{item.plan}</span>
                  <span className="text-white font-medium">{item.rate}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className={`${item.color} h-2 rounded-full transition-all duration-500`}
                    style={{ width: `${item.rate}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-800 p-6 rounded-xl border border-gray-700"
        >
          <h3 className="text-xl font-semibold text-white mb-6">Топ источники дохода</h3>
          <div className="space-y-4">
            {[
              { source: 'Подписки Pro', amount: 856200, percentage: 45.2 },
              { source: 'Подписки Basic', amount: 567800, percentage: 30.1 },
              { source: 'Enterprise', amount: 334500, percentage: 17.7 },
              { source: 'Комиссии', amount: 132100, percentage: 7.0 }
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">{item.source}</p>
                  <p className="text-sm text-gray-400">{item.percentage}% от общего дохода</p>
                </div>
                <p className="text-xl font-bold text-green-400">₽{item.amount.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
} 