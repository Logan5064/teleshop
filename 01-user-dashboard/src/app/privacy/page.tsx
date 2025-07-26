'use client';

import React from 'react'
import { motion } from 'framer-motion'
import { EyeSlashIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

export default function PrivacyPage() {
  const sections = [
    {
      title: '1. Общие положения',
      content: 'Мы уважаем вашу конфиденциальность и стремимся защитить ваши персональные данные. Эта политика объясняет, какие данные мы собираем, как их используем и как защищаем.'
    },
    {
      title: '2. Какие данные мы собираем',
      items: [
        'Данные аккаунта: имя, email, Telegram ID',
        'Данные использования: статистика магазинов, аналитика',
        'Техническая информация: IP адрес, браузер, операционная система',
        'Данные магазинов: настройки, товары, заказы'
      ]
    },
    {
      title: '3. Как мы используем данные',
      items: [
        'Предоставление и улучшение сервиса',
        'Техническая поддержка пользователей',
        'Отправка уведомлений о сервисе',
        'Анализ использования для улучшения продукта'
      ]
    },
    {
      title: '4. Хранение и защита данных',
      content: 'Ваши данные хранятся на защищенных серверах с шифрованием. Мы используем современные методы защиты: SSL/TLS шифрование, защищенные базы данных, ограниченный доступ персонала.'
    },
    {
      title: '5. Передача данных третьим лицам',
      content: 'Мы не продаем и не передаем ваши персональные данные третьим лицам, за исключением случаев, требуемых законом, или для работы сервиса (например, платежные системы).'
    },
    {
      title: '6. Файлы cookie',
      content: 'Мы используем cookie для аутентификации и улучшения пользовательского опыта. Вы можете отключить cookie в настройках браузера, но это может ограничить функциональность.'
    },
    {
      title: '7. Ваши права',
      items: [
        'Право доступа к своим данным',
        'Право на исправление неточных данных',
        'Право на удаление данных',
        'Право на переносимость данных',
        'Право на ограничение обработки'
      ]
    },
    {
      title: '8. Изменения политики',
      content: 'Мы можем обновлять эту политику конфиденциальности. О существенных изменениях мы уведомим вас заранее.'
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
            <EyeSlashIcon className="w-8 h-8 text-gray-700" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl font-bold text-gray-900 mb-6"
          >
            Политика конфиденциальности
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Как мы собираем, используем и защищаем ваши персональные данные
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
                
                {section.content && (
                  <p className="text-gray-700 leading-relaxed">
                    {section.content}
                  </p>
                )}
                
                {section.items && (
                  <ul className="space-y-2">
                    {section.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-3 text-gray-700">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>

          {/* GDPR Compliance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="mt-12 p-8 bg-green-50 rounded-2xl"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              🇪🇺 GDPR соответствие
            </h2>
            <p className="text-gray-700 mb-4">
              Мы соблюдаем требования Общего регламента по защите данных (GDPR) и российского законодательства о персональных данных.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Запросы на данные</h3>
                <p className="text-sm text-gray-600">Отправьте запрос на hello@teleshop.ru для получения или удаления ваших данных</p>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Время ответа</h3>
                <p className="text-sm text-gray-600">Мы отвечаем на запросы в течение 30 дней согласно GDPR</p>
              </div>
            </div>
          </motion.div>

          {/* Contact for Privacy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            viewport={{ once: true }}
            className="mt-12 p-8 bg-blue-50 rounded-2xl"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              9. Контакты по вопросам конфиденциальности
            </h2>
            <p className="text-gray-700 mb-4">
              По всем вопросам защиты персональных данных обращайтесь:
            </p>
            <div className="space-y-2 text-gray-700">
              <div>📧 Email: privacy@teleshop.ru</div>
              <div>📧 Общие вопросы: hello@teleshop.ru</div>
              <div>💬 Telegram: @teleshop_support</div>
              <div>🏢 ИП Иванов А.А., ОГРНИП 123456789012345</div>
              <div>📍 Адрес: 123456, г. Москва, ул. Примерная, д. 1</div>
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            viewport={{ once: true }}
            className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/terms"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all duration-200 text-center"
            >
              Условия использования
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