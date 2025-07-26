'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  GlobeAltIcon,
  MapIcon,
  UsersIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  ClockIcon,
  LanguageIcon,
  WifiIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon
} from '@heroicons/react/24/outline';

interface CountryData {
  country: string;
  country_code: string;
  users: number;
  revenue: number;
  orders: number;
  avg_order_value: number;
  growth_rate: number;
  timezone: string;
  primary_language: string;
  coordinates: [number, number];
}

interface TimeZoneActivity {
  timezone: string;
  current_time: string;
  active_users: number;
  peak_hours: string[];
  activity_level: 'low' | 'medium' | 'high';
}

export default function GeographyPage() {
  const [countryData, setCountryData] = useState<CountryData[]>([]);
  const [timezoneActivity, setTimezoneActivity] = useState<TimeZoneActivity[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<CountryData | null>(null);
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);

  useEffect(() => {
    // Генерация данных по странам
    const generateCountryData = (): CountryData[] => {
      const countries = [
        { name: 'Россия', code: 'RU', coords: [37.6173, 55.7558], lang: 'ru', tz: 'Europe/Moscow' },
        { name: 'США', code: 'US', coords: [-74.0059, 40.7128], lang: 'en', tz: 'America/New_York' },
        { name: 'Германия', code: 'DE', coords: [13.4050, 52.5200], lang: 'de', tz: 'Europe/Berlin' },
        { name: 'Франция', code: 'FR', coords: [2.3522, 48.8566], lang: 'fr', tz: 'Europe/Paris' },
        { name: 'Великобритания', code: 'GB', coords: [-0.1276, 51.5074], lang: 'en', tz: 'Europe/London' },
        { name: 'Испания', code: 'ES', coords: [-3.7038, 40.4168], lang: 'es', tz: 'Europe/Madrid' },
        { name: 'Италия', code: 'IT', coords: [12.4964, 41.9028], lang: 'it', tz: 'Europe/Rome' },
        { name: 'Бразилия', code: 'BR', coords: [-43.1729, -22.9068], lang: 'pt', tz: 'America/Sao_Paulo' },
        { name: 'Индия', code: 'IN', coords: [77.2090, 28.6139], lang: 'en', tz: 'Asia/Kolkata' },
        { name: 'Китай', code: 'CN', coords: [116.4074, 39.9042], lang: 'zh', tz: 'Asia/Shanghai' },
        { name: 'Япония', code: 'JP', coords: [139.6917, 35.6895], lang: 'ja', tz: 'Asia/Tokyo' },
        { name: 'Австралия', code: 'AU', coords: [151.2093, -33.8688], lang: 'en', tz: 'Australia/Sydney' }
      ];

      return countries.map(country => {
        const users = Math.floor(Math.random() * 5000) + 100;
        const orders = Math.floor(users * (Math.random() * 0.5 + 0.1));
        const revenue = orders * (Math.floor(Math.random() * 3000) + 500);
        
        return {
          country: country.name,
          country_code: country.code,
          users,
          revenue,
          orders,
          avg_order_value: Math.floor(revenue / orders),
          growth_rate: (Math.random() - 0.5) * 50,
          timezone: country.tz,
          primary_language: country.lang,
          coordinates: country.coords as [number, number]
        };
      });
    };

    // Генерация активности по часовым поясам
    const generateTimezoneActivity = (): TimeZoneActivity[] => {
      const timezones = [
        'Europe/Moscow',
        'America/New_York',
        'Europe/London',
        'Asia/Tokyo',
        'Australia/Sydney',
        'America/Los_Angeles'
      ];

      return timezones.map(tz => ({
        timezone: tz,
        current_time: new Date().toLocaleTimeString('ru-RU', { timeZone: tz }),
        active_users: Math.floor(Math.random() * 1000) + 50,
        peak_hours: ['09:00', '14:00', '19:00'],
        activity_level: Math.random() > 0.6 ? 'high' : Math.random() > 0.3 ? 'medium' : 'low'
      }));
    };

    const data = generateCountryData();
    setCountryData(data);
    setTotalUsers(data.reduce((sum, country) => sum + country.users, 0));
    setTotalRevenue(data.reduce((sum, country) => sum + country.revenue, 0));
    setTimezoneActivity(generateTimezoneActivity());
  }, []);

  const getActivityColor = (level: string) => {
    switch (level) {
      case 'high':
        return 'bg-green-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'low':
        return 'bg-red-500';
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

  return (
    <div className="space-y-6">
      {/* Заголовок */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Geographic Intelligence</h1>
          <p className="text-gray-400 mt-1">Глобальная аналитика и региональная производительность</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <select className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white">
            <option value="7d">7 дней</option>
            <option value="30d">30 дней</option>
            <option value="90d">90 дней</option>
          </select>
        </div>
      </div>

      {/* Глобальная статистика */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Общее количество стран"
          value={countryData.length}
          icon={GlobeAltIcon}
          color="bg-blue-600"
          subtitle="активных регионов"
        />
        <StatCard
          title="Глобальные пользователи"
          value={totalUsers.toLocaleString()}
          icon={UsersIcon}
          color="bg-green-600"
          subtitle="по всему миру"
        />
        <StatCard
          title="Общий доход"
          value={`₽${totalRevenue.toLocaleString()}`}
          icon={CurrencyDollarIcon}
          color="bg-purple-600"
          subtitle="за выбранный период"
        />
        <StatCard
          title="Часовые пояса"
          value={timezoneActivity.length}
          icon={ClockIcon}
          color="bg-orange-600"
          subtitle="активных зон"
        />
      </div>

      {/* Карта мира (имитация) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 p-6 rounded-xl border border-gray-700"
      >
        <h3 className="text-xl font-semibold text-white mb-6">Глобальное распределение пользователей</h3>
        
        {/* Имитация карты мира с точками */}
        <div className="relative bg-gradient-to-b from-blue-900 to-gray-900 rounded-lg h-96 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">
              <GlobeAltIcon className="w-24 h-24 mx-auto mb-4 text-blue-400" />
              <p className="text-lg">Interactive World Map</p>
              <p className="text-sm text-gray-400">Здесь будет интерактивная карта с точками активности</p>
            </div>
          </div>
          
          {/* Точки на карте */}
          {countryData.slice(0, 8).map((country, index) => (
            <div
              key={country.country_code}
              className="absolute animate-pulse"
              style={{
                left: `${20 + (index % 4) * 20}%`,
                top: `${30 + Math.floor(index / 4) * 30}%`
              }}
            >
              <div 
                className="w-4 h-4 bg-blue-500 rounded-full cursor-pointer hover:bg-blue-400 transition-colors"
                onClick={() => setSelectedCountry(country)}
                title={`${country.country}: ${country.users} пользователей`}
              />
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-white whitespace-nowrap">
                {country.country}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Детальная таблица по странам */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 p-6 rounded-xl border border-gray-700"
      >
        <h3 className="text-xl font-semibold text-white mb-6">Производительность по странам</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left text-gray-300 pb-3">Страна</th>
                <th className="text-left text-gray-300 pb-3">Пользователи</th>
                <th className="text-left text-gray-300 pb-3">Доход</th>
                <th className="text-left text-gray-300 pb-3">Заказы</th>
                <th className="text-left text-gray-300 pb-3">AOV</th>
                <th className="text-left text-gray-300 pb-3">Рост</th>
                <th className="text-left text-gray-300 pb-3">Язык</th>
              </tr>
            </thead>
            <tbody>
              {countryData
                .sort((a, b) => b.revenue - a.revenue)
                .map((country, index) => (
                <tr key={country.country_code} className="border-b border-gray-700/50">
                  <td className="py-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-4 bg-gray-600 rounded flex items-center justify-center text-xs">
                        {country.country_code}
                      </div>
                      <span className="text-white font-medium">{country.country}</span>
                    </div>
                  </td>
                  <td className="py-3 text-white">{country.users.toLocaleString()}</td>
                  <td className="py-3 text-white">₽{country.revenue.toLocaleString()}</td>
                  <td className="py-3 text-white">{country.orders.toLocaleString()}</td>
                  <td className="py-3 text-white">₽{country.avg_order_value.toLocaleString()}</td>
                  <td className="py-3">
                    <div className={`flex items-center ${country.growth_rate >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {country.growth_rate >= 0 ? (
                        <ArrowTrendingUpIcon className="w-4 h-4 mr-1" />
                      ) : (
                        <ArrowTrendingDownIcon className="w-4 h-4 mr-1" />
                      )}
                      <span>{Math.abs(country.growth_rate).toFixed(1)}%</span>
                    </div>
                  </td>
                  <td className="py-3">
                    <span className="px-2 py-1 bg-gray-700 rounded text-xs text-gray-300">
                      {country.primary_language.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Активность по часовым поясам */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-800 p-6 rounded-xl border border-gray-700"
        >
          <h3 className="text-xl font-semibold text-white mb-6">Активность по часовым поясам</h3>
          
          <div className="space-y-4">
            {timezoneActivity.map((tz, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${getActivityColor(tz.activity_level)}`}></div>
                  <div>
                    <p className="text-white font-medium">{tz.timezone}</p>
                    <p className="text-sm text-gray-400">Текущее время: {tz.current_time}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-white font-bold">{tz.active_users}</p>
                  <p className="text-sm text-gray-400">активных пользователей</p>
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
          <h3 className="text-xl font-semibold text-white mb-6">Топ языки платформы</h3>
          
          <div className="space-y-4">
            {[
              { lang: 'Русский', code: 'ru', users: 5670, percentage: 42.1 },
              { lang: 'English', code: 'en', users: 4230, percentage: 31.4 },
              { lang: 'Deutsch', code: 'de', users: 1560, percentage: 11.6 },
              { lang: 'Français', code: 'fr', users: 980, percentage: 7.3 },
              { lang: 'Español', code: 'es', users: 780, percentage: 5.8 },
              { lang: 'Другие', code: 'xx', users: 240, percentage: 1.8 }
            ].map((lang, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <LanguageIcon className="w-5 h-5 text-gray-400" />
                    <span className="text-white">{lang.lang}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-white font-medium">{lang.users.toLocaleString()}</span>
                    <span className="text-sm text-gray-400 ml-2">{lang.percentage}%</span>
                  </div>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${lang.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Детали выбранной страны */}
      {selectedCountry && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-800 p-6 rounded-xl border border-gray-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-white">Детали: {selectedCountry.country}</h3>
            <button
              onClick={() => setSelectedCountry(null)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              ✕
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-700 p-4 rounded-lg">
              <UsersIcon className="w-8 h-8 text-blue-400 mb-2" />
              <p className="text-2xl font-bold text-white">{selectedCountry.users.toLocaleString()}</p>
              <p className="text-sm text-gray-400">Общее количество пользователей</p>
            </div>
            
            <div className="bg-gray-700 p-4 rounded-lg">
              <CurrencyDollarIcon className="w-8 h-8 text-green-400 mb-2" />
              <p className="text-2xl font-bold text-white">₽{selectedCountry.revenue.toLocaleString()}</p>
              <p className="text-sm text-gray-400">Общий доход</p>
            </div>
            
            <div className="bg-gray-700 p-4 rounded-lg">
              <ChartBarIcon className="w-8 h-8 text-purple-400 mb-2" />
              <p className="text-2xl font-bold text-white">₽{selectedCountry.avg_order_value.toLocaleString()}</p>
              <p className="text-sm text-gray-400">Средний чек</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
} 