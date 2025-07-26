'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldExclamationIcon,
  ExclamationTriangleIcon,
  EyeIcon,
  GlobeAltIcon,
  UserIcon,
  ComputerDesktopIcon,
  LockClosedIcon,
  FireIcon,
  BoltIcon,
  ClockIcon,
  MapIcon,
  DevicePhoneMobileIcon
} from '@heroicons/react/24/outline';

interface SecurityThreat {
  id: string;
  type: 'fraud' | 'bot' | 'suspicious_ip' | 'rate_limit' | 'injection';
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  source_ip: string;
  user_id?: string;
  timestamp: string;
  status: 'active' | 'investigating' | 'resolved' | 'false_positive';
  details: any;
}

interface IPAnalytics {
  country: string;
  requests: number;
  blocked: number;
  vpn_detected: boolean;
  risk_score: number;
}

export default function SecurityPage() {
  const [threats, setThreats] = useState<SecurityThreat[]>([]);
  const [ipAnalytics, setIpAnalytics] = useState<IPAnalytics[]>([]);
  const [activeThreats, setActiveThreats] = useState(0);
  const [blockedIPs, setBlockedIPs] = useState(0);
  const [autoBlock, setAutoBlock] = useState(true);

  useEffect(() => {
    // Генерация данных угроз
    const generateThreat = (): SecurityThreat => {
      const types = ['fraud', 'bot', 'suspicious_ip', 'rate_limit', 'injection'] as const;
      const severities = ['low', 'medium', 'high', 'critical'] as const;
      const statuses = ['active', 'investigating', 'resolved'] as const;
      
      const descriptions = {
        fraud: 'Подозрительная активность платежей',
        bot: 'Обнаружена автоматизированная активность',
        suspicious_ip: 'IP из черного списка',
        rate_limit: 'Превышен лимит запросов',
        injection: 'Попытка SQL/XSS атаки'
      };

      const type = types[Math.floor(Math.random() * types.length)];
      
      return {
        id: `threat_${Date.now()}_${Math.random().toString(36).slice(2)}`,
        type,
        severity: severities[Math.floor(Math.random() * severities.length)],
        description: descriptions[type],
        source_ip: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
        user_id: Math.random() > 0.5 ? `user_${Math.floor(Math.random() * 1000)}` : undefined,
        timestamp: new Date().toISOString(),
        status: statuses[Math.floor(Math.random() * statuses.length)],
        details: {
          requests_count: Math.floor(Math.random() * 1000),
          pattern_match: Math.random() > 0.5,
          geo_location: ['RU', 'US', 'CN', 'DE'][Math.floor(Math.random() * 4)]
        }
      };
    };

    // Генерация IP аналитики
    const generateIPAnalytics = (): IPAnalytics[] => {
      const countries = ['Russia', 'USA', 'China', 'Germany', 'France', 'Brazil', 'India'];
      return countries.map(country => ({
        country,
        requests: Math.floor(Math.random() * 10000) + 1000,
        blocked: Math.floor(Math.random() * 500),
        vpn_detected: Math.random() > 0.7,
        risk_score: Math.floor(Math.random() * 100)
      }));
    };

    const initialThreats = Array.from({ length: 15 }, generateThreat);
    setThreats(initialThreats);
    setIpAnalytics(generateIPAnalytics());
    setActiveThreats(initialThreats.filter(t => t.status === 'active').length);
    setBlockedIPs(Math.floor(Math.random() * 1000) + 500);

    // Обновление в реальном времени
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const newThreat = generateThreat();
        setThreats(prev => [newThreat, ...prev.slice(0, 14)]);
        if (newThreat.status === 'active') {
          setActiveThreats(prev => prev + 1);
        }
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-900 text-red-200 border-red-700';
      case 'high':
        return 'bg-orange-900 text-orange-200 border-orange-700';
      case 'medium':
        return 'bg-yellow-900 text-yellow-200 border-yellow-700';
      case 'low':
        return 'bg-blue-900 text-blue-200 border-blue-700';
      default:
        return 'bg-gray-900 text-gray-200 border-gray-700';
    }
  };

  const getThreatIcon = (type: string) => {
    switch (type) {
      case 'fraud':
        return <ExclamationTriangleIcon className="w-5 h-5 text-red-400" />;
      case 'bot':
        return <ComputerDesktopIcon className="w-5 h-5 text-orange-400" />;
      case 'suspicious_ip':
        return <GlobeAltIcon className="w-5 h-5 text-yellow-400" />;
      case 'rate_limit':
        return <BoltIcon className="w-5 h-5 text-blue-400" />;
      case 'injection':
        return <FireIcon className="w-5 h-5 text-purple-400" />;
      default:
        return <ShieldExclamationIcon className="w-5 h-5 text-gray-400" />;
    }
  };

  const SecurityMetric = ({ title, value, icon: Icon, color, change }: any) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-800 p-6 rounded-xl border border-gray-700"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-400 mb-1">{title}</p>
          <p className="text-2xl font-bold text-white">{value}</p>
          {change && (
            <p className={`text-sm mt-1 ${change > 0 ? 'text-red-400' : 'text-green-400'}`}>
              {change > 0 ? '+' : ''}{change}% за 24ч
            </p>
          )}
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
          <h1 className="text-3xl font-bold text-white">Security Center</h1>
          <p className="text-gray-400 mt-1">Мониторинг безопасности и защита от угроз</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setAutoBlock(!autoBlock)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              autoBlock ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-600 hover:bg-gray-700'
            }`}
          >
            <LockClosedIcon className="w-5 h-5" />
            <span>Auto Block: {autoBlock ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {/* Метрики безопасности */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SecurityMetric
          title="Активные угрозы"
          value={activeThreats}
          icon={ShieldExclamationIcon}
          color="bg-red-600"
          change={5}
        />
        <SecurityMetric
          title="Заблокированные IP"
          value={blockedIPs.toLocaleString()}
          icon={GlobeAltIcon}
          color="bg-orange-600"
          change={-2}
        />
        <SecurityMetric
          title="Bot Detection"
          value="99.2%"
          icon={ComputerDesktopIcon}
          color="bg-blue-600"
          change={0.3}
        />
        <SecurityMetric
          title="Fraud Score"
          value="2.1%"
          icon={ExclamationTriangleIcon}
          color="bg-purple-600"
          change={-0.5}
        />
      </div>

      {/* Live Security Feed */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 p-6 rounded-xl border border-gray-700"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-white">Live Security Feed</h3>
          <div className="flex items-center space-x-2 text-green-400">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm">Real-time monitoring</span>
          </div>
        </div>

        <div className="space-y-3 max-h-96 overflow-y-auto">
          {threats.map((threat) => (
            <motion.div
              key={threat.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center justify-between p-4 bg-gray-700 rounded-lg border border-gray-600"
            >
              <div className="flex items-center space-x-4">
                {getThreatIcon(threat.type)}
                <div>
                  <p className="text-white font-medium">{threat.description}</p>
                  <p className="text-sm text-gray-400">
                    {threat.source_ip} • {threat.user_id || 'Anonymous'}
                  </p>
                </div>
              </div>
              
              <div className="text-right flex items-center space-x-3">
                <span className={`px-2 py-1 rounded text-xs border ${getSeverityColor(threat.severity)}`}>
                  {threat.severity}
                </span>
                <p className="text-xs text-gray-400">
                  {new Date(threat.timestamp).toLocaleTimeString('ru-RU')}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Geographic Risk Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-800 p-6 rounded-xl border border-gray-700"
        >
          <h3 className="text-xl font-semibold text-white mb-6">Geographic Risk Analysis</h3>
          <div className="space-y-4">
            {ipAnalytics.map((country, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <MapIcon className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-white font-medium">{country.country}</p>
                    <p className="text-sm text-gray-400">
                      {country.requests.toLocaleString()} requests
                    </p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className={`px-2 py-1 rounded text-xs ${
                    country.risk_score > 70 ? 'bg-red-900 text-red-200' :
                    country.risk_score > 40 ? 'bg-yellow-900 text-yellow-200' :
                    'bg-green-900 text-green-200'
                  }`}>
                    Risk: {country.risk_score}%
                  </div>
                  {country.vpn_detected && (
                    <p className="text-xs text-orange-400 mt-1">VPN Detected</p>
                  )}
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
          <h3 className="text-xl font-semibold text-white mb-6">Attack Patterns</h3>
          <div className="space-y-4">
            {[
              { type: 'Brute Force', count: 1247, blocked: 1239, percentage: 99.4 },
              { type: 'SQL Injection', count: 89, blocked: 89, percentage: 100 },
              { type: 'XSS Attempts', count: 156, blocked: 152, percentage: 97.4 },
              { type: 'Bot Traffic', count: 5643, blocked: 5598, percentage: 99.2 },
              { type: 'Rate Limiting', count: 892, blocked: 845, percentage: 94.7 }
            ].map((attack, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">{attack.type}</span>
                  <div className="text-right">
                    <span className="text-white font-medium">{attack.blocked}/{attack.count}</span>
                    <span className={`ml-2 text-sm ${
                      attack.percentage > 95 ? 'text-green-400' : 
                      attack.percentage > 90 ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {attack.percentage}%
                    </span>
                  </div>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${
                      attack.percentage > 95 ? 'bg-green-500' : 
                      attack.percentage > 90 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${attack.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Security Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 p-6 rounded-xl border border-gray-700"
      >
        <h3 className="text-xl font-semibold text-white mb-6">Quick Security Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { action: 'Block IP Range', icon: GlobeAltIcon, color: 'bg-red-600' },
            { action: 'Update Firewall', icon: LockClosedIcon, color: 'bg-blue-600' },
            { action: 'Scan for Bots', icon: ComputerDesktopIcon, color: 'bg-purple-600' },
            { action: 'Generate Report', icon: EyeIcon, color: 'bg-green-600' }
          ].map((action, index) => (
            <button
              key={index}
              className={`${action.color} hover:opacity-80 p-4 rounded-lg transition-all duration-200 flex items-center space-x-3`}
            >
              <action.icon className="w-5 h-5 text-white" />
              <span className="text-white font-medium">{action.action}</span>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
} 