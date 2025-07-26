'use client';

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDownIcon } from '@heroicons/react/24/outline'

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: 'Как быстро можно создать магазин?',
      answer: 'Буквально за 5 минут! Выберите шаблон, добавьте товары, подключите своего бота - и готово. Никаких технических знаний не требуется.'
    },
    {
      question: 'Нужно ли программировать?',
      answer: 'Совсем нет! TeleShop - это no-code платформа. Все делается через визуальный конструктор методом drag-and-drop. Просто перетаскивайте блоки и настраивайте внешний вид.'
    },
    {
      question: 'Сколько это стоит?',
      answer: 'Базовая версия полностью бесплатна - 1 магазин, до 100 товаров. Pro версия стоит ₽999/месяц и включает неограниченное количество магазинов, все блоки и аналитику.'
    },
    {
      question: 'Как подключить оплату?',
      answer: 'Интегрируем с популярными платежными системами: ЮKassa, Сбербанк, Тинькофф. Настройка занимает 2 минуты через API ключи.'
    },
    {
      question: 'Будет ли работать мой дизайн в Telegram?',
      answer: 'Да! Все блоки адаптированы под Telegram WebApp и автоматически подстраиваются под тему пользователя (светлая/темная).'
    },
    {
      question: 'Можно ли экспортировать данные?',
      answer: 'Конечно! Экспортируйте товары, клиентов, заказы в Excel/CSV формате. Ваши данные принадлежат только вам.'
    },
    {
      question: 'Есть ли техподдержка?',
      answer: 'Да! Telegram поддержка для всех пользователей, приоритетная поддержка для Pro. Средний ответ - 30 минут.'
    },
    {
      question: 'Можно ли менять шаблон после создания?',
      answer: 'Да, в любой момент! Переключайтесь между шаблонами, кастомизируйте дизайн, добавляйте новые блоки без потери данных.'
    }
  ]

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Частые вопросы
          </h2>
          <p className="text-xl text-gray-600">
            Ответы на самые популярные вопросы о TeleShop
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-sm transition-all duration-200"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
              >
                <span className="font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDownIcon 
                  className={`w-5 h-5 text-gray-500 transition-transform duration-200 flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4 text-gray-600 leading-relaxed border-t border-gray-100">
                      <div className="pt-4">
                        {faq.answer}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12 p-6 bg-gray-50 rounded-2xl"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Не нашли ответ на свой вопрос?
          </h3>
          <p className="text-gray-600 mb-4">
            Напишите нам в Telegram - ответим в течение 30 минут
          </p>
          <a
            href="https://t.me/teleshop_support"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all duration-200"
          >
            <span>💬</span>
            Задать вопрос
          </a>
        </motion.div>
      </div>
    </section>
  )
} 