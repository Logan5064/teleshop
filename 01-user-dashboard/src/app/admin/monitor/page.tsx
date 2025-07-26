'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  EyeIcon,
  SignalIcon,
  CpuChipIcon,
  ServerIcon,
  UsersIcon,
  ChartBarIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  ArrowPathIcon,
  PlayIcon,
  PauseIcon,
  BoltIcon,
  FireIcon,
  CloudIcon
} from '@heroicons/react/24/outline';
import adminApi from '@/lib/admin/adminApi';

interface LiveMetrics {
  timestamp: number;
  cpu_usage: number;
  memory_usage: number;
  active_users: number;
  requests_per_second: number;
  response_time: number;
  error_rate: number;
  database_connections: number;
  bot_messages: number;
}

export default function LiveMonitorPage() {
  const [isLive, setIsLive] = useState(true);
  const [metrics, setMetrics] = useState<LiveMetrics[]>([]);
  const [currentMetrics, setCurrentMetrics] = useState<LiveMetrics | null>(null);
  const [alerts, setAlerts] = useState<Array<{ id: number; type: string; message: string; timestamp: number }>>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const maxDataPoints = 60; // Показывать последние 60 точек (5 минут при обновлении каждые 5 секунд)

  // Генерация случайных метрик для демонстрации
  const generateMetrics = (): LiveMetrics => {
    const now = Date.now();
    const baseMetrics = metrics.length > 0 ? metrics[metrics.length - 1] : {
      cpu_usage: 45,
      memory_usage: 67,
      active_users: 234,
      requests_per_second: 15,
      response_time: 245,
      error_rate: 0.5,
      database_connections: 23,
      bot_messages: 156
    };

    // Добавляем небольшие вариации
    return {
      timestamp: now,
      cpu_usage: Math.max(0, Math.min(100, baseMetrics.cpu_usage + (Math.random() - 0.5) * 10)),
      memory_usage: Math.max(0, Math.min(100, baseMetrics.memory_usage + (Math.random() - 0.5) * 8)),
      active_users: Math.max(0, baseMetrics.active_users + Math.floor((Math.random() - 0.5) * 20)),
      requests_per_second: Math.max(0, baseMetrics.requests_per_second + (Math.random() - 0.5) * 8),
      response_time: Math.max(50, baseMetrics.response_time + (Math.random() - 0.5) * 100),
      error_rate: Math.max(0, Math.min(5, baseMetrics.error_rate + (Math.random() - 0.5) * 0.5)),
      database_connections: Math.max(0, Math.min(100, baseMetrics.database_connections + Math.floor((Math.random() - 0.5) * 4))),
      bot_messages: Math.max(0, baseMetrics.bot_messages + Math.floor((Math.random() - 0.5) * 30))
    };
  };

  // Проверка алертов
  const checkAlerts = (metric: LiveMetrics) => {
    const newAlerts: Array<{ id: number; type: string; message: string; timestamp: number }> = [];

    if (metric.cpu_usage > 80) {
      newAlerts.push({
        id: Date.now() + 1,
        type: 'warning',
        message: `Высокая нагрузка CPU: ${metric.cpu_usage.toFixed(1)}%`,
        timestamp: metric.timestamp
      });
    }

    if (metric.memory_usage > 85) {
      newAlerts.push({
        id: Date.now() + 2,
        type: 'error',
        message: `Критическое использование памяти: ${metric.memory_usage.toFixed(1)}%`,
        timestamp: metric.timestamp
      });
    }

    if (metric.response_time > 1000) {
      newAlerts.push({
        id: Date.now() + 3,
        type: 'warning',
        message: `Медленный отклик: ${metric.response_time.toFixed(0)}ms`,
        timestamp: metric.timestamp
      });
    }

    if (metric.error_rate > 2) {
      newAlerts.push({
        id: Date.now() + 4,
        type: 'error',
        message: `Высокий уровень ошибок: ${metric.error_rate.toFixed(2)}%`,
        timestamp: metric.timestamp
      });
    }

    if (newAlerts.length > 0) {
      setAlerts(prev => [...newAlerts, ...prev].slice(0, 10)); // Сохраняем только последние 10 алертов
    }
  };

  // Обновление метрик
  useEffect(() => {
    const updateMetrics = () => {
      const newMetric = generateMetrics();
      setCurrentMetrics(newMetric);
      setMetrics(prev => [...prev, newMetric].slice(-maxDataPoints));
      checkAlerts(newMetric);
    };

    if (isLive) {
      // Первоначальная загрузка
      updateMetrics();
      
      // Обновление каждые 5 секунд
      intervalRef.current = setInterval(updateMetrics, 5000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isLive]);

  const getStatusColor = (value: number, thresholds: { warning: number; critical: number }) => {
    if (value >= thresholds.critical) return 'text-red-400';
    if (value >= thresholds.warning) return 'text-yellow-400';
    return 'text-green-400';
  };

  const getStatusBg = (value: number, thresholds: { warning: number; critical: number }) => {
    if (value >= thresholds.critical) return 'bg-red-900';
    if (value >= thresholds.warning) return 'bg-yellow-900';
    return 'bg-green-900';
  };

  const MiniChart = ({ data, color, label }: { data: number[]; color: string; label: string }) => (
    <div className="h-16 flex items-end space-x-1">
      {data.slice(-20).map((value, index) => {
        const height = Math.max(4, (value / Math.max(...data)) * 56);
        return (
          <div
            key={index}
            className={`w-2 ${color} rounded-t transition-all duration-300`}
            style={{ height: `${height}px` }}
            title={`${label}: ${value.toFixed(1)}`}
          />
        );
      })}
    </div>
  );

  const AlertIcon = ({ type }: { type: string }) => {
    if (type === 'error') return <ExclamationTriangleIcon className="w-5 h-5 text-red-400" />;
    if (type === 'warning') return <ExclamationTriangleIcon className="w-5 h-5 text-yellow-400" />;
    return <CheckCircleIcon className="w-5 h-5 text-blue-400" />;
  };

  return (
    <div className="space-y-6">
      {/* Заголовок и управление */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${isLive ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`}></div>
            <h1 className="text-3xl font-bold text-white">Live Monitor</h1>
            {isLive && (
              <span className="text-sm text-green-400 font-medium">LIVE</span>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-400">
            Обновлено: {currentMetrics ? new Date(currentMetrics.timestamp).toLocaleTimeString('ru-RU') : '-'}
          </div>
          <button
            onClick={() => setIsLive(!isLive)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              isLive 
                ? 'bg-red-600 hover:bg-red-700 text-white' 
                : 'bg-green-600 hover:bg-green-700 text-white'
            }`}
          >
            {isLive ? (
              <>
                <PauseIcon className="w-5 h-5" />
                <span>Остановить</span>
              </>
            ) : (
              <>
                <PlayIcon className="w-5 h-5" />
                <span>Запустить</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Алерты */}
      {alerts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-800 rounded-xl p-4 border border-gray-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Активные алерты</h3>
            <span className="text-sm text-gray-400">{alerts.length} уведомлений</span>
          </div>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`flex items-center space-x-3 p-3 rounded-lg ${
                  alert.type === 'error' ? 'bg-red-900/20 border border-red-700' :
                  alert.type === 'warning' ? 'bg-yellow-900/20 border border-yellow-700' :
                  'bg-blue-900/20 border border-blue-700'
                }`}
              >
                <AlertIcon type={alert.type} />
                <div className="flex-1">
                  <p className="text-sm text-white">{alert.message}</p>
                  <p className="text-xs text-gray-400">
                    {new Date(alert.timestamp).toLocaleTimeString('ru-RU')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Основные метрики */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* CPU */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`rounded-xl p-6 border border-gray-700 ${
            currentMetrics ? getStatusBg(currentMetrics.cpu_usage, { warning: 70, critical: 85 }) : 'bg-gray-800'
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <CpuChipIcon className="w-6 h-6 text-purple-400" />
              <span className="text-white font-medium">CPU</span>
            </div>
            <span className={`text-2xl font-bold ${
              currentMetrics ? getStatusColor(currentMetrics.cpu_usage, { warning: 70, critical: 85 }) : 'text-white'
            }`}>
              {currentMetrics ? currentMetrics.cpu_usage.toFixed(1) : '-'}%
            </span>
          </div>
          <MiniChart 
            data={metrics.map(m => m.cpu_usage)} 
            color="bg-purple-500" 
            label="CPU" 
          />
        </motion.div>

        {/* Memory */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className={`rounded-xl p-6 border border-gray-700 ${
            currentMetrics ? getStatusBg(currentMetrics.memory_usage, { warning: 75, critical: 90 }) : 'bg-gray-800'
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <ServerIcon className="w-6 h-6 text-blue-400" />
              <span className="text-white font-medium">Memory</span>
            </div>
            <span className={`text-2xl font-bold ${
              currentMetrics ? getStatusColor(currentMetrics.memory_usage, { warning: 75, critical: 90 }) : 'text-white'
            }`}>
              {currentMetrics ? currentMetrics.memory_usage.toFixed(1) : '-'}%
            </span>
          </div>
          <MiniChart 
            data={metrics.map(m => m.memory_usage)} 
            color="bg-blue-500" 
            label="Memory" 
          />
        </motion.div>

        {/* Active Users */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-800 rounded-xl p-6 border border-gray-700"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <UsersIcon className="w-6 h-6 text-green-400" />
              <span className="text-white font-medium">Активные</span>
            </div>
            <span className="text-2xl font-bold text-green-400">
              {currentMetrics ? currentMetrics.active_users : '-'}
            </span>
          </div>
          <MiniChart 
            data={metrics.map(m => m.active_users)} 
            color="bg-green-500" 
            label="Users" 
          />
        </motion.div>

        {/* Response Time */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className={`rounded-xl p-6 border border-gray-700 ${
            currentMetrics ? getStatusBg(currentMetrics.response_time, { warning: 500, critical: 1000 }) : 'bg-gray-800'
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <BoltIcon className="w-6 h-6 text-yellow-400" />
              <span className="text-white font-medium">Response</span>
            </div>
            <span className={`text-2xl font-bold ${
              currentMetrics ? getStatusColor(currentMetrics.response_time, { warning: 500, critical: 1000 }) : 'text-white'
            }`}>
              {currentMetrics ? currentMetrics.response_time.toFixed(0) : '-'}ms
            </span>
          </div>
          <MiniChart 
            data={metrics.map(m => m.response_time)} 
            color="bg-yellow-500" 
            label="Response Time" 
          />
        </motion.div>
      </div>

      {/* Дополнительные метрики */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Производительность */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gray-800 rounded-xl p-6 border border-gray-700"
        >
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center space-x-2">
            <ChartBarIcon className="w-5 h-5" />
            <span>Производительность</span>
          </h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-cyan-400 mb-1">
                {currentMetrics ? currentMetrics.requests_per_second.toFixed(1) : '-'}
              </div>
              <div className="text-sm text-gray-400">Запросов/сек</div>
              <div className="mt-2">
                <MiniChart 
                  data={metrics.map(m => m.requests_per_second)} 
                  color="bg-cyan-500" 
                  label="RPS" 
                />
              </div>
            </div>
            
            <div className="text-center">
              <div className={`text-2xl font-bold mb-1 ${
                currentMetrics ? getStatusColor(currentMetrics.error_rate, { warning: 1, critical: 3 }) : 'text-white'
              }`}>
                {currentMetrics ? currentMetrics.error_rate.toFixed(2) : '-'}%
              </div>
              <div className="text-sm text-gray-400">Ошибки</div>
              <div className="mt-2">
                <MiniChart 
                  data={metrics.map(m => m.error_rate)} 
                  color="bg-red-500" 
                  label="Error Rate" 
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Системные ресурсы */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gray-800 rounded-xl p-6 border border-gray-700"
        >
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center space-x-2">
            <ServerIcon className="w-5 h-5" />
            <span>Ресурсы системы</span>
          </h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-400 mb-1">
                {currentMetrics ? currentMetrics.database_connections : '-'}
              </div>
              <div className="text-sm text-gray-400">DB соединения</div>
              <div className="mt-2">
                <MiniChart 
                  data={metrics.map(m => m.database_connections)} 
                  color="bg-orange-500" 
                  label="DB Connections" 
                />
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-pink-400 mb-1">
                {currentMetrics ? currentMetrics.bot_messages : '-'}
              </div>
              <div className="text-sm text-gray-400">Сообщения ботов</div>
              <div className="mt-2">
                <MiniChart 
                  data={metrics.map(m => m.bot_messages)} 
                  color="bg-pink-500" 
                  label="Bot Messages" 
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Детальные графики */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 rounded-xl p-6 border border-gray-700"
      >
        <h3 className="text-lg font-semibold text-white mb-6 flex items-center space-x-2">
          <SignalIcon className="w-5 h-5" />
          <span>Детальные метрики (последние 5 минут)</span>
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* График CPU и Memory */}
          <div>
            <h4 className="text-white font-medium mb-4">Системные ресурсы</h4>
            <div className="h-48 bg-gray-700 rounded-lg p-4">
              <div className="h-full flex items-end justify-between space-x-1">
                {metrics.slice(-20).map((metric, index) => (
                  <div key={index} className="flex flex-col items-center space-y-1 flex-1">
                    <div className="flex flex-col items-center space-y-1 w-full">
                      <div 
                        className="bg-purple-500 rounded-t w-full"
                        style={{ height: `${(metric.cpu_usage / 100) * 80}px` }}
                        title={`CPU: ${metric.cpu_usage.toFixed(1)}%`}
                      />
                      <div 
                        className="bg-blue-500 rounded-b w-full"
                        style={{ height: `${(metric.memory_usage / 100) * 80}px` }}
                        title={`Memory: ${metric.memory_usage.toFixed(1)}%`}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center mt-2 text-xs text-gray-400">
                <span>CPU</span>
                <span>Memory</span>
              </div>
            </div>
          </div>

          {/* График трафика */}
          <div>
            <h4 className="text-white font-medium mb-4">Сетевая активность</h4>
            <div className="h-48 bg-gray-700 rounded-lg p-4">
              <div className="h-full flex items-end justify-between space-x-1">
                {metrics.slice(-20).map((metric, index) => {
                  const maxRequests = Math.max(...metrics.map(m => m.requests_per_second));
                  return (
                    <div key={index} className="flex flex-col justify-end h-full w-full">
                      <div 
                        className="bg-green-500 rounded-t w-full"
                        style={{ height: `${maxRequests > 0 ? (metric.requests_per_second / maxRequests) * 160 : 0}px` }}
                        title={`RPS: ${metric.requests_per_second.toFixed(1)}`}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="text-xs text-gray-400 mt-2 text-center">
                Запросы в секунду
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Статус сервисов */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 rounded-xl p-6 border border-gray-700"
      >
        <h3 className="text-lg font-semibold text-white mb-6 flex items-center space-x-2">
          <CloudIcon className="w-5 h-5" />
          <span>Статус сервисов</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: 'Web Server', status: 'online', uptime: '99.9%', response: '245ms' },
            { name: 'API Server', status: 'online', uptime: '99.8%', response: '156ms' },
            { name: 'Database', status: 'online', uptime: '99.9%', response: '45ms' },
            { name: 'Bot Manager', status: 'online', uptime: '98.7%', response: '789ms' },
            { name: 'Auth Service', status: 'online', uptime: '99.5%', response: '123ms' },
            { name: 'File Storage', status: 'warning', uptime: '95.2%', response: '1.2s' }
          ].map((service, index) => (
            <div key={service.name} className="bg-gray-700 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-white font-medium">{service.name}</h4>
                <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${
                  service.status === 'online' ? 'bg-green-900 text-green-200' :
                  service.status === 'warning' ? 'bg-yellow-900 text-yellow-200' :
                  'bg-red-900 text-red-200'
                }`}>
                  <div className={`w-2 h-2 rounded-full ${
                    service.status === 'online' ? 'bg-green-400' :
                    service.status === 'warning' ? 'bg-yellow-400' :
                    'bg-red-400'
                  }`}></div>
                  <span className="capitalize">{service.status}</span>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Uptime:</span>
                  <span className="text-white">{service.uptime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Response:</span>
                  <span className="text-white">{service.response}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
} 