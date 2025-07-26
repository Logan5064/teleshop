'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  BeakerIcon,
  FlagIcon,
  ChartBarIcon,
  PlayIcon,
  PauseIcon,
  StopIcon,
  CogIcon,
  UserGroupIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

interface Experiment {
  id: string;
  name: string;
  description: string;
  status: 'draft' | 'running' | 'paused' | 'completed';
  type: 'ab_test' | 'multivariate' | 'feature_flag';
  traffic_split: number;
  participants: number;
  conversions: number;
  conversion_rate: number;
  statistical_significance: number;
  created_at: string;
  variants: {
    name: string;
    traffic: number;
    conversions: number;
    conversion_rate: number;
  }[];
}

interface FeatureFlag {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  rollout_percentage: number;
  target_audience: string;
  environments: string[];
  created_at: string;
  last_modified: string;
}

export default function ExperimentsPage() {
  const [experiments, setExperiments] = useState<Experiment[]>([]);
  const [featureFlags, setFeatureFlags] = useState<FeatureFlag[]>([]);
  const [activeTab, setActiveTab] = useState<'experiments' | 'flags'>('experiments');

  useEffect(() => {
    // Генерация данных экспериментов
    const generateExperiments = (): Experiment[] => {
      const experimentNames = [
        'Новый дизайн кнопки "Создать бота"',
        'Упрощенная регистрация',
        'Персонализированный онбординг',
        'Новый ценовой план',
        'Улучшенный конструктор'
      ];

      return experimentNames.map((name, index) => {
        const participants = Math.floor(Math.random() * 10000) + 1000;
        const conversions = Math.floor(participants * (Math.random() * 0.15 + 0.05));
        
        return {
          id: `exp_${index + 1}`,
          name,
          description: `Тестирование влияния на конверсию: ${name.toLowerCase()}`,
          status: ['running', 'completed', 'paused'][Math.floor(Math.random() * 3)] as any,
          type: ['ab_test', 'multivariate'][Math.floor(Math.random() * 2)] as any,
          traffic_split: 50,
          participants,
          conversions,
          conversion_rate: (conversions / participants) * 100,
          statistical_significance: Math.floor(Math.random() * 30) + 70,
          created_at: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
          variants: [
            {
              name: 'Control',
              traffic: 50,
              conversions: Math.floor(conversions * 0.45),
              conversion_rate: Math.floor(Math.random() * 5) + 8
            },
            {
              name: 'Variant A',
              traffic: 50,
              conversions: Math.floor(conversions * 0.55),
              conversion_rate: Math.floor(Math.random() * 5) + 10
            }
          ]
        };
      });
    };

    // Генерация feature flags
    const generateFeatureFlags = (): FeatureFlag[] => {
      const flagNames = [
        'новый-конструктор-ui',
        'криптоплатежи',
        'расширенная-аналитика',
        'ai-рекомендации',
        'мультиязычность',
        'темная-тема',
        'социальный-логин'
      ];

      return flagNames.map((name, index) => ({
        id: `flag_${index + 1}`,
        name,
        description: `Feature flag для ${name.replace('-', ' ')}`,
        enabled: Math.random() > 0.3,
        rollout_percentage: Math.floor(Math.random() * 100),
        target_audience: ['all', 'premium', 'beta_users'][Math.floor(Math.random() * 3)],
        environments: ['production', 'staging'],
        created_at: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString(),
        last_modified: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString()
      }));
    };

    setExperiments(generateExperiments());
    setFeatureFlags(generateFeatureFlags());
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running':
        return 'bg-green-900 text-green-200 border-green-700';
      case 'paused':
        return 'bg-yellow-900 text-yellow-200 border-yellow-700';
      case 'completed':
        return 'bg-blue-900 text-blue-200 border-blue-700';
      case 'draft':
        return 'bg-gray-900 text-gray-200 border-gray-700';
      default:
        return 'bg-gray-900 text-gray-200 border-gray-700';
    }
  };

  const getSignificanceColor = (significance: number) => {
    if (significance >= 95) return 'text-green-400';
    if (significance >= 90) return 'text-yellow-400';
    return 'text-red-400';
  };

  const toggleFeatureFlag = (flagId: string) => {
    setFeatureFlags(prev => 
      prev.map(flag => 
        flag.id === flagId ? { ...flag, enabled: !flag.enabled } : flag
      )
    );
  };

  const updateRollout = (flagId: string, percentage: number) => {
    setFeatureFlags(prev => 
      prev.map(flag => 
        flag.id === flagId ? { ...flag, rollout_percentage: percentage } : flag
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">A/B Testing & Feature Flags</h1>
          <p className="text-gray-400 mt-1">Экспериментируйте и улучшайте продукт</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg text-white transition-colors">
            + Новый эксперимент
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-white transition-colors">
            + Feature Flag
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-700">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('experiments')}
            className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === 'experiments'
                ? 'border-purple-500 text-purple-400'
                : 'border-transparent text-gray-400 hover:text-gray-300'
            }`}
          >
            <BeakerIcon className="w-5 h-5 inline mr-2" />
            Эксперименты ({experiments.length})
          </button>
          <button
            onClick={() => setActiveTab('flags')}
            className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === 'flags'
                ? 'border-purple-500 text-purple-400'
                : 'border-transparent text-gray-400 hover:text-gray-300'
            }`}
          >
            <FlagIcon className="w-5 h-5 inline mr-2" />
            Feature Flags ({featureFlags.length})
          </button>
        </nav>
      </div>

      {/* Эксперименты */}
      {activeTab === 'experiments' && (
        <div className="space-y-4">
          {experiments.map((experiment) => (
            <motion.div
              key={experiment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800 p-6 rounded-xl border border-gray-700"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-semibold text-white">{experiment.name}</h3>
                    <span className={`px-2 py-1 rounded text-xs border ${getStatusColor(experiment.status)}`}>
                      {experiment.status}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm">{experiment.description}</p>
                </div>
                
                <div className="flex items-center space-x-2">
                  {experiment.status === 'running' && (
                    <button className="p-2 bg-yellow-600 hover:bg-yellow-700 rounded-lg transition-colors">
                      <PauseIcon className="w-4 h-4 text-white" />
                    </button>
                  )}
                  {experiment.status === 'paused' && (
                    <button className="p-2 bg-green-600 hover:bg-green-700 rounded-lg transition-colors">
                      <PlayIcon className="w-4 h-4 text-white" />
                    </button>
                  )}
                  <button className="p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors">
                    <StopIcon className="w-4 h-4 text-white" />
                  </button>
                  <button className="p-2 bg-gray-600 hover:bg-gray-700 rounded-lg transition-colors">
                    <CogIcon className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-gray-700 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <UserGroupIcon className="w-5 h-5 text-blue-400" />
                    <span className="text-sm text-gray-300">Участники</span>
                  </div>
                  <p className="text-2xl font-bold text-white">{experiment.participants.toLocaleString()}</p>
                </div>
                
                <div className="bg-gray-700 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <ChartBarIcon className="w-5 h-5 text-green-400" />
                    <span className="text-sm text-gray-300">Конверсии</span>
                  </div>
                  <p className="text-2xl font-bold text-white">{experiment.conversions.toLocaleString()}</p>
                </div>
                
                <div className="bg-gray-700 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <ArrowTrendingUpIcon className="w-5 h-5 text-purple-400" />
                    <span className="text-sm text-gray-300">Конверсия</span>
                  </div>
                  <p className="text-2xl font-bold text-white">{experiment.conversion_rate.toFixed(2)}%</p>
                </div>
                
                <div className="bg-gray-700 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <CheckCircleIcon className="w-5 h-5 text-orange-400" />
                    <span className="text-sm text-gray-300">Значимость</span>
                  </div>
                  <p className={`text-2xl font-bold ${getSignificanceColor(experiment.statistical_significance)}`}>
                    {experiment.statistical_significance}%
                  </p>
                </div>
              </div>

              {/* Варианты */}
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-white">Варианты эксперимента</h4>
                {experiment.variants.map((variant, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className={`w-4 h-4 rounded-full ${index === 0 ? 'bg-blue-500' : 'bg-green-500'}`}></div>
                      <div>
                        <p className="text-white font-medium">{variant.name}</p>
                        <p className="text-sm text-gray-400">{variant.traffic}% трафика</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-white font-bold">{variant.conversion_rate.toFixed(2)}%</p>
                      <p className="text-sm text-gray-400">{variant.conversions} конверсий</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Feature Flags */}
      {activeTab === 'flags' && (
        <div className="space-y-4">
          {featureFlags.map((flag) => (
            <motion.div
              key={flag.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800 p-6 rounded-xl border border-gray-700"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-semibold text-white">{flag.name}</h3>
                    <div className={`w-3 h-3 rounded-full ${flag.enabled ? 'bg-green-400' : 'bg-gray-400'}`}></div>
                  </div>
                  <p className="text-gray-400 text-sm">{flag.description}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Аудитория: {flag.target_audience} • Среды: {flag.environments.join(', ')}
                  </p>
                </div>
                
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => toggleFeatureFlag(flag.id)}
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
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-700 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-300">Rollout</span>
                    <span className="text-sm font-medium text-white">{flag.rollout_percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-600 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${flag.rollout_percentage}%` }}
                    />
                  </div>
                </div>
                
                <div className="bg-gray-700 p-4 rounded-lg">
                  <span className="text-sm text-gray-300">Создан</span>
                  <p className="text-white font-medium">
                    {new Date(flag.created_at).toLocaleDateString('ru-RU')}
                  </p>
                </div>
                
                <div className="bg-gray-700 p-4 rounded-lg">
                  <span className="text-sm text-gray-300">Изменен</span>
                  <p className="text-white font-medium">
                    {new Date(flag.last_modified).toLocaleDateString('ru-RU')}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
} 