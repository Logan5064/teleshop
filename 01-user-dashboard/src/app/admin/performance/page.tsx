'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  BoltIcon,
  ServerIcon,
  GlobeAltIcon,
  ChartBarIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  CpuChipIcon,
  CircleStackIcon,
  CloudIcon,
  SignalIcon,
  FireIcon
} from '@heroicons/react/24/outline';

interface APIEndpoint {
  path: string;
  method: string;
  avg_response_time: number;
  requests_count: number;
  error_rate: number;
  p95_response_time: number;
  status: 'healthy' | 'warning' | 'critical';
}

interface DatabaseQuery {
  query: string;
  execution_time: number;
  calls_count: number;
  avg_time: number;
  table: string;
  type: 'SELECT' | 'INSERT' | 'UPDATE' | 'DELETE';
}

interface CDNStats {
  region: string;
  requests: number;
  cache_hit_rate: number;
  avg_response_time: number;
  bandwidth: number;
}

interface PerformanceMetric {
  timestamp: number;
  cpu_usage: number;
  memory_usage: number;
  response_time: number;
  requests_per_second: number;
  error_rate: number;
}

export default function PerformancePage() {
  const [apiEndpoints, setApiEndpoints] = useState<APIEndpoint[]>([]);
  const [dbQueries, setDbQueries] = useState<DatabaseQuery[]>([]);
  const [cdnStats, setCdnStats] = useState<CDNStats[]>([]);
  const [metrics, setMetrics] = useState<PerformanceMetric[]>([]);
  const [currentMetrics, setCurrentMetrics] = useState<PerformanceMetric | null>(null);
  const [isLive, setIsLive] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Генерация API endpoints
    const generateAPIEndpoints = (): APIEndpoint[] => {
      const endpoints = [
        { path: '/api/auth/login', method: 'POST' },
        { path: '/api/bots/create', method: 'POST' },
        { path: '/api/users/profile', method: 'GET' },
        { path: '/api/shops/list', method: 'GET' },
        { path: '/api/orders/history', method: 'GET' },
        { path: '/api/analytics/revenue', method: 'GET' },
        { path: '/api/products/search', method: 'GET' },
        { path: '/api/payments/process', method: 'POST' }
      ];

      return endpoints.map(endpoint => ({
        ...endpoint,
        avg_response_time: Math.floor(Math.random() * 500) + 50,
        requests_count: Math.floor(Math.random() * 10000) + 1000,
        error_rate: Math.random() * 5,
        p95_response_time: Math.floor(Math.random() * 1000) + 200,
        status: Math.random() > 0.8 ? 'warning' : Math.random() > 0.95 ? 'critical' : 'healthy'
      }));
    };

    // Генерация медленных запросов БД
    const generateDBQueries = (): DatabaseQuery[] => {
      const queries = [
        'SELECT * FROM users WHERE subscription_plan = ? ORDER BY created_at DESC',
        'UPDATE bots SET status = ? WHERE user_id = ?',
        'SELECT COUNT(*) FROM orders WHERE created_at >= ?',
        'INSERT INTO analytics_events (user_id, event_type, data) VALUES (?, ?, ?)',
        'SELECT * FROM products WHERE shop_id = ? AND category_id = ?'
      ];

      return queries.map((query, index) => ({
        query,
        execution_time: Math.floor(Math.random() * 2000) + 100,
        calls_count: Math.floor(Math.random() * 5000) + 500,
        avg_time: Math.floor(Math.random() * 500) + 50,
        table: ['users', 'bots', 'orders', 'analytics_events', 'products'][index],
        type: query.startsWith('SELECT') ? 'SELECT' as const : 
              query.startsWith('INSERT') ? 'INSERT' as const :
              query.startsWith('UPDATE') ? 'UPDATE' as const : 'DELETE' as const
      }));
    };

    // Генерация CDN статистики
    const generateCDNStats = (): CDNStats[] => {
      const regions = ['US-East', 'EU-West', 'Asia-Pacific', 'Russia-Central'];
      return regions.map(region => ({
        region,
        requests: Math.floor(Math.random() * 1000000) + 100000,
        cache_hit_rate: Math.floor(Math.random() * 30) + 70,
        avg_response_time: Math.floor(Math.random() * 100) + 20,
        bandwidth: Math.floor(Math.random() * 1000) + 100
      }));
    };

    // Генерация метрик производительности
    const generateMetric = (): PerformanceMetric => {
      const now = Date.now();
      const baseMetrics = metrics.length > 0 ? metrics[metrics.length - 1] : {
        cpu_usage: 45,
        memory_usage: 67,
        response_time: 245,
        requests_per_second: 150,
        error_rate: 0.8
      };

      return {
        timestamp: now,
        cpu_usage: Math.max(0, Math.min(100, baseMetrics.cpu_usage + (Math.random() - 0.5) * 10)),
        memory_usage: Math.max(0, Math.min(100, baseMetrics.memory_usage + (Math.random() - 0.5) * 8)),
        response_time: Math.max(50, baseMetrics.response_time + (Math.random() - 0.5) * 100),
        requests_per_second: Math.max(0, baseMetrics.requests_per_second + (Math.random() - 0.5) * 50),
        error_rate: Math.max(0, Math.min(10, baseMetrics.error_rate + (Math.random() - 0.5) * 0.5))
      };
    };

    setApiEndpoints(generateAPIEndpoints());
    setDbQueries(generateDBQueries());
    setCdnStats(generateCDNStats());

    // Live updates
    if (isLive) {
      const updateMetrics = () => {
        const newMetric = generateMetric();
        setCurrentMetrics(newMetric);
        setMetrics(prev => [...prev, newMetric].slice(-60)); // Последние 60 точек
      };

      updateMetrics();
      intervalRef.current = setInterval(updateMetrics, 3000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isLive]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'text-green-400';
      case 'warning':
        return 'text-yellow-400';
      case 'critical':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return <CheckCircleIcon className="w-5 h-5 text-green-400" />;
      case 'warning':
        return <ExclamationTriangleIcon className="w-5 h-5 text-yellow-400" />;
      case 'critical':
        return <ExclamationTriangleIcon className="w-5 h-5 text-red-400" />;
      default:
        return <ClockIcon className="w-5 h-5 text-gray-400" />;
    }
  };

  const MetricCard = ({ title, value, unit, icon: Icon, color, trend }: any) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-800 p-6 rounded-xl border border-gray-700"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-400">{title}</h3>
        <Icon className={`w-5 h-5 ${color}`} />
      </div>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-2xl font-bold text-white">{value}{unit}</p>
          {trend && (
            <p className={`text-sm mt-1 ${trend > 0 ? 'text-red-400' : 'text-green-400'}`}>
              {trend > 0 ? '+' : ''}{trend}% за час
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );

  const MiniChart = ({ data, color }: { data: number[]; color: string }) => (
    <div className="h-16 flex items-end space-x-1">
      {data.slice(-20).map((value, index) => {
        const height = Math.max(4, (value / Math.max(...data)) * 56);
        return (
          <div
            key={index}
            className={`w-2 ${color} rounded-t transition-all duration-300`}
            style={{ height: `${height}px` }}
          />
        );
      })}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Performance Monitor</h1>
          <p className="text-gray-400 mt-1">Мониторинг производительности системы</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsLive(!isLive)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              isLive ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-600 hover:bg-gray-700'
            }`}
          >
            <SignalIcon className="w-5 h-5" />
            <span>{isLive ? 'Live' : 'Paused'}</span>
          </button>
        </div>
      </div>

      {/* Основные метрики */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <MetricCard
          title="CPU Usage"
          value={currentMetrics?.cpu_usage.toFixed(1) || '0'}
          unit="%"
          icon={CpuChipIcon}
          color="text-blue-400"
          trend={Math.floor(Math.random() * 10) - 5}
        />
        <MetricCard
          title="Memory"
          value={currentMetrics?.memory_usage.toFixed(1) || '0'}
          unit="%"
          icon={CircleStackIcon}
          color="text-purple-400"
          trend={Math.floor(Math.random() * 10) - 5}
        />
        <MetricCard
          title="Response Time"
          value={currentMetrics?.response_time.toFixed(0) || '0'}
          unit="ms"
          icon={ClockIcon}
          color="text-yellow-400"
          trend={Math.floor(Math.random() * 10) - 5}
        />
        <MetricCard
          title="Requests/sec"
          value={currentMetrics?.requests_per_second.toFixed(0) || '0'}
          unit=""
          icon={BoltIcon}
          color="text-green-400"
          trend={Math.floor(Math.random() * 10) - 5}
        />
        <MetricCard
          title="Error Rate"
          value={currentMetrics?.error_rate.toFixed(2) || '0'}
          unit="%"
          icon={ExclamationTriangleIcon}
          color="text-red-400"
          trend={Math.floor(Math.random() * 10) - 5}
        />
      </div>

      {/* Real-time graphs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 p-6 rounded-xl border border-gray-700"
      >
        <h3 className="text-xl font-semibold text-white mb-6">Real-time Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-gray-400 mb-2">CPU Usage</p>
            <MiniChart data={metrics.map(m => m.cpu_usage)} color="bg-blue-500" />
          </div>
          <div>
            <p className="text-sm text-gray-400 mb-2">Memory</p>
            <MiniChart data={metrics.map(m => m.memory_usage)} color="bg-purple-500" />
          </div>
          <div>
            <p className="text-sm text-gray-400 mb-2">Response Time</p>
            <MiniChart data={metrics.map(m => m.response_time)} color="bg-yellow-500" />
          </div>
          <div>
            <p className="text-sm text-gray-400 mb-2">Requests/sec</p>
            <MiniChart data={metrics.map(m => m.requests_per_second)} color="bg-green-500" />
          </div>
        </div>
      </motion.div>

      {/* API Performance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 p-6 rounded-xl border border-gray-700"
      >
        <h3 className="text-xl font-semibold text-white mb-6">API Endpoints Performance</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left text-gray-300 pb-3">Endpoint</th>
                <th className="text-left text-gray-300 pb-3">Method</th>
                <th className="text-left text-gray-300 pb-3">Avg Response</th>
                <th className="text-left text-gray-300 pb-3">P95</th>
                <th className="text-left text-gray-300 pb-3">Requests</th>
                <th className="text-left text-gray-300 pb-3">Error Rate</th>
                <th className="text-left text-gray-300 pb-3">Status</th>
              </tr>
            </thead>
            <tbody className="space-y-2">
              {apiEndpoints.map((endpoint, index) => (
                <tr key={index} className="border-b border-gray-700/50">
                  <td className="py-3 text-white font-mono text-sm">{endpoint.path}</td>
                  <td className="py-3">
                    <span className={`px-2 py-1 rounded text-xs ${
                      endpoint.method === 'GET' ? 'bg-blue-900 text-blue-200' :
                      endpoint.method === 'POST' ? 'bg-green-900 text-green-200' :
                      'bg-yellow-900 text-yellow-200'
                    }`}>
                      {endpoint.method}
                    </span>
                  </td>
                  <td className="py-3 text-white">{endpoint.avg_response_time}ms</td>
                  <td className="py-3 text-white">{endpoint.p95_response_time}ms</td>
                  <td className="py-3 text-white">{endpoint.requests_count.toLocaleString()}</td>
                  <td className="py-3 text-white">{endpoint.error_rate.toFixed(2)}%</td>
                  <td className="py-3">{getStatusIcon(endpoint.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Database Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-800 p-6 rounded-xl border border-gray-700"
        >
          <h3 className="text-xl font-semibold text-white mb-6">Slow Database Queries</h3>
          <div className="space-y-4">
            {dbQueries.map((query, index) => (
              <div key={index} className="p-4 bg-gray-700 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <code className="text-sm text-blue-300 flex-1 mr-4">{query.query}</code>
                  <span className={`px-2 py-1 rounded text-xs ${
                    query.execution_time > 1000 ? 'bg-red-900 text-red-200' :
                    query.execution_time > 500 ? 'bg-yellow-900 text-yellow-200' :
                    'bg-green-900 text-green-200'
                  }`}>
                    {query.execution_time}ms
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-400">
                  <span>Table: {query.table}</span>
                  <span>{query.calls_count} calls</span>
                  <span>Avg: {query.avg_time}ms</span>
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
          <h3 className="text-xl font-semibold text-white mb-6">CDN Performance</h3>
          <div className="space-y-4">
            {cdnStats.map((cdn, index) => (
              <div key={index} className="p-4 bg-gray-700 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-white font-medium">{cdn.region}</h4>
                  <CloudIcon className="w-5 h-5 text-blue-400" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-400">Requests</p>
                    <p className="text-white font-medium">{cdn.requests.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Cache Hit Rate</p>
                    <p className="text-white font-medium">{cdn.cache_hit_rate}%</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Response Time</p>
                    <p className="text-white font-medium">{cdn.avg_response_time}ms</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Bandwidth</p>
                    <p className="text-white font-medium">{cdn.bandwidth} GB</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
} 