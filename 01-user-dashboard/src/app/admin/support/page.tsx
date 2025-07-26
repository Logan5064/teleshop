'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  HeartIcon,
  ChatBubbleLeftRightIcon,
  TicketIcon,
  UserIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  StarIcon,
  PhoneIcon,
  EnvelopeIcon,
  MapIcon
} from '@heroicons/react/24/outline';

interface SupportTicket {
  id: string;
  subject: string;
  description: string;
  status: 'open' | 'in_progress' | 'waiting_user' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: 'technical' | 'billing' | 'general' | 'bug' | 'feature_request';
  user: {
    id: string;
    name: string;
    email: string;
    subscription: string;
  };
  assigned_to?: string;
  created_at: string;
  updated_at: string;
  messages_count: number;
  satisfaction_rating?: number;
}

interface LiveChat {
  id: string;
  user_name: string;
  user_id: string;
  status: 'active' | 'waiting' | 'ended';
  duration: number;
  messages_count: number;
  agent?: string;
  started_at: string;
}

interface SupportStats {
  total_tickets: number;
  open_tickets: number;
  avg_response_time: number;
  satisfaction_score: number;
  active_chats: number;
}

export default function SupportPage() {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [liveChats, setLiveChats] = useState<LiveChat[]>([]);
  const [stats, setStats] = useState<SupportStats>({
    total_tickets: 0,
    open_tickets: 0,
    avg_response_time: 0,
    satisfaction_score: 0,
    active_chats: 0
  });
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [activeTab, setActiveTab] = useState<'tickets' | 'chat' | 'analytics'>('tickets');

  useEffect(() => {
    // Генерация тикетов
    const generateTickets = (): SupportTicket[] => {
      const subjects = [
        'Проблемы с созданием бота',
        'Не работает оплата',
        'Ошибка при загрузке товаров',
        'Как настроить доставку?',
        'Запрос на возврат средств',
        'Бот не отвечает пользователям',
        'Нужна помощь с интеграцией',
        'Предложение новой функции'
      ];

      const categories = ['technical', 'billing', 'general', 'bug', 'feature_request'] as const;
      const priorities = ['low', 'medium', 'high', 'urgent'] as const;
      const statuses = ['open', 'in_progress', 'waiting_user', 'resolved'] as const;

      return subjects.map((subject, index) => ({
        id: `ticket_${index + 1}`,
        subject,
        description: `Подробное описание проблемы: ${subject.toLowerCase()}`,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        priority: priorities[Math.floor(Math.random() * priorities.length)],
        category: categories[Math.floor(Math.random() * categories.length)],
        user: {
          id: `user_${Math.floor(Math.random() * 1000)}`,
          name: `Пользователь ${index + 1}`,
          email: `user${index + 1}@example.com`,
          subscription: ['free', 'basic', 'pro'][Math.floor(Math.random() * 3)]
        },
        assigned_to: Math.random() > 0.5 ? 'support_agent' : undefined,
        created_at: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
        updated_at: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString(),
        messages_count: Math.floor(Math.random() * 10) + 1,
        satisfaction_rating: Math.random() > 0.7 ? Math.floor(Math.random() * 2) + 4 : undefined
      }));
    };

    // Генерация live чатов
    const generateLiveChats = (): LiveChat[] => {
      return Array.from({ length: 5 }, (_, index) => ({
        id: `chat_${index + 1}`,
        user_name: `Пользователь ${index + 1}`,
        user_id: `user_${Math.floor(Math.random() * 1000)}`,
        status: ['active', 'waiting'][Math.floor(Math.random() * 2)] as any,
        duration: Math.floor(Math.random() * 1800) + 300, // 5-35 минут
        messages_count: Math.floor(Math.random() * 20) + 5,
        agent: Math.random() > 0.3 ? 'support_agent' : undefined,
        started_at: new Date(Date.now() - Math.random() * 2 * 60 * 60 * 1000).toISOString()
      }));
    };

    const ticketData = generateTickets();
    const chatData = generateLiveChats();
    
    setTickets(ticketData);
    setLiveChats(chatData);
    
    setStats({
      total_tickets: ticketData.length,
      open_tickets: ticketData.filter(t => t.status === 'open').length,
      avg_response_time: 2.5, // часы
      satisfaction_score: 4.2,
      active_chats: chatData.filter(c => c.status === 'active').length
    });
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-red-900 text-red-200 border-red-700';
      case 'in_progress':
        return 'bg-blue-900 text-blue-200 border-blue-700';
      case 'waiting_user':
        return 'bg-yellow-900 text-yellow-200 border-yellow-700';
      case 'resolved':
        return 'bg-green-900 text-green-200 border-green-700';
      case 'closed':
        return 'bg-gray-900 text-gray-200 border-gray-700';
      default:
        return 'bg-gray-900 text-gray-200 border-gray-700';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-500';
      case 'high':
        return 'bg-orange-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'low':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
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

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return `${hours}ч ${minutes}м`;
    return `${minutes}м`;
  };

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Customer Support</h1>
          <p className="text-gray-400 mt-1">Управление тикетами и поддержка клиентов</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-white transition-colors">
            + Новый тикет
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-white transition-colors">
            Live Chat
          </button>
        </div>
      </div>

      {/* Статистика */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard
          title="Всего тикетов"
          value={stats.total_tickets}
          icon={TicketIcon}
          color="bg-blue-600"
          subtitle="за последний месяц"
        />
        <StatCard
          title="Открытые тикеты"
          value={stats.open_tickets}
          icon={ExclamationTriangleIcon}
          color="bg-red-600"
          subtitle="требуют внимания"
        />
        <StatCard
          title="Время ответа"
          value={`${stats.avg_response_time}ч`}
          icon={ClockIcon}
          color="bg-yellow-600"
          subtitle="среднее время"
        />
        <StatCard
          title="Удовлетворенность"
          value={stats.satisfaction_score.toFixed(1)}
          icon={StarIcon}
          color="bg-green-600"
          subtitle="из 5.0"
        />
        <StatCard
          title="Активные чаты"
          value={stats.active_chats}
          icon={ChatBubbleLeftRightIcon}
          color="bg-purple-600"
          subtitle="в реальном времени"
        />
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-700">
        <nav className="flex space-x-8">
          {[
            { key: 'tickets', label: 'Тикеты', icon: TicketIcon },
            { key: 'chat', label: 'Live Chat', icon: ChatBubbleLeftRightIcon },
            { key: 'analytics', label: 'Аналитика', icon: StarIcon }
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

      {/* Тикеты */}
      {activeTab === 'tickets' && (
        <div className="space-y-4">
          {tickets.map((ticket) => (
            <motion.div
              key={ticket.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800 p-6 rounded-xl border border-gray-700"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4 flex-1">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${getPriorityColor(ticket.priority)}`}></div>
                    <TicketIcon className="w-5 h-5 text-gray-400" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-white">{ticket.subject}</h3>
                      <span className={`px-2 py-1 rounded text-xs border ${getStatusColor(ticket.status)}`}>
                        {ticket.status}
                      </span>
                      <span className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-xs">
                        {ticket.category}
                      </span>
                    </div>
                    
                    <p className="text-gray-400 text-sm mb-3">{ticket.description}</p>
                    
                    <div className="flex items-center space-x-6 text-sm text-gray-500">
                      <div className="flex items-center space-x-2">
                        <UserIcon className="w-4 h-4" />
                        <span>{ticket.user.name} ({ticket.user.subscription})</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <ClockIcon className="w-4 h-4" />
                        <span>{new Date(ticket.created_at).toLocaleDateString('ru-RU')}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <ChatBubbleLeftRightIcon className="w-4 h-4" />
                        <span>{ticket.messages_count} сообщений</span>
                      </div>
                      {ticket.satisfaction_rating && (
                        <div className="flex items-center space-x-2">
                          <StarIcon className="w-4 h-4 text-yellow-400" />
                          <span>{ticket.satisfaction_rating}/5</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setSelectedTicket(ticket)}
                    className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-white text-sm transition-colors"
                  >
                    Открыть
                  </button>
                  {ticket.status === 'open' && (
                    <button className="px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-white text-sm transition-colors">
                      Принять
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Live Chat */}
      {activeTab === 'chat' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {liveChats.map((chat) => (
            <motion.div
              key={chat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800 p-6 rounded-xl border border-gray-700"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    chat.status === 'active' ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'
                  }`}></div>
                  <h3 className="text-lg font-semibold text-white">{chat.user_name}</h3>
                </div>
                <span className={`px-2 py-1 rounded text-xs ${
                  chat.status === 'active' ? 'bg-green-900 text-green-200' : 'bg-yellow-900 text-yellow-200'
                }`}>
                  {chat.status}
                </span>
              </div>
              
              <div className="space-y-3 text-sm text-gray-400">
                <div className="flex justify-between">
                  <span>Длительность:</span>
                  <span className="text-white">{formatDuration(chat.duration)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Сообщений:</span>
                  <span className="text-white">{chat.messages_count}</span>
                </div>
                <div className="flex justify-between">
                  <span>Агент:</span>
                  <span className="text-white">{chat.agent || 'Не назначен'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Начат:</span>
                  <span className="text-white">{new Date(chat.started_at).toLocaleTimeString('ru-RU')}</span>
                </div>
              </div>
              
              <div className="flex space-x-2 mt-4">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded text-white text-sm transition-colors">
                  Присоединиться
                </button>
                {chat.status === 'waiting' && (
                  <button className="flex-1 bg-green-600 hover:bg-green-700 py-2 rounded text-white text-sm transition-colors">
                    Принять
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Аналитика */}
      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800 p-6 rounded-xl border border-gray-700"
          >
            <h3 className="text-xl font-semibold text-white mb-6">Распределение по категориям</h3>
            <div className="space-y-4">
              {[
                { category: 'Technical', count: 34, percentage: 42.5 },
                { category: 'Billing', count: 19, percentage: 23.8 },
                { category: 'General', count: 15, percentage: 18.7 },
                { category: 'Bug Reports', count: 8, percentage: 10.0 },
                { category: 'Feature Requests', count: 4, percentage: 5.0 }
              ].map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-300">{item.category}</span>
                    <span className="text-white font-medium">{item.count} ({item.percentage}%)</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${item.percentage}%` }}
                    />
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
            <h3 className="text-xl font-semibold text-white mb-6">Метрики качества</h3>
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-400 mb-2">{stats.satisfaction_score.toFixed(1)}</div>
                <div className="text-gray-400">Средняя оценка удовлетворенности</div>
                <div className="flex justify-center space-x-1 mt-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <StarIcon
                      key={star}
                      className={`w-5 h-5 ${
                        star <= Math.round(stats.satisfaction_score) ? 'text-yellow-400' : 'text-gray-600'
                      }`}
                    />
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-400">{stats.avg_response_time}ч</div>
                  <div className="text-sm text-gray-400">Среднее время ответа</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-400">94%</div>
                  <div className="text-sm text-gray-400">Решено в первом обращении</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
} 