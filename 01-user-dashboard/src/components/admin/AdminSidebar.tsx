'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ChartBarIcon,
  UsersIcon,
  CpuChipIcon,
  DocumentTextIcon,
  Cog6ToothIcon,
  EyeIcon,
  BellIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  HomeIcon,
  CurrencyDollarIcon,
  ShieldExclamationIcon,
  BeakerIcon,
  BoltIcon,
  ChatBubbleLeftRightIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  GlobeAltIcon,
  HeartIcon,
  WrenchScrewdriverIcon,
  MapIcon,
  SpeakerWaveIcon,
  RocketLaunchIcon,
  CommandLineIcon
} from '@heroicons/react/24/outline';

interface MenuItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

interface MenuGroup {
  name: string;
  items: MenuItem[];
}

export default function AdminSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  const menuGroups: MenuGroup[] = [
    {
      name: 'Dashboard',
      items: [
        { name: 'Главная', href: '/admin', icon: HomeIcon },
        { name: 'Analytics', href: '/admin/analytics', icon: ChartBarIcon },
      ]
    },
    {
      name: 'Auth Bot Platform',
      items: [
        { name: 'Управление Ботом', href: '/admin/auth-bot', icon: RocketLaunchIcon },
        { name: 'Рассылки', href: '/admin/broadcasts', icon: SpeakerWaveIcon },
        { name: 'Пользователи Платформы', href: '/admin/platform-users', icon: UserGroupIcon },
        { name: 'Настройки Бота', href: '/admin/auth-bot/settings', icon: CommandLineIcon },
      ]
    },
    {
      name: 'Пользователи и контент',
      items: [
        { name: 'Пользователи', href: '/admin/users', icon: UsersIcon },
        { name: 'Боты', href: '/admin/bots', icon: CpuChipIcon },
        { name: 'Модерация', href: '/admin/moderation', icon: ShieldCheckIcon },
        { name: 'Поддержка', href: '/admin/support', icon: HeartIcon },
      ]
    },
    {
      name: 'Финансы и бизнес',
      items: [
        { name: 'Финансы', href: '/admin/finance', icon: CurrencyDollarIcon },
        { name: 'Партнеры', href: '/admin/partners', icon: UserGroupIcon },
      ]
    },
    {
      name: 'Технологии',
      items: [
        { name: 'Безопасность', href: '/admin/security', icon: ShieldExclamationIcon },
        { name: 'A/B Testing', href: '/admin/experiments', icon: BeakerIcon },
        { name: 'Performance', href: '/admin/performance', icon: BoltIcon },
        { name: 'Мониторинг', href: '/admin/monitor', icon: EyeIcon },
      ]
    },
    {
      name: 'Коммуникации',
      items: [
        { name: 'Сообщения', href: '/admin/communications', icon: ChatBubbleLeftRightIcon },
        { name: 'География', href: '/admin/geography', icon: GlobeAltIcon },
      ]
    },
    {
      name: 'Система',
      items: [
        { name: 'Логи', href: '/admin/logs', icon: DocumentTextIcon },
        { name: 'Настройки', href: '/admin/settings', icon: Cog6ToothIcon },
        { name: 'Система', href: '/admin/system', icon: WrenchScrewdriverIcon },
      ]
    }
  ];

  const isActive = (href: string) => {
    if (href === '/admin') {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  return (
    <motion.div
      initial={{ width: 280 }}
      animate={{ width: isCollapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="bg-gray-900 border-r border-gray-700 flex flex-col"
    >
      {/* Header */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: isCollapsed ? 0 : 1 }}
              transition={{ duration: 0.2 }}
            >
              <h2 className="text-xl font-bold text-white">Admin Panel</h2>
              <p className="text-sm text-gray-400">TeleShop SaaS</p>
            </motion.div>
          )}
          
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
          >
            {isCollapsed ? (
              <ChevronRightIcon className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronLeftIcon className="w-5 h-5 text-gray-400" />
            )}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {menuGroups.map((group, groupIndex) => (
          <div key={groupIndex}>
            {!isCollapsed && (
              <h3 className="text-xs uppercase text-gray-500 font-semibold mb-3 px-2">
                {group.name}
              </h3>
            )}
            
            <div className="space-y-1">
              {group.items.map((item, itemIndex) => (
                <Link
                  key={itemIndex}
                  href={item.href}
                  className={`flex items-center px-3 py-2 rounded-lg transition-all duration-200 group ${
                    isActive(item.href)
                      ? 'bg-purple-600 text-white shadow-lg'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <item.icon 
                    className={`w-5 h-5 flex-shrink-0 ${
                      isActive(item.href) ? 'text-white' : 'text-gray-400 group-hover:text-gray-300'
                    }`} 
                  />
                  
                  {!isCollapsed && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: 0.1 }}
                      className="ml-3 flex items-center justify-between flex-1"
                    >
                      <span className="font-medium">{item.name}</span>
                      {item.badge && (
                        <span className="bg-red-500 text-white text-xs rounded-full px-2 py-1">
                          {item.badge}
                        </span>
                      )}
                    </motion.div>
                  )}
                  
                  {isCollapsed && item.badge && (
                    <div className="absolute left-12 w-2 h-2 bg-red-500 rounded-full"></div>
                  )}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-700">
        {!isCollapsed ? (
          <div className="text-center">
            <p className="text-xs text-gray-500">Admin Panel v2.0</p>
            <p className="text-xs text-gray-600">© 2024 TeleShop</p>
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        )}
      </div>
    </motion.div>
  );
} 