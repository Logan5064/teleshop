'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  UserGroupIcon,
  CurrencyDollarIcon,
  GiftIcon,
  ChartBarIcon,
  LinkIcon,
  ShareIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  StarIcon,
  CheckCircleIcon,
  ClockIcon,
  CreditCardIcon
} from '@heroicons/react/24/outline';

interface Partner {
  id: string;
  name: string;
  email: string;
  type: 'individual' | 'company' | 'influencer';
  status: 'active' | 'pending' | 'suspended';
  joined_at: string;
  referrals_count: number;
  conversions_count: number;
  total_earnings: number;
  pending_earnings: number;
  conversion_rate: number;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  last_payout: string;
}

interface Referral {
  id: string;
  partner_id: string;
  referred_user: string;
  status: 'pending' | 'converted' | 'cancelled';
  signup_date: string;
  conversion_date?: string;
  commission: number;
  subscription_plan: string;
}

interface PromoCode {
  id: string;
  code: string;
  partner_id: string;
  discount_percentage: number;
  usage_count: number;
  usage_limit?: number;
  expires_at?: string;
  is_active: boolean;
}

interface PartnerStats {
  total_partners: number;
  active_partners: number;
  total_referrals: number;
  total_commissions: number;
  avg_conversion_rate: number;
}

