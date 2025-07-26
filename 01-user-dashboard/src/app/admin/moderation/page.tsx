'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  EyeIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  PhotoIcon,
  DocumentTextIcon,
  UserIcon,
  ShoppingBagIcon,
  CpuChipIcon,
  FlagIcon
} from '@heroicons/react/24/outline';

interface ModerationItem {
  id: string;
  type: 'shop' | 'product' | 'user_report' | 'content';
  title: string;
  description: string;
  content: {
    text?: string;
    images?: string[];
    metadata?: any;
  };
  reporter?: {
    user_id: string;
    reason: string;
  };
  ai_score: number;
  ai_flags: string[];
  status: 'pending' | 'approved' | 'rejected' | 'flagged';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  submitted_at: string;
  reviewed_at?: string;
  reviewer?: string;
}

interface AIModeration {
  total_scanned: number;
  auto_approved: number;
  flagged_for_review: number;
  blocked: number;
  accuracy_rate: number;
}

export default function ModerationPage() {
  const [items, setItems] = useState<ModerationItem[]>([]);
  const [aiStats, setAiStats] = useState<AIModeration>({
    total_scanned: 0,
    auto_approved: 0,
    flagged_for_review: 0,
    blocked: 0,
    accuracy_rate: 0
  });
  const [filter, setFilter] = useState<'all' | 'pending' | 'flagged'>('pending');
  const [selectedItem, setSelectedItem] = useState<ModerationItem | null>(null);

  useEffect(() => {
    // Генерация элементов для модерации
    const generateModerationItems = (): ModerationItem[] => {
      const items = [
        {
          type: 'shop' as const,
          title: 'Магазин "Электроника Plus"',
          description: 'Новый магазин требует проверки перед публикацией',
          ai_flags: ['suspicious_keywords', 'new_seller'],
          reason: 'Подозрительные ключевые слова в описании'
        },
        {
          type: 'product' as const,
          title: 'iPhone 15 Pro - 50% скидка',
          description: 'Товар с подозрительно низкой ценой',
          ai_flags: ['price_anomaly', 'counterfeit_risk'],
          reason: 'Цена значительно ниже рыночной'
        },
        {
          type: 'user_report' as const,
          title: 'Жалоба на продавца',
          description: 'Пользователь сообщает о мошенничестве',
          ai_flags: ['manual_report'],
          reason: 'Жалоба пользователя на качество товара'
        },
        {
          type: 'content' as const,
          title: 'Неподобающее описание товара',
          description: 'AI обнаружил неподобающий контент',
          ai_flags: ['inappropriate_content', 'adult_content'],
          reason: 'Неподобающий контент в описании'
        },
        {
          type: 'shop' as const,
          title: 'Магазин "Лекарства онлайн"',
          description: 'Возможная продажа запрещенных товаров',
          ai_flags: ['restricted_category', 'legal_compliance'],
          reason: 'Продажа товаров, требующих лицензии'
        }
      ];

      return items.map((item, index) => ({
        id: `mod_${index + 1}`,
        type: item.type,
        title: item.title,
        description: item.description,
        content: {
          text: `Подробное описание: ${item.description}`,
          images: Math.random() > 0.5 ? [`https://example.com/image${index}.jpg`] : undefined,
          metadata: { seller_id: `user_${Math.floor(Math.random() * 1000)}` }
        },
        reporter: item.type === 'user_report' ? {
          user_id: `user_${Math.floor(Math.random() * 1000)}`,
          reason: item.reason
        } : undefined,
        ai_score: Math.floor(Math.random() * 40) + 60,
        ai_flags: item.ai_flags,
        status: ['pending', 'flagged'][Math.floor(Math.random() * 2)] as any,
        priority: ['medium', 'high', 'urgent'][Math.floor(Math.random() * 3)] as any,
        submitted_at: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString(),
        reviewed_at: undefined,
        reviewer: undefined
      }));
    };

    const moderationItems = generateModerationItems();
    setItems(moderationItems);

    // Генерация статистики AI
    setAiStats({
      total_scanned: 15643,
      auto_approved: 12890,
      flagged_for_review: 2156,
      blocked: 597,
      accuracy_rate: 94.2
    });
  }, []);

  const filteredItems = items.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'pending') return item.status === 'pending';
    if (filter === 'flagged') return item.status === 'flagged';
    return true;
  });

  const handleApprove = (itemId: string) => {
    setItems(prev => prev.map(item => 
      item.id === itemId 
        ? { ...item, status: 'approved' as const, reviewed_at: new Date().toISOString(), reviewer: 'admin' }
        : item
    ));
  };

  const handleReject = (itemId: string) => {
    setItems(prev => prev.map(item => 
      item.id === itemId 
        ? { ...item, status: 'rejected' as const, reviewed_at: new Date().toISOString(), reviewer: 'admin' }
        : item
    ));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'shop':
        return <ShoppingBagIcon className="w-5 h-5 text-blue-400" />;
      case 'product':
        return <PhotoIcon className="w-5 h-5 text-green-400" />;
      case 'user_report':
        return <FlagIcon className="w-5 h-5 text-red-400" />;
      case 'content':
        return <DocumentTextIcon className="w-5 h-5 text-purple-400" />;
      default:
        return <ExclamationTriangleIcon className="w-5 h-5 text-gray-400" />;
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
          <h1 className="text-3xl font-bold text-white">Content Moderation</h1>
          <p className="text-gray-400 mt-1">AI-powered контент модерация и проверка</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
          >
            <option value="all">Все элементы</option>
            <option value="pending">На рассмотрении</option>
            <option value="flagged">Отмеченные</option>
          </select>
          <button className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg text-white transition-colors">
            Настройки AI
          </button>
        </div>
      </div>

      {/* AI Статистика */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard
          title="Проверено AI"
          value={aiStats.total_scanned.toLocaleString()}
          icon={CpuChipIcon}
          color="bg-blue-600"
          subtitle="за последние 24ч"
        />
        <StatCard
          title="Автоодобрено"
          value={aiStats.auto_approved.toLocaleString()}
          icon={CheckCircleIcon}
          color="bg-green-600"
          subtitle={`${((aiStats.auto_approved / aiStats.total_scanned) * 100).toFixed(1)}%`}
        />
        <StatCard
          title="На проверке"
          value={aiStats.flagged_for_review.toLocaleString()}
          icon={ClockIcon}
          color="bg-yellow-600"
          subtitle="требует внимания"
        />
        <StatCard
          title="Заблокировано"
          value={aiStats.blocked.toLocaleString()}
          icon={XCircleIcon}
          color="bg-red-600"
          subtitle="нарушений"
        />
        <StatCard
          title="Точность AI"
          value={`${aiStats.accuracy_rate}%`}
          icon={ShieldCheckIcon}
          color="bg-purple-600"
          subtitle="за неделю"
        />
      </div>

      {/* Очередь модерации */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 p-6 rounded-xl border border-gray-700"
      >
        <h3 className="text-xl font-semibold text-white mb-6">
          Очередь модерации ({filteredItems.length})
        </h3>

        <div className="space-y-4">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-start justify-between p-4 bg-gray-700 rounded-lg border border-gray-600"
            >
              <div className="flex items-start space-x-4 flex-1">
                {getTypeIcon(item.type)}
                
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="text-white font-medium">{item.title}</h4>
                    <span className={`px-2 py-1 rounded text-xs border ${getPriorityColor(item.priority)}`}>
                      {item.priority}
                    </span>
                  </div>
                  
                  <p className="text-gray-400 text-sm mb-2">{item.description}</p>
                  
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>AI Score: {item.ai_score}%</span>
                    <span>Отправлено: {new Date(item.submitted_at).toLocaleString('ru-RU')}</span>
                  </div>
                  
                  {/* AI Флаги */}
                  <div className="flex flex-wrap gap-2 mt-2">
                    {item.ai_flags.map((flag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-orange-900 text-orange-200 rounded text-xs border border-orange-700"
                      >
                        {flag.replace('_', ' ')}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 ml-4">
                <button
                  onClick={() => setSelectedItem(item)}
                  className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                  title="Подробнее"
                >
                  <EyeIcon className="w-4 h-4 text-white" />
                </button>
                <button
                  onClick={() => handleApprove(item.id)}
                  className="p-2 bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
                  title="Одобрить"
                >
                  <CheckCircleIcon className="w-4 h-4 text-white" />
                </button>
                <button
                  onClick={() => handleReject(item.id)}
                  className="p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                  title="Отклонить"
                >
                  <XCircleIcon className="w-4 h-4 text-white" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Модальное окно деталей */}
      {selectedItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedItem(null)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gray-800 rounded-xl p-6 max-w-2xl w-full max-h-96 overflow-y-auto border border-gray-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white">{selectedItem.title}</h3>
              <button
                onClick={() => setSelectedItem(null)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-gray-300 mb-2">Описание</h4>
                <p className="text-gray-400">{selectedItem.description}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-gray-300 mb-2">Контент</h4>
                <p className="text-gray-400">{selectedItem.content.text}</p>
              </div>
              
              {selectedItem.content.images && (
                <div>
                  <h4 className="text-sm font-medium text-gray-300 mb-2">Изображения</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedItem.content.images.map((img, index) => (
                      <div key={index} className="bg-gray-700 p-4 rounded-lg text-center">
                        <PhotoIcon className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                        <p className="text-xs text-gray-500">Изображение {index + 1}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {selectedItem.reporter && (
                <div>
                  <h4 className="text-sm font-medium text-gray-300 mb-2">Информация о жалобе</h4>
                  <p className="text-gray-400">
                    Пользователь: {selectedItem.reporter.user_id}<br/>
                    Причина: {selectedItem.reporter.reason}
                  </p>
                </div>
              )}
            </div>
            
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => {
                  handleReject(selectedItem.id);
                  setSelectedItem(null);
                }}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white transition-colors"
              >
                Отклонить
              </button>
              <button
                onClick={() => {
                  handleApprove(selectedItem.id);
                  setSelectedItem(null);
                }}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-white transition-colors"
              >
                Одобрить
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
} 