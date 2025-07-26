'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  WrenchScrewdriverIcon,
  ServerIcon,
  CircleStackIcon,
  CloudArrowUpIcon,
  CloudArrowDownIcon,
  CpuChipIcon,
  ShieldCheckIcon,
  ArrowPathIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  BoltIcon,
  DocumentIcon,
  PlayIcon,
  PauseIcon,
  StopIcon
} from '@heroicons/react/24/outline';

interface SystemService {
  name: string;
  status: 'running' | 'stopped' | 'error' | 'maintenance';
  uptime: number;
  cpu_usage: number;
  memory_usage: number;
  last_restart: string;
  version: string;
  health_score: number;
}

interface BackupJob {
  id: string;
  name: string;
  type: 'database' | 'files' | 'full_system';
  status: 'completed' | 'running' | 'failed' | 'scheduled';
  size: number;
  duration: number;
  created_at: string;
  retention_days: number;
}

interface FeatureFlag {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  rollout_percentage: number;
  target_users: string[];
  environments: string[];
  created_at: string;
  last_modified: string;
}

interface DatabaseOptimization {
  table_name: string;
  size: number;
  rows_count: number;
  optimization_type: 'index' | 'vacuum' | 'analyze' | 'reindex';
  status: 'pending' | 'running' | 'completed' | 'failed';
  performance_gain: number;
  last_optimized: string;
}

