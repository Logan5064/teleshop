'use client';

import React from 'react'
import { motion } from 'framer-motion'
import { 
  CubeTransparentIcon,
  RocketLaunchIcon,
  ChartBarIcon,
  UserGroupIcon,
  ShoppingBagIcon,
  PaintBrushIcon,
  CloudArrowUpIcon,
  CurrencyDollarIcon,
  SparklesIcon
} from '@heroicons/react/24/outline'

export const FeaturesSection = () => {
  const features = [
    {
      icon: CubeTransparentIcon,
      title: 'Визуальный конструктор',
      description: 'Создавайте магазины drag-and-drop. 44+ готовых блока, темы, настройки.',
      gradient: 'from-indigo-500 to-purple-500'
    },
    {
      icon: RocketLaunchIcon,
      title: 'Мгновенная публикация',
      description: 'Один клик - и ваш магазин доступен в Telegram. Никаких сложных настроек.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: ChartBarIcon,
      title: 'Аналитика продаж',
      description: 'Отслеживайте заказы, клиентов, выручку в реальном времени.',
      gradient: 'from-pink-500 to-red-500'
    },
    {
      icon: UserGroupIcon,
      title: 'Управление клиентами',
      description: 'База клиентов, история заказов, персональные предложения.',
      gradient: 'from-red-500 to-orange-500'
    },
    {
      icon: ShoppingBagIcon,
      title: 'Каталог товаров',
      description: 'Неограниченное количество товаров, категории, варианты, скидки.',
      gradient: 'from-orange-500 to-yellow-500'
    },
    {
      icon: PaintBrushIcon,
      title: 'Дизайн-система',
      description: 'Готовые темы, настройка цветов, шрифтов, адаптивный дизайн.',
      gradient: 'from-yellow-500 to-green-500'
    },
    {
      icon: CloudArrowUpIcon,
      title: 'Облачное хранение',
      description: 'Автоматические бэкапы, синхронизация, доступ с любого устройства.',
      gradient: 'from-green-500 to-teal-500'
    },
    {
      icon: CurrencyDollarIcon,
      title: 'Приём платежей',
      description: 'Интеграция с популярными платёжными системами, автоматические счета.',
      gradient: 'from-teal-500 to-cyan-500'
    },
    {
      icon: SparklesIcon,
      title: 'AI-помощник',
      description: 'Умные рекомендации по дизайну, оптимизация конверсии, подсказки.',
      gradient: 'from-cyan-500 to-indigo-500'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="features" className="relative py-32 bg-gradient-to-b from-slate-200 via-slate-150 to-slate-200 overflow-hidden">
      {/* Glass background */}
      <div className="absolute inset-0">
                 <div className="absolute top-1/3 left-0 w-96 h-96 bg-gradient-to-r from-slate-300/30 to-slate-400/30 rounded-full blur-3xl"></div>
         <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-gradient-to-r from-slate-200/40 to-slate-300/40 rounded-full blur-3xl"></div>
         
         {/* Subtle grid */}
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#94a3b8_1px,transparent_1px),linear-gradient(to_bottom,#94a3b8_1px,transparent_1px)] bg-[size:48px_48px] opacity-15"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
                     <div className="inline-flex items-center gap-3 px-8 py-4 bg-white/85 backdrop-blur-xl border border-white/70 rounded-2xl mb-8 shadow-xl shadow-slate-400/30">
            <div className="w-2 h-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full animate-pulse"></div>
            <span className="text-slate-700 font-bold">СОВРЕМЕННЫЕ ВОЗМОЖНОСТИ</span>
          </div>
          
          <h2 className="text-6xl md:text-7xl font-black text-slate-800 mb-8 leading-tight">
            Технологии
            <br />
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">будущего</span>
          </h2>
          
          <p className="text-2xl text-slate-600 max-w-4xl mx-auto font-light leading-relaxed">
            Каждая функция — это прорыв. Каждая возможность — это инновация.
          </p>
        </motion.div>

        {/* Features grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group relative"
            >
                             <div className="relative bg-white/75 backdrop-blur-xl border border-white/60 rounded-3xl p-8 shadow-xl shadow-slate-400/30 hover:bg-white/85 hover:shadow-2xl hover:shadow-slate-500/40 transition-all duration-500 cursor-pointer hover:-translate-y-3">

                {/* Glass icon container */}
                <div className="relative mb-8">
                                     <div className="relative w-24 h-24 bg-white/90 backdrop-blur-sm border border-white/70 rounded-3xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                    <div className={`absolute inset-3 bg-gradient-to-br ${feature.gradient} rounded-2xl opacity-20`}></div>
                    <feature.icon className="relative w-12 h-12 text-slate-600" />
                  </div>
                  
                  {/* Floating glass elements */}
                                     <div className="absolute -top-2 -right-2 w-4 h-4 bg-white/90 backdrop-blur-sm border border-white/70 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100"></div>
                   <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-white/85 backdrop-blur-sm border border-white/65 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200"></div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-indigo-700 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed font-light text-lg">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Glass CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-32"
        >
                     <div className="bg-white/80 backdrop-blur-xl border border-white/60 rounded-3xl p-16 shadow-2xl shadow-slate-400/40 max-w-5xl mx-auto">
            <h3 className="text-5xl font-black text-slate-800 mb-6">
              Время создавать будущее
            </h3>
            <p className="text-2xl text-slate-600 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Присоединяйтесь к революции. Станьте первыми, кто изменит мир торговли.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="group inline-flex items-center gap-4 px-12 py-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xl font-bold rounded-2xl shadow-2xl shadow-indigo-500/25 hover:shadow-3xl hover:shadow-indigo-500/30 transform hover:-translate-y-1 hover:scale-105 transition-all duration-500">
                <RocketLaunchIcon className="w-8 h-8" />
                СОЗДАТЬ БУДУЩЕЕ
              </button>
              
                             <button className="group inline-flex items-center gap-4 px-12 py-6 bg-white/85 backdrop-blur-xl border border-white/70 text-slate-700 text-xl font-bold rounded-2xl shadow-xl shadow-slate-400/30 hover:bg-white/95 hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-500">
                <SparklesIcon className="w-8 h-8" />
                УЗНАТЬ БОЛЬШЕ
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 