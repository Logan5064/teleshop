'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  SpeakerWaveIcon,
  PlusIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  PlayIcon,
  PauseIcon,
  DocumentDuplicateIcon,
  ClockIcon,
  UsersIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  PhotoIcon,
  LinkIcon,
  GlobeAltIcon,
  CalendarIcon,
  ChartBarIcon,
  StarIcon,
  BellIcon,
  MegaphoneIcon
} from '@heroicons/react/24/outline';

interface Broadcast {
  id: string;
  title: string;
  message: string;
  type: 'announcement' | 'update' | 'promotion' | 'maintenance' | 'news';
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'failed';
  targetAudience: 'all' | 'active' | 'new' | 'premium' | 'custom';
  scheduledAt?: string;
  sentAt?: string;
  totalTargets: number;
  delivered: number;
  opened: number;
  clicked: number;
  createdAt: string;
  updatedAt: string;
  hasImage: boolean;
  hasButtons: boolean;
}

interface BroadcastTemplate {
  id: string;
  name: string;
  type: 'announcement' | 'update' | 'promotion' | 'maintenance' | 'news';
  title: string;
  message: string;
  description: string;
}

export default function BroadcastsPage() {
  const [broadcasts, setBroadcasts] = useState<Broadcast[]>([
    {
      id: '1',
      title: 'Обновление платформы v2.5',
      message: '🚀 Друзья! Мы выпустили крупное обновление TeleShop v2.5!\n\n✨ Новые возможности:\n• Улучшенный конструктор\n• Новые шаблоны дизайна\n• Аналитика в реальном времени\n\nОбновление уже доступно в вашем личном кабинете!',
      type: 'update',
      status: 'sent',
      targetAudience: 'all',
      sentAt: '2024-01-15 14:30',
      totalTargets: 15847,
      delivered: 15821,
      opened: 12456,
      clicked: 3421,
      createdAt: '2024-01-15 10:00',
      updatedAt: '2024-01-15 14:30',
      hasImage: true,
      hasButtons: true
    },
    {
      id: '2',
      title: 'Новогодняя акция 50%',
      message: '🎄 НОВОГОДНЯЯ РАСПРОДАЖА! 🎁\n\nСкидка 50% на все тарифы до 31 декабря!\nПромокод: NEWYEAR2024\n\n💎 Premium план всего за 999₽/мес\n🚀 Business план всего за 1999₽/мес',
      type: 'promotion',
      status: 'scheduled',
      targetAudience: 'active',
      scheduledAt: '2024-01-20 12:00',
      totalTargets: 8421,
      delivered: 0,
      opened: 0,
      clicked: 0,
      createdAt: '2024-01-15 16:45',
      updatedAt: '2024-01-15 16:45',
      hasImage: true,
      hasButtons: true
    },
    {
      id: '3',
      title: 'Техническое обслуживание',
      message: '🔧 ПЛАНОВОЕ ТЕХНИЧЕСКОЕ ОБСЛУЖИВАНИЕ\n\n📅 Дата: 18 января 2024\n⏰ Время: 02:00 - 04:00 МСК\n\nВо время обслуживания возможны кратковременные перебои в работе сервиса.\n\nПриносим извинения за возможные неудобства!',
      type: 'maintenance',
      status: 'draft',
      targetAudience: 'all',
      totalTargets: 15847,
      delivered: 0,
      opened: 0,
      clicked: 0,
      createdAt: '2024-01-16 09:15',
      updatedAt: '2024-01-16 09:15',
      hasImage: false,
      hasButtons: false
    }
  ]);

  const [templates] = useState<BroadcastTemplate[]>([
    {
      id: '1',
      name: 'Обновление функций',
      type: 'update',
      title: 'Новое обновление {version}',
      message: '🚀 Мы выпустили обновление {version}!\n\n✨ Новые возможности:\n{features}\n\nОбновление уже доступно!',
      description: 'Шаблон для уведомлений об обновлениях'
    },
    {
      id: '2',
      name: 'Промо-акция',
      type: 'promotion',
      title: 'Специальное предложение',
      message: '🎉 АКЦИЯ! {discount}% скидка на {product}!\n\nПромокод: {promo_code}\nДействует до {end_date}',
      description: 'Шаблон для промо-акций и скидок'
    },
    {
      id: '3',
      name: 'Техническое уведомление',
      type: 'maintenance',
      title: 'Техническое обслуживание',
      message: '🔧 ПЛАНОВОЕ ОБСЛУЖИВАНИЕ\n\n📅 Дата: {date}\n⏰ Время: {time}\n\n{description}',
      description: 'Шаблон для технических уведомлений'
    }
  ]);

  const [selectedTab, setSelectedTab] = useState<'broadcasts' | 'templates' | 'analytics'>('broadcasts');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sent': return 'text-green-400 bg-green-400/20';
      case 'sending': return 'text-blue-400 bg-blue-400/20';
      case 'scheduled': return 'text-yellow-400 bg-yellow-400/20';
      case 'draft': return 'text-gray-400 bg-gray-400/20';
      case 'failed': return 'text-red-400 bg-red-400/20';
      default: return 'text-gray-400 bg-gray-400/20';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'announcement': return MegaphoneIcon;
      case 'update': return StarIcon;
      case 'promotion': return GlobeAltIcon;
      case 'maintenance': return ExclamationTriangleIcon;
      case 'news': return BellIcon;
      default: return SpeakerWaveIcon;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'sent': return 'Отправлено';
      case 'sending': return 'Отправляется';
      case 'scheduled': return 'Запланировано';
      case 'draft': return 'Черновик';
      case 'failed': return 'Ошибка';
      default: return status;
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case 'announcement': return 'Объявление';
      case 'update': return 'Обновление';
      case 'promotion': return 'Акция';
      case 'maintenance': return 'Техработы';
      case 'news': return 'Новости';
      default: return type;
    }
  };

  const getAudienceText = (audience: string) => {
    switch (audience) {
      case 'all': return 'Все пользователи';
      case 'active': return 'Активные';
      case 'new': return 'Новые';
      case 'premium': return 'Premium';
      case 'custom': return 'Выборочно';
      default: return audience;
    }
  };

  const calculateStats = () => {
    const total = broadcasts.length;
    const sent = broadcasts.filter(b => b.status === 'sent').length;
    const scheduled = broadcasts.filter(b => b.status === 'scheduled').length;
    const totalDelivered = broadcasts.reduce((sum, b) => sum + b.delivered, 0);
    const totalOpened = broadcasts.reduce((sum, b) => sum + b.opened, 0);
    const totalClicked = broadcasts.reduce((sum, b) => sum + b.clicked, 0);

    return {
      total,
      sent,
      scheduled,
      totalDelivered,
      totalOpened,
      totalClicked,
      openRate: totalDelivered > 0 ? ((totalOpened / totalDelivered) * 100).toFixed(1) : '0',
      clickRate: totalOpened > 0 ? ((totalClicked / totalOpened) * 100).toFixed(1) : '0'
    };
  };

  const stats = calculateStats();

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl">
                <SpeakerWaveIcon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Управление рассылками</h1>
                <p className="text-gray-400">Массовые уведомления через Auth Bot</p>
              </div>
            </div>
            
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="flex items-center space-x-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
            >
              <PlusIcon className="w-5 h-5" />
              <span>Создать рассылку</span>
            </button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Всего рассылок</p>
                <p className="text-2xl font-bold text-white">{stats.total}</p>
              </div>
              <SpeakerWaveIcon className="w-8 h-8 text-purple-400" />
            </div>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Отправлено</p>
                <p className="text-2xl font-bold text-green-400">{stats.sent}</p>
              </div>
              <CheckCircleIcon className="w-8 h-8 text-green-400" />
            </div>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Открываемость</p>
                <p className="text-2xl font-bold text-blue-400">{stats.openRate}%</p>
              </div>
              <EyeIcon className="w-8 h-8 text-blue-400" />
            </div>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">CTR</p>
                <p className="text-2xl font-bold text-yellow-400">{stats.clickRate}%</p>
              </div>
              <ChartBarIcon className="w-8 h-8 text-yellow-400" />
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
            <div className="flex space-x-6 mb-6">
              <button
                onClick={() => setSelectedTab('broadcasts')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedTab === 'broadcasts'
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                Рассылки
              </button>
              <button
                onClick={() => setSelectedTab('templates')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedTab === 'templates'
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                Шаблоны
              </button>
              <button
                onClick={() => setSelectedTab('analytics')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedTab === 'analytics'
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                Аналитика
              </button>
            </div>

            {/* Broadcasts Tab */}
            {selectedTab === 'broadcasts' && (
              <div className="space-y-4">
                {broadcasts.map((broadcast, index) => {
                  const TypeIcon = getTypeIcon(broadcast.type);
                  return (
                    <motion.div
                      key={broadcast.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-gray-700/50 border border-gray-600 rounded-xl p-6 hover:bg-gray-700/70 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4 flex-1">
                          <div className="p-2 bg-gray-600 rounded-lg">
                            <TypeIcon className="w-5 h-5 text-purple-400" />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="text-lg font-semibold text-white">{broadcast.title}</h3>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(broadcast.status)}`}>
                                {getStatusText(broadcast.status)}
                              </span>
                              <span className="text-gray-400 text-sm">{getTypeText(broadcast.type)}</span>
                            </div>
                            
                            <p className="text-gray-300 text-sm mb-4 line-clamp-2">{broadcast.message}</p>
                            
                            <div className="flex items-center space-x-6 text-sm text-gray-400">
                              <div className="flex items-center space-x-2">
                                <UsersIcon className="w-4 h-4" />
                                <span>{getAudienceText(broadcast.targetAudience)} ({broadcast.totalTargets.toLocaleString()})</span>
                              </div>
                              
                              {broadcast.scheduledAt && (
                                <div className="flex items-center space-x-2">
                                  <CalendarIcon className="w-4 h-4" />
                                  <span>{broadcast.scheduledAt}</span>
                                </div>
                              )}
                              
                              {broadcast.sentAt && (
                                <div className="flex items-center space-x-2">
                                  <CheckCircleIcon className="w-4 h-4" />
                                  <span>Отправлено {broadcast.sentAt}</span>
                                </div>
                              )}
                              
                              <div className="flex items-center space-x-1">
                                {broadcast.hasImage && <PhotoIcon className="w-4 h-4 text-blue-400" />}
                                {broadcast.hasButtons && <LinkIcon className="w-4 h-4 text-green-400" />}
                              </div>
                            </div>
                            
                            {broadcast.status === 'sent' && (
                              <div className="flex items-center space-x-6 mt-3 pt-3 border-t border-gray-600">
                                <div className="text-sm">
                                  <span className="text-gray-400">Доставлено:</span>
                                  <span className="text-green-400 ml-1">{broadcast.delivered.toLocaleString()}</span>
                                </div>
                                <div className="text-sm">
                                  <span className="text-gray-400">Открыто:</span>
                                  <span className="text-blue-400 ml-1">{broadcast.opened.toLocaleString()}</span>
                                </div>
                                <div className="text-sm">
                                  <span className="text-gray-400">Переходы:</span>
                                  <span className="text-yellow-400 ml-1">{broadcast.clicked.toLocaleString()}</span>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2 ml-4">
                          <button className="p-2 text-gray-400 hover:text-blue-400 hover:bg-gray-600 rounded-lg transition-colors">
                            <EyeIcon className="w-5 h-5" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-yellow-400 hover:bg-gray-600 rounded-lg transition-colors">
                            <PencilIcon className="w-5 h-5" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-green-400 hover:bg-gray-600 rounded-lg transition-colors">
                            <DocumentDuplicateIcon className="w-5 h-5" />
                          </button>
                          {broadcast.status === 'scheduled' && (
                            <button className="p-2 text-gray-400 hover:text-red-400 hover:bg-gray-600 rounded-lg transition-colors">
                              <PauseIcon className="w-5 h-5" />
                            </button>
                          )}
                          <button className="p-2 text-gray-400 hover:text-red-400 hover:bg-gray-600 rounded-lg transition-colors">
                            <TrashIcon className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {/* Templates Tab */}
            {selectedTab === 'templates' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {templates.map((template, index) => {
                  const TypeIcon = getTypeIcon(template.type);
                  return (
                    <motion.div
                      key={template.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-gray-700/50 border border-gray-600 rounded-xl p-6 hover:bg-gray-700/70 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="p-2 bg-gray-600 rounded-lg">
                          <TypeIcon className="w-5 h-5 text-purple-400" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">{template.name}</h3>
                          <p className="text-gray-400 text-sm">{getTypeText(template.type)}</p>
                        </div>
                      </div>
                      
                      <p className="text-gray-300 text-sm mb-4">{template.description}</p>
                      
                      <div className="bg-gray-800 rounded-lg p-3 mb-4">
                        <p className="text-xs text-gray-400 mb-1">Предварительный просмотр:</p>
                        <p className="text-sm text-gray-200 line-clamp-3">{template.message}</p>
                      </div>
                      
                      <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
                        <DocumentDuplicateIcon className="w-4 h-4" />
                        <span>Использовать шаблон</span>
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {/* Analytics Tab */}
            {selectedTab === 'analytics' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-gray-700/50 border border-gray-600 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Общая статистика</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Всего доставлено:</span>
                      <span className="text-white font-medium">{stats.totalDelivered.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Всего открыто:</span>
                      <span className="text-white font-medium">{stats.totalOpened.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Всего переходов:</span>
                      <span className="text-white font-medium">{stats.totalClicked.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Средняя открываемость:</span>
                      <span className="text-green-400 font-medium">{stats.openRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Средний CTR:</span>
                      <span className="text-blue-400 font-medium">{stats.clickRate}%</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-700/50 border border-gray-600 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Типы рассылок</h3>
                  <div className="space-y-3">
                    {Object.entries(broadcasts.reduce((acc, broadcast) => {
                      acc[broadcast.type] = (acc[broadcast.type] || 0) + 1;
                      return acc;
                    }, {} as Record<string, number>)).map(([type, count]) => (
                      <div key={type} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
                          <span className="text-gray-300">{getTypeText(type)}</span>
                        </div>
                        <span className="text-white font-medium">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
} 