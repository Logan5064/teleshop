'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  CogIcon,
  ServerIcon,
  ShieldCheckIcon,
  EnvelopeIcon,
  CurrencyDollarIcon,
  BellIcon,
  CircleStackIcon,
  CloudIcon,
  KeyIcon,
  UserGroupIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowPathIcon,
  DocumentDuplicateIcon
} from '@heroicons/react/24/outline';
import adminApi from '@/lib/admin/adminApi';

interface PlatformSettings {
  maintenance_mode: boolean;
  max_bots_per_user: number;
  subscription_plans: Array<{
    name: string;
    price: number;
    features: string[];
    limits: Record<string, number>;
  }>;
  email_settings: {
    smtp_enabled: boolean;
    notifications_enabled: boolean;
  };
  telegram_settings: {
    webhook_url: string;
    bot_token_validation: boolean;
  };
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<PlatformSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('general');
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Загрузка настроек
  useEffect(() => {
    const loadSettings = async () => {
      try {
        setLoading(true);
        const settingsData = await adminApi.getPlatformSettings();
        setSettings(settingsData);
      } catch (error) {
        console.error('Error loading settings:', error);
        
        // Мок данные для демонстрации
        setSettings({
          maintenance_mode: false,
          max_bots_per_user: 5,
          subscription_plans: [
            {
              name: 'Free',
              price: 0,
              features: ['1 бот', 'Базовая поддержка', '100 подписчиков'],
              limits: { bots: 1, subscribers: 100, products: 10 }
            },
            {
              name: 'Basic',
              price: 9.99,
              features: ['3 бота', 'Email поддержка', '1000 подписчиков', 'Аналитика'],
              limits: { bots: 3, subscribers: 1000, products: 100 }
            },
            {
              name: 'Pro',
              price: 29.99,
              features: ['10 ботов', 'Приоритетная поддержка', '10000 подписчиков', 'Расширенная аналитика', 'API доступ'],
              limits: { bots: 10, subscribers: 10000, products: 1000 }
            },
            {
              name: 'Enterprise',
              price: 99.99,
              features: ['Безлимитные боты', '24/7 поддержка', 'Безлимитные подписчики', 'Кастомизация', 'Белый лейбл'],
              limits: { bots: -1, subscribers: -1, products: -1 }
            }
          ],
          email_settings: {
            smtp_enabled: true,
            notifications_enabled: true
          },
          telegram_settings: {
            webhook_url: 'https://api.teleshop.com/webhook',
            bot_token_validation: true
          }
        });
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, []);

  const saveSettings = async () => {
    if (!settings) return;
    
    try {
      setSaving(true);
      await adminApi.updatePlatformSettings(settings);
      setNotification({ type: 'success', message: 'Настройки успешно сохранены' });
    } catch (error) {
      console.error('Error saving settings:', error);
      setNotification({ type: 'error', message: 'Ошибка при сохранении настроек' });
    } finally {
      setSaving(false);
    }
  };

  const updateSetting = (path: string, value: any) => {
    if (!settings) return;
    
    const keys = path.split('.');
    const newSettings = { ...settings };
    let current: any = newSettings;
    
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
    
    setSettings(newSettings);
  };

  const tabs = [
    { id: 'general', name: 'Общие', icon: CogIcon },
    { id: 'subscriptions', name: 'Подписки', icon: CurrencyDollarIcon },
    { id: 'email', name: 'Email', icon: EnvelopeIcon },
    { id: 'telegram', name: 'Telegram', icon: BellIcon },
    { id: 'security', name: 'Безопасность', icon: ShieldCheckIcon },
    { id: 'system', name: 'Система', icon: ServerIcon }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Загрузка настроек...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Настройки системы</h1>
          <p className="text-gray-400 mt-1">Управление конфигурацией SaaS платформы</p>
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={saveSettings}
            disabled={saving}
            className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors text-white"
          >
            {saving ? (
              <ArrowPathIcon className="w-5 h-5 animate-spin" />
            ) : (
              <CheckCircleIcon className="w-5 h-5" />
            )}
            <span>{saving ? 'Сохранение...' : 'Сохранить'}</span>
          </button>
        </div>
      </div>

      {/* Уведомления */}
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-lg border ${
            notification.type === 'success' 
              ? 'bg-green-900 border-green-700 text-green-200' 
              : 'bg-red-900 border-red-700 text-red-200'
          }`}
        >
          <div className="flex items-center space-x-2">
            {notification.type === 'success' ? (
              <CheckCircleIcon className="w-5 h-5" />
            ) : (
              <XCircleIcon className="w-5 h-5" />
            )}
            <span>{notification.message}</span>
            <button
              onClick={() => setNotification(null)}
              className="ml-auto text-current hover:opacity-75"
            >
              <XCircleIcon className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Навигация по вкладкам */}
        <div className="lg:col-span-1">
          <nav className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Контент вкладок */}
        <div className="lg:col-span-3">
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            {/* Общие настройки */}
            {activeTab === 'general' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-white mb-4">Общие настройки</h2>
                
                {/* Режим обслуживания */}
                <div className="bg-gray-700 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-white">Режим обслуживания</h3>
                      <p className="text-gray-400 text-sm">
                        Временно отключить доступ к платформе для пользователей
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings?.maintenance_mode || false}
                        onChange={(e) => updateSetting('maintenance_mode', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                    </label>
                  </div>
                  {settings?.maintenance_mode && (
                    <div className="mt-4 p-3 bg-yellow-900 border border-yellow-700 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <ExclamationTriangleIcon className="w-5 h-5 text-yellow-400" />
                        <span className="text-yellow-200 text-sm">
                          Платформа находится в режиме обслуживания
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Лимиты */}
                <div className="bg-gray-700 rounded-lg p-4">
                  <h3 className="text-lg font-medium text-white mb-4">Лимиты платформы</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Максимальное количество ботов на пользователя
                      </label>
                      <input
                        type="number"
                        value={settings?.max_bots_per_user || 5}
                        onChange={(e) => updateSetting('max_bots_per_user', parseInt(e.target.value))}
                        className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Подписки */}
            {activeTab === 'subscriptions' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-white mb-4">Тарифные планы</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {settings?.subscription_plans.map((plan, index) => (
                    <div key={plan.name} className="bg-gray-700 rounded-lg p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-medium text-white">{plan.name}</h3>
                        <span className="text-2xl font-bold text-purple-400">
                          ${plan.price}
                          <span className="text-sm text-gray-400">/мес</span>
                        </span>
                      </div>
                      
                      <div className="space-y-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-1">Цена</label>
                          <input
                            type="number"
                            step="0.01"
                            value={plan.price}
                            onChange={(e) => {
                              const newPlans = [...(settings?.subscription_plans || [])];
                              newPlans[index].price = parseFloat(e.target.value);
                              updateSetting('subscription_plans', newPlans);
                            }}
                            className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-1">Лимит ботов</label>
                          <input
                            type="number"
                            value={plan.limits.bots === -1 ? '' : plan.limits.bots}
                            placeholder="Безлимит"
                            onChange={(e) => {
                              const newPlans = [...(settings?.subscription_plans || [])];
                              newPlans[index].limits.bots = e.target.value === '' ? -1 : parseInt(e.target.value);
                              updateSetting('subscription_plans', newPlans);
                            }}
                            className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-1">Особенности</label>
                          <div className="space-y-1">
                            {plan.features.map((feature, fIndex) => (
                              <div key={fIndex} className="text-sm text-gray-300">
                                • {feature}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Email настройки */}
            {activeTab === 'email' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-white mb-4">Настройки Email</h2>
                
                <div className="bg-gray-700 rounded-lg p-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-medium text-white">SMTP сервер</h3>
                        <p className="text-gray-400 text-sm">Включить отправку email уведомлений</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings?.email_settings.smtp_enabled || false}
                          onChange={(e) => updateSetting('email_settings.smtp_enabled', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-medium text-white">Уведомления</h3>
                        <p className="text-gray-400 text-sm">Автоматические email уведомления</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings?.email_settings.notifications_enabled || false}
                          onChange={(e) => updateSetting('email_settings.notifications_enabled', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Telegram настройки */}
            {activeTab === 'telegram' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-white mb-4">Настройки Telegram</h2>
                
                <div className="bg-gray-700 rounded-lg p-4">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Webhook URL</label>
                      <div className="flex space-x-2">
                        <input
                          type="url"
                          value={settings?.telegram_settings.webhook_url || ''}
                          onChange={(e) => updateSetting('telegram_settings.webhook_url', e.target.value)}
                          className="flex-1 px-3 py-2 bg-gray-600 border border-gray-500 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                        <button className="px-3 py-2 bg-gray-600 hover:bg-gray-500 rounded-lg transition-colors text-gray-300">
                          <DocumentDuplicateIcon className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-medium text-white">Валидация токенов ботов</h3>
                        <p className="text-gray-400 text-sm">Проверять токены ботов при создании</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings?.telegram_settings.bot_token_validation || false}
                          onChange={(e) => updateSetting('telegram_settings.bot_token_validation', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Безопасность */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-white mb-4">Настройки безопасности</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-700 rounded-lg p-4">
                    <h3 className="text-lg font-medium text-white mb-3">Аутентификация</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">2FA обязательная</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" />
                          <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                        </label>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">Логирование входов</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" defaultChecked className="sr-only peer" />
                          <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-700 rounded-lg p-4">
                    <h3 className="text-lg font-medium text-white mb-3">API безопасность</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">Rate limiting</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" defaultChecked className="sr-only peer" />
                          <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                        </label>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">IP белый список</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" />
                          <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Система */}
            {activeTab === 'system' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-white mb-4">Системные настройки</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-700 rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-4">
                      <CircleStackIcon className="w-8 h-8 text-blue-400" />
                      <div>
                        <h3 className="text-lg font-medium text-white">База данных</h3>
                        <p className="text-gray-400 text-sm">PostgreSQL</p>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Размер:</span>
                        <span className="text-white">2.4 GB</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Соединения:</span>
                        <span className="text-white">23/100</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Последний бэкап:</span>
                        <span className="text-white">2 часа назад</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-700 rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-4">
                      <CloudIcon className="w-8 h-8 text-green-400" />
                      <div>
                        <h3 className="text-lg font-medium text-white">Хранилище</h3>
                        <p className="text-gray-400 text-sm">Cloud Storage</p>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Использовано:</span>
                        <span className="text-white">45.2 GB</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Доступно:</span>
                        <span className="text-white">454.8 GB</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Резервные копии:</span>
                        <span className="text-white">12 файлов</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-700 rounded-lg p-4">
                  <h3 className="text-lg font-medium text-white mb-4">Действия системы</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button className="flex items-center justify-center space-x-2 p-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors text-white">
                      <DocumentDuplicateIcon className="w-5 h-5" />
                      <span>Создать бэкап</span>
                    </button>
                    <button className="flex items-center justify-center space-x-2 p-3 bg-yellow-600 hover:bg-yellow-700 rounded-lg transition-colors text-white">
                      <ArrowPathIcon className="w-5 h-5" />
                      <span>Перезапустить сервисы</span>
                    </button>
                    <button className="flex items-center justify-center space-x-2 p-3 bg-green-600 hover:bg-green-700 rounded-lg transition-colors text-white">
                      <CheckCircleIcon className="w-5 h-5" />
                      <span>Проверить здоровье</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 