export default function PartnersPage() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [promoCodes, setPromoCodes] = useState<PromoCode[]>([]);
  const [stats, setStats] = useState<PartnerStats>({
    total_partners: 0,
    active_partners: 0,
    total_referrals: 0,
    total_commissions: 0,
    avg_conversion_rate: 0
  });
  const [activeTab, setActiveTab] = useState<'partners' | 'referrals' | 'promo' | 'payouts'>('partners');

  useEffect(() => {
    // Генерация партнеров
    const generatePartners = (): Partner[] => {
      const names = [
        'Алексей Иванов',
        'ТехБлогер',
        'Маркетинг Агентство',
        'Анна Петрова',
        'IT Консультант',
        'Бизнес Гуру',
        'Стартап Инкубатор',
        'Влад Козлов'
      ];

      const tiers = ['bronze', 'silver', 'gold', 'platinum'] as const;
      const types = ['individual', 'company', 'influencer'] as const;
      const statuses = ['active', 'pending', 'suspended'] as const;

      return names.map((name, index) => {
        const referrals = Math.floor(Math.random() * 200) + 10;
        const conversions = Math.floor(referrals * (Math.random() * 0.3 + 0.1));
        
        return {
          id: `partner_${index + 1}`,
          name,
          email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
          type: types[Math.floor(Math.random() * types.length)],
          status: statuses[Math.floor(Math.random() * statuses.length)],
          joined_at: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
          referrals_count: referrals,
          conversions_count: conversions,
          total_earnings: conversions * (Math.floor(Math.random() * 2000) + 500),
          pending_earnings: Math.floor(Math.random() * 5000),
          conversion_rate: (conversions / referrals) * 100,
          tier: tiers[Math.floor(Math.random() * tiers.length)],
          last_payout: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
        };
      });
    };

    // Генерация рефералов
    const generateReferrals = (): Referral[] => {
      return Array.from({ length: 20 }, (_, index) => ({
        id: `referral_${index + 1}`,
        partner_id: `partner_${Math.floor(Math.random() * 8) + 1}`,
        referred_user: `user_${Math.floor(Math.random() * 1000)}`,
        status: ['pending', 'converted', 'cancelled'][Math.floor(Math.random() * 3)] as any,
        signup_date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        conversion_date: Math.random() > 0.5 ? new Date(Date.now() - Math.random() * 20 * 24 * 60 * 60 * 1000).toISOString() : undefined,
        commission: Math.floor(Math.random() * 1000) + 200,
        subscription_plan: ['basic', 'pro', 'enterprise'][Math.floor(Math.random() * 3)]
      }));
    };

    // Генерация промокодов
    const generatePromoCodes = (): PromoCode[] => {
      const codes = ['PARTNER10', 'SAVE20', 'SPECIAL15', 'DISCOUNT25', 'PROMO30'];
      
      return codes.map((code, index) => ({
        id: `promo_${index + 1}`,
        code,
        partner_id: `partner_${Math.floor(Math.random() * 8) + 1}`,
        discount_percentage: parseInt(code.match(/\d+/)?.[0] || '10'),
        usage_count: Math.floor(Math.random() * 100),
        usage_limit: Math.random() > 0.5 ? Math.floor(Math.random() * 200) + 100 : undefined,
        expires_at: Math.random() > 0.5 ? new Date(Date.now() + Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString() : undefined,
        is_active: Math.random() > 0.2
      }));
    };

    const partnersData = generatePartners();
    const referralsData = generateReferrals();
    const promoData = generatePromoCodes();

    setPartners(partnersData);
    setReferrals(referralsData);
    setPromoCodes(promoData);

    setStats({
      total_partners: partnersData.length,
      active_partners: partnersData.filter(p => p.status === 'active').length,
      total_referrals: partnersData.reduce((sum, p) => sum + p.referrals_count, 0),
      total_commissions: partnersData.reduce((sum, p) => sum + p.total_earnings, 0),
      avg_conversion_rate: partnersData.reduce((sum, p) => sum + p.conversion_rate, 0) / partnersData.length
    });
  }, []);

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'platinum':
        return 'bg-purple-600';
      case 'gold':
        return 'bg-yellow-600';
      case 'silver':
        return 'bg-gray-500';
      case 'bronze':
        return 'bg-orange-600';
      default:
        return 'bg-gray-600';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-900 text-green-200 border-green-700';
      case 'pending':
        return 'bg-yellow-900 text-yellow-200 border-yellow-700';
      case 'suspended':
        return 'bg-red-900 text-red-200 border-red-700';
      default:
        return 'bg-gray-900 text-gray-200 border-gray-700';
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
          <h1 className="text-3xl font-bold text-white">Partner & Affiliate Program</h1>
          <p className="text-gray-400 mt-1">Управление партнерской программой и комиссиями</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg text-white transition-colors">
            + Новый партнер
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-white transition-colors">
            + Промокод
          </button>
        </div>
      </div>

      {/* Статистика */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard
          title="Всего партнеров"
          value={stats.total_partners}
          icon={UserGroupIcon}
          color="bg-blue-600"
          subtitle="в программе"
        />
        <StatCard
          title="Активные партнеры"
          value={stats.active_partners}
          icon={CheckCircleIcon}
          color="bg-green-600"
          subtitle="работают сейчас"
        />
        <StatCard
          title="Общие рефералы"
          value={stats.total_referrals.toLocaleString()}
          icon={ShareIcon}
          color="bg-purple-600"
          subtitle="приведенных пользователей"
        />
        <StatCard
          title="Выплачено комиссий"
          value={`₽${stats.total_commissions.toLocaleString()}`}
          icon={CurrencyDollarIcon}
          color="bg-yellow-600"
          subtitle="всего"
        />
        <StatCard
          title="Средняя конверсия"
          value={`${stats.avg_conversion_rate.toFixed(1)}%`}
          icon={ChartBarIcon}
          color="bg-orange-600"
          subtitle="по программе"
        />
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-700">
        <nav className="flex space-x-8">
          {[
            { key: 'partners', label: 'Партнеры', icon: UserGroupIcon },
            { key: 'referrals', label: 'Рефералы', icon: ShareIcon },
            { key: 'promo', label: 'Промокоды', icon: GiftIcon },
            { key: 'payouts', label: 'Выплаты', icon: CreditCardIcon }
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

      {/* Партнеры */}
      {activeTab === 'partners' && (
        <div className="space-y-4">
          {partners.map((partner) => (
            <motion.div
              key={partner.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800 p-6 rounded-xl border border-gray-700"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-lg ${getTierColor(partner.tier)} flex items-center justify-center`}>
                    <UserGroupIcon className="w-6 h-6 text-white" />
                  </div>
                  
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-white">{partner.name}</h3>
                      <span className={`px-2 py-1 rounded text-xs border ${getStatusColor(partner.status)}`}>
                        {partner.status}
                      </span>
                      <span className={`px-2 py-1 rounded text-xs text-white ${getTierColor(partner.tier)}`}>
                        {partner.tier}
                      </span>
                    </div>
                    
                    <p className="text-sm text-gray-400 mb-2">{partner.email} • {partner.type}</p>
                    <p className="text-xs text-gray-500">
                      Присоединился: {new Date(partner.joined_at).toLocaleDateString('ru-RU')}
                    </p>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-400">₽{partner.total_earnings.toLocaleString()}</p>
                  <p className="text-sm text-gray-400">общий доход</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-700 p-3 rounded-lg text-center">
                  <p className="text-sm text-gray-400">Рефералы</p>
                  <p className="text-lg font-bold text-white">{partner.referrals_count}</p>
                </div>
                <div className="bg-gray-700 p-3 rounded-lg text-center">
                  <p className="text-sm text-gray-400">Конверсии</p>
                  <p className="text-lg font-bold text-blue-400">{partner.conversions_count}</p>
                </div>
                <div className="bg-gray-700 p-3 rounded-lg text-center">
                  <p className="text-sm text-gray-400">Конверсия %</p>
                  <p className="text-lg font-bold text-purple-400">{partner.conversion_rate.toFixed(1)}%</p>
                </div>
                <div className="bg-gray-700 p-3 rounded-lg text-center">
                  <p className="text-sm text-gray-400">К выплате</p>
                  <p className="text-lg font-bold text-yellow-400">₽{partner.pending_earnings.toLocaleString()}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Рефералы */}
      {activeTab === 'referrals' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-800 p-6 rounded-xl border border-gray-700"
        >
          <h3 className="text-xl font-semibold text-white mb-6">Последние рефералы</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left text-gray-300 pb-3">Партнер</th>
                  <th className="text-left text-gray-300 pb-3">Пользователь</th>
                  <th className="text-left text-gray-300 pb-3">План</th>
                  <th className="text-left text-gray-300 pb-3">Статус</th>
                  <th className="text-left text-gray-300 pb-3">Комиссия</th>
                  <th className="text-left text-gray-300 pb-3">Дата регистрации</th>
                </tr>
              </thead>
              <tbody>
                {referrals.map((referral, index) => (
                  <tr key={index} className="border-b border-gray-700/50">
                    <td className="py-3 text-white">{referral.partner_id}</td>
                    <td className="py-3 text-white">{referral.referred_user}</td>
                    <td className="py-3">
                      <span className="px-2 py-1 bg-blue-900 text-blue-200 rounded text-xs">
                        {referral.subscription_plan}
                      </span>
                    </td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded text-xs ${
                        referral.status === 'converted' ? 'bg-green-900 text-green-200' :
                        referral.status === 'pending' ? 'bg-yellow-900 text-yellow-200' :
                        'bg-red-900 text-red-200'
                      }`}>
                        {referral.status}
                      </span>
                    </td>
                    <td className="py-3 text-white">₽{referral.commission.toLocaleString()}</td>
                    <td className="py-3 text-white">
                      {new Date(referral.signup_date).toLocaleDateString('ru-RU')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {/* Промокоды */}
      {activeTab === 'promo' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {promoCodes.map((promo) => (
            <motion.div
              key={promo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800 p-6 rounded-xl border border-gray-700"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <GiftIcon className="w-6 h-6 text-purple-400" />
                  <div>
                    <h3 className="text-lg font-semibold text-white">{promo.code}</h3>
                    <p className="text-sm text-gray-400">{promo.discount_percentage}% скидка</p>
                  </div>
                </div>
                
                <div className={`w-3 h-3 rounded-full ${promo.is_active ? 'bg-green-500' : 'bg-gray-500'}`}></div>
              </div>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Использований:</span>
                  <span className="text-white">
                    {promo.usage_count}{promo.usage_limit ? ` / ${promo.usage_limit}` : ''}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-400">Партнер:</span>
                  <span className="text-white">{promo.partner_id}</span>
                </div>
                
                {promo.expires_at && (
                  <div className="flex justify-between">
                    <span className="text-gray-400">Истекает:</span>
                    <span className="text-white">
                      {new Date(promo.expires_at).toLocaleDateString('ru-RU')}
                    </span>
                  </div>
                )}
              </div>
              
              <div className="flex space-x-2 mt-4">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded text-white text-sm transition-colors">
                  Редактировать
                </button>
                <button className={`flex-1 py-2 rounded text-white text-sm transition-colors ${
                  promo.is_active ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'
                }`}>
                  {promo.is_active ? 'Деактивировать' : 'Активировать'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Выплаты */}
      {activeTab === 'payouts' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-800 p-6 rounded-xl border border-gray-700"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">Выплаты партнерам</h3>
            <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-white transition-colors">
              Массовая выплата
            </button>
          </div>
          
          <div className="space-y-4">
            {partners.filter(p => p.pending_earnings > 0).map((partner) => (
              <div key={partner.id} className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-lg ${getTierColor(partner.tier)} flex items-center justify-center`}>
                    <UserGroupIcon className="w-5 h-5 text-white" />
                  </div>
                  
                  <div>
                    <h4 className="text-white font-medium">{partner.name}</h4>
                    <p className="text-sm text-gray-400">
                      Последняя выплата: {new Date(partner.last_payout).toLocaleDateString('ru-RU')}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-xl font-bold text-green-400">₽{partner.pending_earnings.toLocaleString()}</p>
                    <p className="text-sm text-gray-400">к выплате</p>
                  </div>
                  
                  <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-white text-sm transition-colors">
                    Выплатить
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
} 