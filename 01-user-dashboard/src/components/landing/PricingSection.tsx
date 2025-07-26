'use client';

import React from 'react'
import { motion } from 'framer-motion'
import { CheckIcon, ArrowRightIcon, SparklesIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

export const PricingSection = () => (
  <section id="pricing" className="py-24 bg-gradient-to-b from-white to-slate-50">
    <div className="max-w-5xl mx-auto px-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 leading-tight">
          Простые и честные
          <br />
          <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">цены</span>
        </h2>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto font-light">
          Начните бесплатно, масштабируйтесь по мере роста
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Free Plan */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="group bg-white/70 backdrop-blur-sm rounded-3xl p-10 shadow-lg hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 border border-slate-200/50 hover:border-slate-300/50 hover:-translate-y-2"
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Бесплатно</h3>
            <div className="text-6xl font-black text-slate-900 mb-2">₽0</div>
            <p className="text-slate-500 font-medium">Навсегда</p>
          </div>
          
          <ul className="space-y-4 mb-10">
            {[
              '1 магазин',
              'Базовые блоки',
              'До 100 товаров',
              'Telegram поддержка'
            ].map((feature, i) => (
              <li key={i} className="flex items-center gap-4">
                <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckIcon className="w-4 h-4 text-white" />
                </div>
                <span className="text-slate-700 font-medium">{feature}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/login"
            className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-100 text-slate-700 rounded-2xl font-semibold hover:bg-slate-200 transition-all duration-300 text-lg"
          >
            Начать бесплатно
          </Link>
        </motion.div>

        {/* Pro Plan */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="group bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-10 shadow-2xl shadow-purple-500/25 hover:shadow-3xl hover:shadow-purple-500/30 transition-all duration-500 transform hover:-translate-y-2 relative overflow-hidden"
        >
          {/* Background pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
          
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
            <div className="bg-yellow-400 text-slate-900 px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg">
              <SparklesIcon className="w-4 h-4" />
              Популярно
            </div>
          </div>
          
          <div className="relative z-10">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-white mb-4">Pro</h3>
              <div className="text-6xl font-black text-white mb-2">₽999</div>
              <p className="text-white/80 font-medium">в месяц</p>
            </div>
            
            <ul className="space-y-4 mb-10">
              {[
                'Неограниченно магазинов',
                'Все блоки и шаблоны',
                'Неограниченно товаров',
                'Аналитика и отчеты',
                'Приоритетная поддержка'
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckIcon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white/90 font-medium">{feature}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/login"
              className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-slate-900 rounded-2xl font-bold hover:bg-white/90 transition-all duration-300 text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Начать Pro
              <ArrowRightIcon className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
) 