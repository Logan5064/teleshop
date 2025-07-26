'use client';

import React from 'react'
import { motion } from 'framer-motion'
import { 
  SparklesIcon,
  UserGroupIcon,
  ChartBarIcon,
  GlobeAltIcon 
} from '@heroicons/react/24/outline'
import Link from 'next/link'

export default function AboutPage() {
  const stats = [
    { number: '5000+', label: 'Активных пользователей' },
    { number: '500+', label: 'Магазинов создано' },
    { number: '₽2M+', label: 'Оборот клиентов' },
    { number: '99.9%', label: 'Uptime сервиса' }
  ]

  const team = [
    {
      name: 'Алексей Иванов',
      role: 'CEO & Founder',
      avatar: '👨‍💼',
      description: '10+ лет в e-commerce, ex-Яндекс.Маркет'
    },
    {
      name: 'Мария Петрова',
      role: 'CTO',
      avatar: '👩‍💻',
      description: 'Fullstack разработчик, ex-VK'
    },
    {
      name: 'Дмитрий Козлов',
      role: 'Head of Product',
      avatar: '🎯',
      description: 'Product Manager с опытом в SaaS'
    },
    {
      name: 'Анна Волкова',
      role: 'Head of Growth',
      avatar: '📈',
      description: 'Эксперт по маркетингу и росту'
    }
  ]

  const timeline = [
    {
      year: '2023',
      title: 'Идея и MVP',
      description: 'Запустили первую версию конструктора'
    },
    {
      year: '2024 Q1',
      title: 'Первые пользователи',
      description: '100+ магазинов, отзывы и улучшения'
    },
    {
      year: '2024 Q2',
      title: 'Масштабирование',
      description: 'Микросервисная архитектура, 1000+ пользователей'
    },
    {
      year: '2024 Q4',
      title: 'Сегодня',
      description: '5000+ пользователей, ₽2M+ оборот клиентов'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-100/20 py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-16 h-16 bg-white/95 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-gray-300/60"
          >
            <SparklesIcon className="w-8 h-8 text-gray-700" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl font-bold text-gray-900 mb-6"
          >
            О TeleShop
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Мы создаем инструменты для предпринимателей, которые хотят развивать бизнес в Telegram без технических барьеров
          </motion.p>
        </div>
      </header>

      {/* Mission */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Наша миссия
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Democratize e-commerce в Telegram. Мы верим, что каждый предприниматель должен иметь доступ к профессиональным инструментам для создания магазинов, независимо от технических навыков.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                TeleShop убирает технические барьеры и позволяет сосредоточиться на том, что действительно важно - на продуктах и клиентах.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-6 bg-gray-50 rounded-2xl">
                  <div className="text-3xl font-bold text-gray-900 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              История развития
            </h2>
            <p className="text-xl text-gray-600">
              Как мы пришли к текущему успеху
            </p>
          </div>

          <div className="space-y-8">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start gap-4"
              >
                <div className="w-20 h-20 bg-blue-600 text-white rounded-2xl flex items-center justify-center font-bold text-sm flex-shrink-0">
                  {item.year}
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Наша команда
            </h2>
            <p className="text-xl text-gray-600">
              Опытные профессионалы, которые создают TeleShop
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 rounded-2xl bg-gray-50 hover:shadow-lg transition-all duration-200"
              >
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-4xl mx-auto mb-4 shadow-sm">
                  {member.avatar}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <div className="text-blue-600 font-medium mb-3">
                  {member.role}
                </div>
                <p className="text-gray-600 text-sm">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4"
          >
            Присоединяйтесь к нашей истории
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-gray-300 mb-8"
          >
            Станьте частью сообщества успешных предпринимателей
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/login"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-gray-900 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-200"
            >
              <SparklesIcon className="w-5 h-5" />
              Начать создавать
            </Link>
            
            <Link
              href="/"
              className="inline-flex items-center gap-3 px-8 py-4 border border-white/20 text-white rounded-xl font-semibold hover:bg-white/10 transition-all duration-200"
            >
              <GlobeAltIcon className="w-5 h-5" />
              На главную
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
} 