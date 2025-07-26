'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function AdminFooter() {
  const [systemInfo, setSystemInfo] = useState({
    version: '2.1.0',
    build: 'build-2024.01.15',
    uptime: '15d 8h 42m',
    status: 'healthy'
  });

  const [currentYear] = useState(new Date().getFullYear());

  return (
    <footer className="bg-gray-900 border-t border-gray-700 px-6 py-4">
      <div className="flex flex-col md:flex-row items-center justify-between space-y-2 md:space-y-0">
        {/* Левая часть - копирайт */}
        <div className="flex items-center space-x-4 text-sm text-gray-400">
          <p>© {currentYear} TeleShop SaaS Platform</p>
          <span className="hidden md:inline">•</span>
          <p className="hidden md:inline">Admin Panel v{systemInfo.version}</p>
        </div>

        {/* Центральная часть - статус системы */}
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${
              systemInfo.status === 'healthy' ? 'bg-green-400' : 
              systemInfo.status === 'warning' ? 'bg-yellow-400' : 'bg-red-400'
            }`}></div>
            <span className="text-gray-400">Система:</span>
            <span className="text-green-400 font-medium">
              {systemInfo.status === 'healthy' ? 'Работает' : 
               systemInfo.status === 'warning' ? 'Предупреждение' : 'Ошибка'}
            </span>
          </div>
          
          <span className="text-gray-600">•</span>
          
          <div className="hidden md:flex items-center space-x-2">
            <span className="text-gray-400">Аптайм:</span>
            <span className="text-blue-400 font-medium">{systemInfo.uptime}</span>
          </div>
        </div>

        {/* Правая часть - версия и билд */}
        <div className="flex items-center space-x-4 text-sm text-gray-500">
          <span className="hidden lg:inline">{systemInfo.build}</span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-purple-400 hover:text-purple-300 transition-colors"
            onClick={() => window.open('https://github.com/teleshop', '_blank')}
          >
            GitHub
          </motion.button>
        </div>
      </div>
    </footer>
  );
} 