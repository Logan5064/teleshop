'use client';

import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheckIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

export default function TermsPage() {
  const sections = [
    {
      title: '1. Принятие условий',
      content: 'Используя сервис TeleShop, вы соглашаетесь с данными условиями использования. Если вы не согласны с условиями, пожалуйста, не используйте наш сервис.'
    },
    {
      title: '2. Описание сервиса',
      content: 'TeleShop - это платформа для создания интернет-магазинов в Telegram. Мы предоставляем инструменты для создания, настройки и управления Telegram-ботами для коммерческих целей.'
    },
    {
      title: '3. Регистрация и аккаунт',
      content: 'Для использования сервиса необходимо создать аккаунт. Вы несете ответственность за безопасность своего аккаунта и всех действий, выполняемых под вашим аккаунтом.'
    },
    {
      title: '4. Использование сервиса',
      content: 'Вы можете использовать TeleShop для создания легальных коммерческих ботов. Запрещается использование для незаконной деятельности, спама или нарушения прав третьих лиц.'
    },
    {
      title: '5. Платежи и подписка',
      content: 'Некоторые функции требуют платной подписки. Платежи обрабатываются автоматически. Возврат средств возможен в течение 14 дней при обоснованных причинах.'
    },
    {
      title: '6. Интеллектуальная собственность',
      content: 'Все права на TeleShop принадлежат нам. Вы получаете лицензию на использование сервиса, но не права на исходный код или другие материалы.'
    },
    {
      title: '7. Ограничение ответственности',
      content: 'Мы не несем ответственности за убытки, возникшие в результате использования сервиса. Сервис предоставляется "как есть" без гарантий.'
    },
    {
      title: '8. Изменения условий',
      content: 'Мы можем изменять эти условия в любое время. Существенные изменения будут доведены до вашего сведения заранее.'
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
            <ShieldCheckIcon className="w-8 h-8 text-gray-700" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl font-bold text-gray-900 mb-6"
          >
            Условия использования
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Пользовательское соглашение и условия использования сервиса TeleShop
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-6 text-sm text-gray-500"
          >
            Последнее обновление: 15 декабря 2024 г.
          </motion.div>
        </div>
      </header>

      {/* Content */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="prose prose-lg max-w-none">
            {sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="mb-8 p-6 bg-gray-50 rounded-2xl"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {section.title}
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  {section.content}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Additional Sections */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="mt-12 p-8 bg-blue-50 rounded-2xl"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              9. Контактная информация
            </h2>
            <p className="text-gray-700 mb-4">
              По всем вопросам, связанным с условиями использования, обращайтесь к нам:
            </p>
            <div className="space-y-2 text-gray-700">
              <div>📧 Email: hello@teleshop.ru</div>
              <div>💬 Telegram: @teleshop_support</div>
              <div>🏢 ИП Иванов А.А., ОГРНИП 123456789012345</div>
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            viewport={{ once: true }}
            className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/privacy"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all duration-200 text-center"
            >
              Политика конфиденциальности
            </Link>
            
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-200 text-center"
            >
              Связаться с нами
            </Link>
            
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all duration-200 text-center"
            >
              На главную
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
} 