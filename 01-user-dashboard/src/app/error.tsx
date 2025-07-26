'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  HomeIcon,
  ArrowPathIcon,
  ExclamationCircleIcon,
  BugAntIcon,
  ClockIcon,
  ServerIcon
} from '@heroicons/react/24/outline';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  const glitchVariants = {
    animate: {
      x: [-2, 2, -2],
      transition: {
        duration: 0.3,
        repeat: Infinity,
        repeatType: 'reverse' as const
      }
    }
  };

  // Определяем тип ошибки
  const getErrorInfo = () => {
    const errorMessage = error.message.toLowerCase();
    
    if (errorMessage.includes('network') || errorMessage.includes('fetch')) {
      return {
        title: 'Ошибка сети',
        description: 'Не удалось подключиться к серверу. Проверьте подключение к интернету.',
        icon: ServerIcon,
        color: 'from-red-500 to-orange-500'
      };
    } else if (errorMessage.includes('timeout')) {
      return {
        title: 'Превышено время ожидания',
        description: 'Сервер не отвечает. Попробуйте еще раз через несколько минут.',
        icon: ClockIcon,
        color: 'from-yellow-500 to-red-500'
      };
    } else {
      return {
        title: 'Внутренняя ошибка',
        description: 'Что-то пошло не так. Мы уже работаем над исправлением.',
        icon: BugAntIcon,
        color: 'from-purple-500 to-red-500'
      };
    }
  };

  const errorInfo = getErrorInfo();
  const ErrorIcon = errorInfo.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-red-50/30 to-orange-100/20 flex items-center justify-center p-4">
      <motion.div
        className="max-w-2xl w-full text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Анимированная иконка */}
        <motion.div
          variants={itemVariants}
          className="mb-8 flex justify-center"
        >
          <div className="relative">
            <div className={`w-32 h-32 bg-gradient-to-br ${errorInfo.color} rounded-3xl flex items-center justify-center shadow-2xl`}>
              <ErrorIcon className="w-16 h-16 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center shadow-lg">
              <ExclamationCircleIcon className="w-5 h-5 text-white" />
            </div>
          </div>
        </motion.div>

        {/* Заголовок с глитч эффектом */}
        <motion.div variants={itemVariants} className="mb-6">
          <motion.h1
            className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600 mb-4"
            variants={glitchVariants}
            animate="animate"
          >
            ERROR
          </motion.h1>
          <h2 className="text-3xl font-semibold text-gray-800 mb-2">
            {errorInfo.title}
          </h2>
          <p className="text-lg text-gray-600 max-w-md mx-auto">
            {errorInfo.description}
          </p>
        </motion.div>

        {/* Техническая информация */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
            <div className="text-left">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Техническая информация:</h3>
              <div className="bg-gray-100 rounded-lg p-4 text-sm font-mono text-gray-800 overflow-x-auto">
                <div className="mb-2">
                  <span className="text-red-600">Ошибка:</span> {error.message}
                </div>
                {error.digest && (
                  <div>
                    <span className="text-blue-600">ID:</span> {error.digest}
                  </div>
                )}
                <div className="mt-2">
                  <span className="text-green-600">Время:</span> {new Date().toLocaleString('ru-RU')}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Кнопки действий */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-xl hover:from-red-700 hover:to-orange-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <ArrowPathIcon className="w-5 h-5" />
            Попробовать снова
          </button>

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/70 backdrop-blur-sm text-gray-700 rounded-xl hover:bg-white/90 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 border border-white/20"
          >
            <HomeIcon className="w-5 h-5" />
            В дашборд
          </Link>
        </motion.div>

        {/* Полезные ссылки */}
        <motion.div variants={itemVariants} className="mt-12">
          <p className="text-sm text-gray-500 mb-4">Пока мы исправляем проблему, вы можете:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            <Link
              href="/products"
              className="px-4 py-2 bg-white/50 backdrop-blur-sm text-gray-700 rounded-lg hover:bg-white/80 transition-all duration-200 text-sm border border-white/20"
            >
              Просмотреть товары
            </Link>
            <Link
              href="/orders"
              className="px-4 py-2 bg-white/50 backdrop-blur-sm text-gray-700 rounded-lg hover:bg-white/80 transition-all duration-200 text-sm border border-white/20"
            >
              Проверить заказы
            </Link>
            <Link
              href="/analytics"
              className="px-4 py-2 bg-white/50 backdrop-blur-sm text-gray-700 rounded-lg hover:bg-white/80 transition-all duration-200 text-sm border border-white/20"
            >
              Открыть аналитику
            </Link>
          </div>
        </motion.div>

        {/* Дополнительная информация */}
        <motion.div variants={itemVariants} className="mt-8 text-center">
          <p className="text-xs text-gray-400">
            Если ошибка повторяется, сообщите об этом в службу поддержки с указанием ID ошибки
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
} 