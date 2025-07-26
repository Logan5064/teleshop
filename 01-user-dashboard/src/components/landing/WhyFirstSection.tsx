'use client';

import React from 'react'
import { motion } from 'framer-motion'
import { 
  LightBulbIcon,
  BoltIcon,
  GlobeAltIcon,
  ShieldCheckIcon,
  SparklesIcon,
  RocketLaunchIcon
} from '@heroicons/react/24/outline'

export const WhyFirstSection = () => {
  const innovations = [
    {
      icon: LightBulbIcon,
      title: 'Революционная идея',
      description: 'Первые в мире объединили визуальный конструктор с экосистемой Telegram',
      color: 'from-yellow-400 to-orange-500',
      delay: 0.1
    },
    {
      icon: BoltIcon,
      title: 'Мгновенная интеграция',
      description: 'Технология, которой не существовало: магазины работают прямо в мессенджере',
      color: 'from-cyan-400 to-blue-500',
      delay: 0.2
    },
    {
      icon: GlobeAltIcon,
      title: 'Глобальный охват',
      description: '900M+ пользователей Telegram — ваша потенциальная аудитория',
      color: 'from-purple-400 to-pink-500',
      delay: 0.3
    },
    {
      icon: ShieldCheckIcon,
      title: 'Проверенная безопасность',
      description: 'Используем инфраструктуру Telegram — самого защищенного мессенджера',
      color: 'from-green-400 to-emerald-500',
      delay: 0.4
    }
  ]

  return (
    <section className="relative py-32 bg-gradient-to-b from-slate-300 via-slate-200 to-slate-250 overflow-hidden">
      {/* Glass background */}
      <div className="absolute inset-0">
                 <div className="absolute top-0 left-1/4 w-72 h-72 bg-gradient-to-r from-slate-400/40 to-slate-500/40 rounded-full blur-3xl"></div>
         <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-slate-300/50 to-slate-400/50 rounded-full blur-3xl"></div>
         
         {/* Grid pattern */}
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#64748b_1px,transparent_1px),linear-gradient(to_bottom,#64748b_1px,transparent_1px)] bg-[size:40px_40px] opacity-15"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
                     <div className="inline-flex items-center gap-3 px-8 py-4 bg-white/85 backdrop-blur-xl border border-white/70 rounded-2xl mb-8 shadow-xl shadow-slate-400/30">
            <div className="w-2 h-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full animate-pulse"></div>
            <span className="text-slate-700 font-bold">ПОЧЕМУ МЫ ПЕРВЫЕ</span>
          </div>
          
          <h2 className="text-6xl md:text-7xl font-black text-slate-800 mb-8 leading-tight">
            Мы изобрели
            <br />
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">будущее торговли</span>
          </h2>
          
          <p className="text-2xl text-slate-600 max-w-4xl mx-auto font-light leading-relaxed">
            Пока другие думали, мы создали технологию, которая изменит e-commerce навсегда
          </p>
        </motion.div>

        {/* Innovations grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {innovations.map((innovation, index) => (
            <motion.div
              key={innovation.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: innovation.delay }}
              className="group relative"
            >
                             <div className="relative bg-white/75 backdrop-blur-xl border border-white/60 rounded-3xl p-8 shadow-xl shadow-slate-400/30 hover:bg-white/85 hover:shadow-2xl hover:shadow-slate-500/40 transition-all duration-500 hover:-translate-y-2">
                
                {/* Glass icon container */}
                                 <div className="relative w-20 h-20 bg-white/90 backdrop-blur-sm border border-white/70 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                  <div className={`absolute inset-2 bg-gradient-to-r ${innovation.color} rounded-xl opacity-20`}></div>
                  <innovation.icon className="relative w-10 h-10 text-slate-600" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-indigo-700 transition-colors">
                  {innovation.title}
                </h3>
                <p className="text-slate-600 text-lg leading-relaxed font-light">
                  {innovation.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center"
        >
                     <div className="bg-white/80 backdrop-blur-xl border border-white/60 rounded-3xl p-12 shadow-2xl shadow-slate-400/40 max-w-4xl mx-auto">
            <h3 className="text-4xl font-black text-slate-800 mb-6">
              Станьте частью революции
            </h3>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto font-light">
              Присоединяйтесь к пионерам новой эры торговли
            </p>
            <button className="group inline-flex items-center gap-4 px-12 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xl font-bold rounded-2xl shadow-2xl shadow-indigo-500/25 hover:shadow-3xl hover:shadow-indigo-500/30 transform hover:-translate-y-1 hover:scale-105 transition-all duration-500">
              <RocketLaunchIcon className="w-7 h-7" />
              ЗАПУСТИТЬ РЕВОЛЮЦИЮ
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 