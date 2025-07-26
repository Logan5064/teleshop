'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ChatBubbleLeftRightIcon,
  BellIcon,
  EnvelopeIcon,
  SpeakerWaveIcon,
  UserGroupIcon,
  DocumentTextIcon,
  PlayIcon,
  PauseIcon,
  StopIcon,
  ChartBarIcon,
  CheckCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

interface Campaign {
  id: string;
  name: string;
  type: 'telegram' | 'email' | 'push' | 'sms';
  status: 'draft' | 'scheduled' | 'sending' | 'completed' | 'paused';
  target_audience: string;
  total_recipients: number;
  sent_count: number;
  delivered_count: number;
  opened_count: number;
  clicked_count: number;
  created_at: string;
  scheduled_at?: string;
  content: {
    subject?: string;
    message: string;
    image_url?: string;
  };
}

interface Template {
  id: string;
  name: string;
  type: 'telegram' | 'email' | 'push';
  category: 'welcome' | 'promotion' | 'notification' | 'reminder';
  usage_count: number;
  last_used: string;
  content: string;
  variables: string[];
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  target: 'all' | 'premium' | 'new_users';
  scheduled_at: string;
  is_active: boolean;
}

export default function CommunicationsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [activeTab, setActiveTab] = useState<'campaigns' | 'templates' | 'notifications'>('campaigns');
  const [newCampaign, setNewCampaign] = useState({
    name: '',
    type: 'telegram' as const,
    target_audience: 'all',
    content: { message: '' }
  });

  useEffect(() => {
    // Генерация кампаний
    const generateCampaigns = (): Campaign[] => {
      const campaignNames = [
        'Добро пожаловать новым пользователям',
        'Акция на Pro подписку',
        'Обновление функций платформы',
        'Напоминание о неоплаченных счетах',
        'Новые шаблоны магазинов'
      ];

      return campaignNames.map((name, index) => {
        const total = Math.floor(Math.random() * 10000) + 1000;
        const sent = Math.floor(total * (Math.random() * 0.3 + 0.7));
        const delivered = Math.floor(sent * (Math.random() * 0.2 + 0.8));
        const opened = Math.floor(delivered * (Math.random() * 0.4 + 0.2));
        const clicked = Math.floor(opened * (Math.random() * 0.3 + 0.1));

        return {
          id: `campaign_${index + 1}`,
          name,
          type: ['telegram', 'email', 'push'][Math.floor(Math.random() * 3)] as any,
          status: ['completed', 'sending', 'scheduled'][Math.floor(Math.random() * 3)] as any,
          target_audience: ['all', 'premium', 'new_users'][Math.floor(Math.random() * 3)],
          total_recipients: total,
          sent_count: sent,
          delivered_count: delivered,
          opened_count: opened,
          clicked_count: clicked,
          created_at: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
          scheduled_at: Math.random() > 0.5 ? new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString() : undefined,
          content: {
            subject: name,
            message: `Сообщение кампании: ${name.toLowerCase()}`,
            image_url: Math.random() > 0.5 ? 'https://example.com/image.jpg' : undefined
          }
        };
      });
    };

    // Генерация шаблонов
    const generateTemplates = (): Template[] => {
      const templateData = [
        { name: 'Добро пожаловать', type: 'telegram', category: 'welcome' },
        { name: 'Акция скидка 50%', type: 'email', category: 'promotion' },
        { name: 'Уведомление о платеже', type: 'push', category: 'notification' },
        { name: 'Напоминание о подписке', type: 'telegram', category: 'reminder' },
        { name: 'Новые функции', type: 'email', category: 'notification' }
      ];

      return templateData.map((template, index) => ({
        id: `template_${index + 1}`,
        name: template.name,
        type: template.type as any,
        category: template.category as any,
        usage_count: Math.floor(Math.random() * 100) + 10,
        last_used: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        content: `Шаблон: ${template.name}\n\nПривет, {{user_name}}!\n\n{{content}}\n\nС уважением,\nКоманда TeleShop`,
        variables: ['user_name', 'content', 'shop_name']
      }));
    };

    // Генерация уведомлений
    const generateNotifications = (): Notification[] => {
      const notificationData = [
        { title: 'Системное обслуживание', type: 'warning', target: 'all' },
        { title: 'Новая функция: AI помощник', type: 'info', target: 'premium' },
        { title: 'Бэкап завершен успешно', type: 'success', target: 'all' },
        { title: 'Критическая ошибка исправлена', type: 'error', target: 'all' }
      ];

      return notificationData.map((notif, index) => ({
        id: `notification_${index + 1}`,
        title: notif.title,
        message: `Подробности уведомления: ${notif.title}`,
        type: notif.type as any,
        target: notif.target as any,
        scheduled_at: new Date(Date.now() + Math.random() * 24 * 60 * 60 * 1000).toISOString(),
        is_active: Math.random() > 0.3
      }));
    };

    setCampaigns(generateCampaigns());
    setTemplates(generateTemplates());
    setNotifications(generateNotifications());
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-900 text-green-200 border-green-700';
      case 'sending':
        return 'bg-blue-900 text-blue-200 border-blue-700';
      case 'scheduled':
        return 'bg-yellow-900 text-yellow-200 border-yellow-700';
      case 'paused':
        return 'bg-orange-900 text-orange-200 border-orange-700';
      case 'draft':
        return 'bg-gray-900 text-gray-200 border-gray-700';
      default:
        return 'bg-gray-900 text-gray-200 border-gray-700';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'telegram':
        return <ChatBubbleLeftRightIcon className="w-5 h-5 text-blue-400" />;
      case 'email':
        return <EnvelopeIcon className="w-5 h-5 text-green-400" />;
      case 'push':
        return <BellIcon className="w-5 h-5 text-purple-400" />;
      case 'sms':
        return <SpeakerWaveIcon className="w-5 h-5 text-orange-400" />;
      default:
        return <DocumentTextIcon className="w-5 h-5 text-gray-400" />;
    }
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
          <h1 className="text-3xl font-bold text-white">Communications Hub</h1>
          <p className="text-gray-400 mt-1">Управление массовыми рассылками и уведомлениями</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg text-white transition-colors">
            + Новая кампания
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-white transition-colors">
            + Шаблон
          </button>
        </div>
      </div>

      {/* Статистика */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Активные кампании"
          value={campaigns.filter(c => c.status === 'sending').length}
          icon={PlayIcon}
          color="bg-green-600"
          subtitle="в процессе отправки"
        />
        <StatCard
          title="Общий охват"
          value={campaigns.reduce((sum, c) => sum + c.delivered_count, 0).toLocaleString()}
          icon={UserGroupIcon}
          color="bg-blue-600"
          subtitle="доставленных сообщений"
        />
        <StatCard
          title="Средний CTR"
          value={`${(campaigns.reduce((sum, c) => sum + (c.clicked_count / c.delivered_count || 0), 0) / campaigns.length * 100).toFixed(1)}%`}
          icon={ChartBarIcon}
          color="bg-purple-600"
          subtitle="по всем кампаниям"
        />
        <StatCard
          title="Шаблоны"
          value={templates.length}
          icon={DocumentTextIcon}
          color="bg-orange-600"
          subtitle="готовых к использованию"
        />
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-700">
        <nav className="flex space-x-8">
          {[
            { key: 'campaigns', label: 'Кампании', icon: ChatBubbleLeftRightIcon },
            { key: 'templates', label: 'Шаблоны', icon: DocumentTextIcon },
            { key: 'notifications', label: 'Уведомления', icon: BellIcon }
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

      {/* Кампании */}
      {activeTab === 'campaigns' && (
        <div className="space-y-4">
          {campaigns.map((campaign) => (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800 p-6 rounded-xl border border-gray-700"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  {getTypeIcon(campaign.type)}
                  <div>
                    <h3 className="text-xl font-semibold text-white">{campaign.name}</h3>
                    <p className="text-sm text-gray-400">
                      Аудитория: {campaign.target_audience} • Создано: {new Date(campaign.created_at).toLocaleDateString('ru-RU')}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 rounded text-sm border ${getStatusColor(campaign.status)}`}>
                    {campaign.status}
                  </span>
                  <div className="flex space-x-2">
                    {campaign.status === 'sending' && (
                      <button className="p-2 bg-yellow-600 hover:bg-yellow-700 rounded-lg transition-colors">
                        <PauseIcon className="w-4 h-4 text-white" />
                      </button>
                    )}
                    {campaign.status === 'paused' && (
                      <button className="p-2 bg-green-600 hover:bg-green-700 rounded-lg transition-colors">
                        <PlayIcon className="w-4 h-4 text-white" />
                      </button>
                    )}
                    <button className="p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors">
                      <StopIcon className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                <div className="bg-gray-700 p-3 rounded-lg text-center">
                  <p className="text-sm text-gray-400">Получатели</p>
                  <p className="text-lg font-bold text-white">{campaign.total_recipients.toLocaleString()}</p>
                </div>
                <div className="bg-gray-700 p-3 rounded-lg text-center">
                  <p className="text-sm text-gray-400">Отправлено</p>
                  <p className="text-lg font-bold text-blue-400">{campaign.sent_count.toLocaleString()}</p>
                </div>
                <div className="bg-gray-700 p-3 rounded-lg text-center">
                  <p className="text-sm text-gray-400">Доставлено</p>
                  <p className="text-lg font-bold text-green-400">{campaign.delivered_count.toLocaleString()}</p>
                </div>
                <div className="bg-gray-700 p-3 rounded-lg text-center">
                  <p className="text-sm text-gray-400">Открыто</p>
                  <p className="text-lg font-bold text-yellow-400">{campaign.opened_count.toLocaleString()}</p>
                </div>
                <div className="bg-gray-700 p-3 rounded-lg text-center">
                  <p className="text-sm text-gray-400">Клики</p>
                  <p className="text-lg font-bold text-purple-400">{campaign.clicked_count.toLocaleString()}</p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(campaign.sent_count / campaign.total_recipients) * 100}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-sm text-gray-400">
                <span>Прогресс: {((campaign.sent_count / campaign.total_recipients) * 100).toFixed(1)}%</span>
                <span>CTR: {((campaign.clicked_count / campaign.delivered_count || 0) * 100).toFixed(2)}%</span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Шаблоны */}
      {activeTab === 'templates' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800 p-6 rounded-xl border border-gray-700"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  {getTypeIcon(template.type)}
                  <div>
                    <h3 className="text-lg font-semibold text-white">{template.name}</h3>
                    <p className="text-sm text-gray-400">Категория: {template.category}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-700 p-3 rounded-lg mb-4">
                <p className="text-sm text-gray-300 leading-relaxed">{template.content}</p>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div>
                  <p className="text-gray-400">Использований: {template.usage_count}</p>
                  <p className="text-gray-400">
                    Последний раз: {new Date(template.last_used).toLocaleDateString('ru-RU')}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-white text-xs transition-colors">
                    Использовать
                  </button>
                  <button className="px-3 py-1 bg-gray-600 hover:bg-gray-700 rounded text-white text-xs transition-colors">
                    Изменить
                  </button>
                </div>
              </div>

              {template.variables.length > 0 && (
                <div className="mt-3 pt-3 border-t border-gray-700">
                  <p className="text-xs text-gray-400 mb-2">Переменные:</p>
                  <div className="flex flex-wrap gap-1">
                    {template.variables.map((variable, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-purple-900 text-purple-200 rounded text-xs"
                      >
                        {`{{${variable}}}`}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* Уведомления */}
      {activeTab === 'notifications' && (
        <div className="space-y-4">
          {notifications.map((notification) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800 p-6 rounded-xl border border-gray-700"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className={`p-2 rounded-lg ${
                    notification.type === 'success' ? 'bg-green-600' :
                    notification.type === 'warning' ? 'bg-yellow-600' :
                    notification.type === 'error' ? 'bg-red-600' :
                    'bg-blue-600'
                  }`}>
                    {notification.type === 'success' ? <CheckCircleIcon className="w-5 h-5 text-white" /> :
                     notification.type === 'warning' ? <ExclamationTriangleIcon className="w-5 h-5 text-white" /> :
                     notification.type === 'error' ? <ExclamationTriangleIcon className="w-5 h-5 text-white" /> :
                     <BellIcon className="w-5 h-5 text-white" />}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white">{notification.title}</h3>
                    <p className="text-gray-400 mt-1">{notification.message}</p>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                      <span>Аудитория: {notification.target}</span>
                      <span>Запланировано: {new Date(notification.scheduled_at).toLocaleString('ru-RU')}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <button
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      notification.is_active ? 'bg-green-600' : 'bg-gray-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        notification.is_active ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                  <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-white text-sm transition-colors">
                    Изменить
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
} 