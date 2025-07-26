'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  HomeIcon,
  ArrowLeftIcon,
  MagnifyingGlassIcon,
  ExclamationTriangleIcon,
  BoltIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';

export default function NotFound() {
  const router = useRouter();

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

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      rotate: [-5, 5, -5],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-100/20 flex items-center justify-center p-4">
      <motion.div
        className="max-w-2xl w-full text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Анимированная иконка */}
        <motion.div
          variants={floatingVariants}
          animate="animate"
          className="mb-8 flex justify-center"
        >
          <div className="relative">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl">
              <ExclamationTriangleIcon className="w-16 h-16 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
              <SparklesIcon className="w-5 h-5 text-white" />
            </div>
          </div>
        </motion.div>

        {/* Заголовок */}
        <motion.div variants={itemVariants} className="mb-6">
          <h1 className="text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-4">
            404
          </h1>
          <h2 className="text-3xl font-semibold text-gray-800 mb-2">
            Страница не найдена
          </h2>
          <p className="text-lg text-gray-600 max-w-md mx-auto">
            Кажется, вы попали на несуществующую страницу. Возможно, она была перемещена или удалена.
          </p>
        </motion.div>

        {/* Статистика */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <BoltIcon className="w-6 h-6 text-blue-600" />
                </div>
                <p className="text-sm text-gray-600">Ошибка</p>
                <p className="text-xl font-semibold text-gray-800">404</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <MagnifyingGlassIcon className="w-6 h-6 text-purple-600" />
                </div>
                <p className="text-sm text-gray-600">Поиск</p>
                <p className="text-xl font-semibold text-gray-800">0</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <HomeIcon className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-sm text-gray-600">Главная</p>
                <p className="text-xl font-semibold text-gray-800">✓</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Кнопки действий */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <HomeIcon className="w-5 h-5" />
            В дашборд
          </Link>

          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/70 backdrop-blur-sm text-gray-700 rounded-xl hover:bg-white/90 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 border border-white/20"
          >
            <ArrowLeftIcon className="w-5 h-5" />
            Назад
          </button>
        </motion.div>

        {/* Полезные ссылки */}
        <motion.div variants={itemVariants} className="mt-12">
          <p className="text-sm text-gray-500 mb-4">Возможно, вас заинтересует:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            <Link
              href="/products"
              className="px-4 py-2 bg-white/50 backdrop-blur-sm text-gray-700 rounded-lg hover:bg-white/80 transition-all duration-200 text-sm border border-white/20"
            >
              Товары
            </Link>
            <Link
              href="/orders"
              className="px-4 py-2 bg-white/50 backdrop-blur-sm text-gray-700 rounded-lg hover:bg-white/80 transition-all duration-200 text-sm border border-white/20"
            >
              Заказы
            </Link>
            <Link
              href="/analytics"
              className="px-4 py-2 bg-white/50 backdrop-blur-sm text-gray-700 rounded-lg hover:bg-white/80 transition-all duration-200 text-sm border border-white/20"
            >
              Аналитика
            </Link>
            <Link
              href="/constructor"
              className="px-4 py-2 bg-white/50 backdrop-blur-sm text-gray-700 rounded-lg hover:bg-white/80 transition-all duration-200 text-sm border border-white/20"
            >
              Конструктор
            </Link>
          </div>
        </motion.div>

        {/* Дополнительная информация */}
        <motion.div variants={itemVariants} className="mt-8 text-center">
          <p className="text-xs text-gray-400">
            Если проблема повторяется, обратитесь в службу поддержки
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
} 