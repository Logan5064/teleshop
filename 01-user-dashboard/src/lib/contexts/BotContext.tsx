'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Bot, botsApi } from '@/services/bots';

interface BotContextType {
  selectedBot: Bot | null;
  setSelectedBot: (bot: Bot | null) => void;
  loading: boolean;
}

const BotContext = createContext<BotContextType | undefined>(undefined);

export function BotProvider({ children }: { children: ReactNode }) {
  const [selectedBot, setSelectedBot] = useState<Bot | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Загружаем первого бота при инициализации
    fetchFirstBot();
  }, []);

  const fetchFirstBot = async () => {
    try {
      console.log('🤖 BotContext: НАЧИНАЕМ загрузку ботов...')
      
      // Используем тот же API что и дашборд
      const bots = await botsApi.getAll();
      
      console.log('✅ BotContext: Боты загружены:', bots)
      if (bots.length > 0) {
        console.log('🎯 BotContext: Устанавливаем первый бот:', bots[0])
        setSelectedBot(bots[0]);
        console.log('✅ BotContext: Первый бот установлен успешно!')
      } else {
        console.warn('⚠️ BotContext: У пользователя нет ботов')
      }
    } catch (error: any) {
      console.error('❌ BotContext: Исключение при загрузке ботов:', error);
      console.error('❌ BotContext: Статус ошибки:', error.response?.status);
      console.error('❌ BotContext: Данные ошибки:', error.response?.data);
    } finally {
      console.log('🏁 BotContext: Завершаем загрузку ботов (loading = false)')
      setLoading(false);
    }
  };

  return (
    <BotContext.Provider value={{ selectedBot, setSelectedBot, loading }}>
      {children}
    </BotContext.Provider>
  );
}

export function useBot() {
  const context = useContext(BotContext);
  if (context === undefined) {
    throw new Error('useBot must be used within a BotProvider');
  }
  return context;
} 
