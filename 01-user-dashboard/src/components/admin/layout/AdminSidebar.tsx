'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  HomeIcon,
  UsersIcon,
  CpuChipIcon,
  ChartBarIcon,
  DocumentTextIcon,
  CogIcon,
  ServerIcon,
  ExclamationTriangleIcon,
  CurrencyDollarIcon,
  GlobeAltIcon,
  ShieldCheckIcon,
  BellIcon,
  ArchiveBoxIcon,
  EyeIcon,
  ArrowLeftOnRectangleIcon,
  ChevronDoubleLeftIcon,
  ChevronDoubleRightIcon
} from '@heroicons/react/24/outline';

interface AdminSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  currentPath: string;
}

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<any>;
  badge?: number;
  color?: string;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

export default function AdminSidebar({ isOpen, onToggle, currentPath }: AdminSidebarProps) {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const navigationGroups: NavGroup[] = [
    {
      title: 'Обзор',
      items: [
        {
          name: 'Dashboard',
          href: '/admin',
          icon: HomeIcon,
          color: 'text-purple-400'
        },
        {
          name: 'Live Monitor',
          href: '/admin/monitor',
          icon: EyeIcon,
          color: 'text-green-400'
        }
      ]
    },
    {
      title: 'Управление',
      items: [
        {
          name: 'Пользователи',
          href: '/admin/users',
          icon: UsersIcon,
          badge: 1247,
          color: 'text-blue-400'
        },
        {
          name: 'Боты',
          href: '/admin/bots',
          icon: CpuChipIcon,
          badge: 89,
          color: 'text-cyan-400'
        },
        {
          name: 'Подписки',
          href: '/admin/subscriptions',
          icon: CurrencyDollarIcon,
          color: 'text-yellow-400'
        }
      ]
    },
    {
      title: 'Аналитика',
      items: [
        {
          name: 'Статистика',
          href: '/admin/analytics',
          icon: ChartBarIcon,
          color: 'text-indigo-400'
        },
        {
          name: 'Доходы',
          href: '/admin/revenue',
          icon: CurrencyDollarIcon,
          color: 'text-emerald-400'
        },
        {
          name: 'География',
          href: '/admin/geography',
          icon: GlobeAltIcon,
          color: 'text-pink-400'
        }
      ]
    },
    {
      title: 'Система',
      items: [
        {
          name: 'Логи',
          href: '/admin/logs',
          icon: DocumentTextIcon,
          badge: 3,
          color: 'text-orange-400'
        },
        {
          name: 'Серверы',
          href: '/admin/servers',
          icon: ServerIcon,
          color: 'text-slate-400'
        },
        {
          name: 'Ошибки',
          href: '/admin/errors',
          icon: ExclamationTriangleIcon,
          badge: 7,
          color: 'text-red-400'
        },
        {
          name: 'Безопасность',
          href: '/admin/security',
          icon: ShieldCheckIcon,
          color: 'text-violet-400'
        }
      ]
    },
    {
      title: 'Инструменты',
      items: [
        {
          name: 'Уведомления',
          href: '/admin/notifications',
          icon: BellIcon,
          color: 'text-amber-400'
        },
        {
          name: 'Резервные копии',
          href: '/admin/backups',
          icon: ArchiveBoxIcon,
          color: 'text-teal-400'
        },
        {
          name: 'Настройки',
          href: '/admin/settings',
          icon: CogIcon,
          color: 'text-gray-400'
        }
      ]
    }
  ];

  const handleLogout = () => {
    // Очищаем админские данные
    localStorage.removeItem('admin_session');
    document.cookie = 'admin_token=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    
    // Редирект на главную (лендинг для неавторизованных)
    window.location.href = '/';
  };

  return (
    <>
      {/* Сайдбар */}
      <motion.div
        initial={false}
        animate={{
          width: isOpen ? 280 : 80,
          transition: { duration: 0.3, ease: 'easeInOut' }
        }}
        className="bg-gray-900 border-r border-gray-700 flex flex-col h-full relative z-30"
      >
        {/* Заголовок и кнопка сворачивания */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="flex items-center space-x-2"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg flex items-center justify-center">
                <ShieldCheckIcon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">Admin Panel</h1>
                <p className="text-xs text-gray-400">SaaS Platform Control</p>
              </div>
            </motion.div>
          )}
          
          <button
            onClick={onToggle}
            className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors text-gray-400 hover:text-white"
          >
            {isOpen ? (
              <ChevronDoubleLeftIcon className="w-5 h-5" />
            ) : (
              <ChevronDoubleRightIcon className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Навигация */}
        <div className="flex-1 overflow-y-auto py-4">
          {navigationGroups.map((group, groupIndex) => (
            <div key={group.title} className="mb-6">
              {/* Заголовок группы */}
              {isOpen && (
                <motion.h3
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 + groupIndex * 0.05 }}
                  className="px-4 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider"
                >
                  {group.title}
                </motion.h3>
              )}

              {/* Элементы навигации */}
              <nav className="space-y-1 px-2">
                {group.items.map((item, itemIndex) => {
                  const isActive = currentPath === item.href;
                  const isHovered = hoveredItem === item.href;

                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + groupIndex * 0.05 + itemIndex * 0.02 }}
                    >
                      <Link
                        href={item.href}
                        onMouseEnter={() => setHoveredItem(item.href)}
                        onMouseLeave={() => setHoveredItem(null)}
                        className={`
                          flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200
                          ${isActive 
                            ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25' 
                            : isHovered
                              ? 'bg-gray-800 text-white'
                              : 'text-gray-400 hover:text-gray-300'
                          }
                        `}
                      >
                        <item.icon 
                          className={`w-5 h-5 flex-shrink-0 ${item.color || 'text-current'}`} 
                        />
                        
                        {isOpen && (
                          <>
                            <span className="ml-3 truncate">{item.name}</span>
                            {item.badge && (
                              <span className="ml-auto bg-gray-700 text-gray-300 text-xs font-medium px-2 py-0.5 rounded-full">
                                {item.badge}
                              </span>
                            )}
                          </>
                        )}

                        {/* Tooltip для свернутого состояния */}
                        {!isOpen && isHovered && (
                          <motion.div
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="absolute left-20 bg-gray-800 text-white px-3 py-2 rounded-lg shadow-lg z-50 whitespace-nowrap"
                          >
                            {item.name}
                            {item.badge && (
                              <span className="ml-2 bg-gray-700 px-2 py-0.5 rounded text-xs">
                                {item.badge}
                              </span>
                            )}
                          </motion.div>
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>

        {/* Футер с выходом */}
        <div className="border-t border-gray-700 p-4">
          <button
            onClick={handleLogout}
            className={`
              flex items-center w-full px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200
              text-red-400 hover:bg-red-900/20 hover:text-red-300
            `}
          >
            <ArrowLeftOnRectangleIcon className="w-5 h-5 flex-shrink-0" />
            {isOpen && <span className="ml-3">Выйти</span>}
          </button>
        </div>
      </motion.div>
    </>
  );
} 