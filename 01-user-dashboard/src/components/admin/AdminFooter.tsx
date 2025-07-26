'use client';

import { useState, useEffect } from 'react';
import {
  ServerIcon,
  CircleStackIcon,
  GlobeAltIcon,
  ClockIcon,
  SignalIcon
} from '@heroicons/react/24/outline';

export default function AdminFooter() {
  const [systemStatus, setSystemStatus] = useState({
    api: 'online',
    database: 'online',
    cdn: 'online',
    queue: 'online'
  });
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-green-500';
      case 'warning':
        return 'bg-yellow-500';
      case 'offline':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusIcon = (service: string) => {
    switch (service) {
      case 'api':
        return <ServerIcon className="w-4 h-4" />;
      case 'database':
        return <CircleStackIcon className="w-4 h-4" />;
      case 'cdn':
        return <GlobeAltIcon className="w-4 h-4" />;
      case 'queue':
        return <SignalIcon className="w-4 h-4" />;
      default:
        return <ServerIcon className="w-4 h-4" />;
    }
  };

  return (
    <footer className="bg-gray-800 border-t border-gray-700 px-6 py-3">
      <div className="flex items-center justify-between">
        {/* System Status */}
        <div className="flex items-center space-x-6">
          <span className="text-sm text-gray-400">System Status:</span>
          {Object.entries(systemStatus).map(([service, status]) => (
            <div key={service} className="flex items-center space-x-2">
              <div className="flex items-center space-x-1 text-gray-300">
                {getStatusIcon(service)}
                <span className="text-xs capitalize">{service}</span>
              </div>
              <div className={`w-2 h-2 rounded-full ${getStatusColor(status)}`}></div>
            </div>
          ))}
        </div>

        {/* Center Info */}
        <div className="flex items-center space-x-6 text-sm text-gray-400">
          <div className="flex items-center space-x-2">
            <ClockIcon className="w-4 h-4" />
            <span>{currentTime.toLocaleTimeString('ru-RU')}</span>
          </div>
          <span>|</span>
          <span>TeleShop Admin Panel v2.0</span>
          <span>|</span>
          <span>© 2024 TeleShop SaaS</span>
        </div>

        {/* Quick Stats */}
        <div className="flex items-center space-x-4 text-xs text-gray-400">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>Live</span>
          </div>
          <span>CPU: 34%</span>
          <span>RAM: 67%</span>
          <span>Uptime: 15d 4h</span>
        </div>
      </div>
    </footer>
  );
} 