export default function SystemPage() {
  const [services, setServices] = useState<SystemService[]>([]);
  const [backups, setBackups] = useState<BackupJob[]>([]);
  const [featureFlags, setFeatureFlags] = useState<FeatureFlag[]>([]);
  const [dbOptimizations, setDbOptimizations] = useState<DatabaseOptimization[]>([]);
  const [activeTab, setActiveTab] = useState<'services' | 'backups' | 'features' | 'database'>('services');

  useEffect(() => {
    // Генерация сервисов
    const generateServices = (): SystemService[] => {
      const serviceNames = [
        'API Server',
        'Database',
        'Redis Cache',
        'Queue Worker',
        'File Storage',
        'Auth Service',
        'Bot Manager',
        'Analytics Engine'
      ];

      return serviceNames.map(name => ({
        name,
        status: Math.random() > 0.9 ? 'error' : Math.random() > 0.95 ? 'maintenance' : 'running',
        uptime: Math.floor(Math.random() * 30 * 24 * 60 * 60), // seconds
        cpu_usage: Math.floor(Math.random() * 80) + 10,
        memory_usage: Math.floor(Math.random() * 70) + 20,
        last_restart: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
        version: `v${Math.floor(Math.random() * 3) + 1}.${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 10)}`,
        health_score: Math.floor(Math.random() * 30) + 70
      }));
    };

    // Генерация бэкапов
    const generateBackups = (): BackupJob[] => {
      const backupTypes = ['database', 'files', 'full_system'] as const;
      const statuses = ['completed', 'running', 'failed', 'scheduled'] as const;

      return Array.from({ length: 10 }, (_, index) => ({
        id: `backup_${index + 1}`,
        name: `Backup ${new Date().toISOString().split('T')[0]}_${index + 1}`,
        type: backupTypes[Math.floor(Math.random() * backupTypes.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        size: Math.floor(Math.random() * 10000) + 1000, // MB
        duration: Math.floor(Math.random() * 3600) + 300, // seconds
        created_at: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        retention_days: [7, 30, 90, 365][Math.floor(Math.random() * 4)]
      }));
    };

    // Генерация feature flags
    const generateFeatureFlags = (): FeatureFlag[] => {
      const features = [
        { name: 'new-ui-design', description: 'Новый дизайн интерфейса' },
        { name: 'advanced-analytics', description: 'Расширенная аналитика' },
        { name: 'ai-recommendations', description: 'AI рекомендации' },
        { name: 'multi-language', description: 'Мультиязычность' },
        { name: 'dark-theme', description: 'Темная тема' },
        { name: 'crypto-payments', description: 'Криптоплатежи' }
      ];

      return features.map((feature, index) => ({
        id: `flag_${index + 1}`,
        name: feature.name,
        description: feature.description,
        enabled: Math.random() > 0.4,
        rollout_percentage: Math.floor(Math.random() * 100),
        target_users: ['all', 'premium', 'beta'][Math.floor(Math.random() * 3)] === 'all' ? [] : [`group_${Math.floor(Math.random() * 3) + 1}`],
        environments: ['production', 'staging'],
        created_at: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString(),
        last_modified: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString()
      }));
    };

    // Генерация оптимизаций БД
    const generateDbOptimizations = (): DatabaseOptimization[] => {
      const tables = ['users', 'bots', 'orders', 'products', 'analytics_events', 'bot_subscribers'];
      const optimizationTypes = ['index', 'vacuum', 'analyze', 'reindex'] as const;
      const statuses = ['pending', 'running', 'completed', 'failed'] as const;

      return tables.map(table => ({
        table_name: table,
        size: Math.floor(Math.random() * 5000) + 500, // MB
        rows_count: Math.floor(Math.random() * 1000000) + 10000,
        optimization_type: optimizationTypes[Math.floor(Math.random() * optimizationTypes.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        performance_gain: Math.floor(Math.random() * 40) + 5, // %
        last_optimized: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
      }));
    };

    setServices(generateServices());
    setBackups(generateBackups());
    setFeatureFlags(generateFeatureFlags());
    setDbOptimizations(generateDbOptimizations());
  }, []);

  const getServiceStatusColor = (status: string) => {
    switch (status) {
      case 'running':
        return 'bg-green-900 text-green-200 border-green-700';
      case 'stopped':
        return 'bg-red-900 text-red-200 border-red-700';
      case 'error':
        return 'bg-red-900 text-red-200 border-red-700';
      case 'maintenance':
        return 'bg-yellow-900 text-yellow-200 border-yellow-700';
      default:
        return 'bg-gray-900 text-gray-200 border-gray-700';
    }
  };

  const getBackupStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-900 text-green-200 border-green-700';
      case 'running':
        return 'bg-blue-900 text-blue-200 border-blue-700';
      case 'failed':
        return 'bg-red-900 text-red-200 border-red-700';
      case 'scheduled':
        return 'bg-yellow-900 text-yellow-200 border-yellow-700';
      default:
        return 'bg-gray-900 text-gray-200 border-gray-700';
    }
  };

  const formatUptime = (seconds: number) => {
    const days = Math.floor(seconds / (24 * 60 * 60));
    const hours = Math.floor((seconds % (24 * 60 * 60)) / (60 * 60));
    const minutes = Math.floor((seconds % (60 * 60)) / 60);
    
    if (days > 0) return `${days}д ${hours}ч ${minutes}м`;
    if (hours > 0) return `${hours}ч ${minutes}м`;
    return `${minutes}м`;
  };

  const formatSize = (sizeInMB: number) => {
    if (sizeInMB > 1024) {
      return `${(sizeInMB / 1024).toFixed(1)} GB`;
    }
    return `${sizeInMB} MB`;
  };

  const StatCard = ({ title, value, icon: Icon, color, subtitle }: any) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-800 p-6 rounded-xl border border-gray-700"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-400 mb-1">{title}</p>
          <p className="text-2xl font-bold text-white">{value}</p>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">System Management</h1>
          <p className="text-gray-400 mt-1">Продвинутое управление системой и сервисами</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-white transition-colors">
            Создать бэкап
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-white transition-colors">
            Оптимизировать БД
          </button>
        </div>
      </div>

      {/* Общая статистика системы */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Активные сервисы"
          value={services.filter(s => s.status === 'running').length}
          icon={ServerIcon}
          color="bg-green-600"
          subtitle={`из ${services.length} сервисов`}
        />
        <StatCard
          title="Среднее время работы"
          value={formatUptime(services.reduce((sum, s) => sum + s.uptime, 0) / services.length)}
          icon={ClockIcon}
          color="bg-blue-600"
          subtitle="система стабильна"
        />
        <StatCard
          title="Последний бэкап"
          value={backups.filter(b => b.status === 'completed').length}
          icon={CloudArrowUpIcon}
          color="bg-purple-600"
          subtitle="успешных бэкапов"
        />
        <StatCard
          title="Feature Flags"
          value={featureFlags.filter(f => f.enabled).length}
          icon={BoltIcon}
          color="bg-orange-600"
          subtitle="активных флагов"
        />
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-700">
        <nav className="flex space-x-8">
          {[
            { key: 'services', label: 'Сервисы', icon: ServerIcon },
            { key: 'backups', label: 'Бэкапы', icon: CloudArrowUpIcon },
            { key: 'features', label: 'Feature Flags', icon: BoltIcon },
            { key: 'database', label: 'База данных', icon: CircleStackIcon }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors flex items-center space-x-2 ${
                activeTab === tab.key
                  ? 'border-purple-500 text-purple-400'
                  : 'border-transparent text-gray-400 hover:text-gray-300'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Сервисы */}
      {activeTab === 'services' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800 p-6 rounded-xl border border-gray-700"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <ServerIcon className="w-6 h-6 text-blue-400" />
                  <div>
                    <h3 className="text-lg font-semibold text-white">{service.name}</h3>
                    <p className="text-sm text-gray-400">{service.version}</p>
                  </div>
                </div>
                
                <span className={`px-3 py-1 rounded text-sm border ${getServiceStatusColor(service.status)}`}>
                  {service.status}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-400">CPU Usage</p>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          service.cpu_usage > 80 ? 'bg-red-500' :
                          service.cpu_usage > 60 ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${service.cpu_usage}%` }}
                      />
                    </div>
                    <span className="text-sm text-white">{service.cpu_usage}%</span>
                  </div>
                </div>
                
                <div>
                  <p className="text-xs text-gray-400">Memory Usage</p>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          service.memory_usage > 80 ? 'bg-red-500' :
                          service.memory_usage > 60 ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${service.memory_usage}%` }}
                      />
                    </div>
                    <span className="text-sm text-white">{service.memory_usage}%</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-400">
                <span>Uptime: {formatUptime(service.uptime)}</span>
                <span>Health: {service.health_score}%</span>
              </div>
              
              <div className="flex space-x-2 mt-4">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded text-white text-sm transition-colors">
                  Логи
                </button>
                <button className="flex-1 bg-yellow-600 hover:bg-yellow-700 py-2 rounded text-white text-sm transition-colors">
                  Перезапуск
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Бэкапы */}
      {activeTab === 'backups' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-800 p-6 rounded-xl border border-gray-700"
        >
          <h3 className="text-xl font-semibold text-white mb-6">Управление бэкапами</h3>
          
          <div className="space-y-4">
            {backups.map((backup) => (
              <div key={backup.id} className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                <div className="flex items-center space-x-4">
                  <CloudArrowUpIcon className="w-6 h-6 text-blue-400" />
                  
                  <div>
                    <h4 className="text-white font-medium">{backup.name}</h4>
                    <p className="text-sm text-gray-400">
                      {backup.type} • {formatSize(backup.size)} • {Math.floor(backup.duration / 60)}м
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <span className={`px-3 py-1 rounded text-sm border ${getBackupStatusColor(backup.status)}`}>
                    {backup.status}
                  </span>
                  
                  <div className="text-right text-sm text-gray-400">
                    <p>{new Date(backup.created_at).toLocaleDateString('ru-RU')}</p>
                    <p>Хранить {backup.retention_days} дней</p>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button className="p-2 bg-green-600 hover:bg-green-700 rounded text-white transition-colors">
                      <CloudArrowDownIcon className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-red-600 hover:bg-red-700 rounded text-white transition-colors">
                      <ExclamationTriangleIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Feature Flags */}
      {activeTab === 'features' && (
        <div className="space-y-4">
          {featureFlags.map((flag) => (
            <motion.div
              key={flag.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800 p-6 rounded-xl border border-gray-700"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <BoltIcon className="w-6 h-6 text-purple-400" />
                  
                  <div>
                    <h3 className="text-lg font-semibold text-white">{flag.name}</h3>
                    <p className="text-sm text-gray-400">{flag.description}</p>
                  </div>
                </div>
                
                <button
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    flag.enabled ? 'bg-green-600' : 'bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      flag.enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-400 mb-2">Rollout Percentage</p>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${flag.rollout_percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-white">{flag.rollout_percentage}%</span>
                  </div>
                </div>
                
                <div>
                  <p className="text-sm text-gray-400">Environments</p>
                  <p className="text-white">{flag.environments.join(', ')}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-400">Last Modified</p>
                  <p className="text-white">{new Date(flag.last_modified).toLocaleDateString('ru-RU')}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* База данных */}
      {activeTab === 'database' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-800 p-6 rounded-xl border border-gray-700"
        >
          <h3 className="text-xl font-semibold text-white mb-6">Оптимизация базы данных</h3>
          
          <div className="space-y-4">
            {dbOptimizations.map((opt, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                <div className="flex items-center space-x-4">
                  <CircleStackIcon className="w-6 h-6 text-green-400" />
                  
                  <div>
                    <h4 className="text-white font-medium">{opt.table_name}</h4>
                    <p className="text-sm text-gray-400">
                      {formatSize(opt.size)} • {opt.rows_count.toLocaleString()} записей
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-400">Тип</p>
                    <p className="text-white">{opt.optimization_type}</p>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-sm text-gray-400">Прирост</p>
                    <p className="text-green-400">+{opt.performance_gain}%</p>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-sm text-gray-400">Статус</p>
                    <span className={`px-2 py-1 rounded text-xs ${
                      opt.status === 'completed' ? 'bg-green-900 text-green-200' :
                      opt.status === 'running' ? 'bg-blue-900 text-blue-200' :
                      opt.status === 'failed' ? 'bg-red-900 text-red-200' :
                      'bg-yellow-900 text-yellow-200'
                    }`}>
                      {opt.status}
                    </span>
                  </div>
                  
                  <button className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-white text-sm transition-colors">
                    Оптимизировать
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
} 