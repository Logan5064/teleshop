'use client';

import React from 'react'
import { motion } from 'framer-motion'
import { StarIcon, UserIcon } from '@heroicons/react/24/solid'
import { ArrowTrendingUpIcon } from '@heroicons/react/24/outline'

export const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Анна Петрова',
      role: 'Владелица магазина косметики',
      avatar: 'AP',
      rating: 5,
      text: 'За месяц использования TeleShop мой оборот вырос в 3 раза! Конструктор очень простой, а результат выглядит профессионально. Клиенты в восторге от удобства покупок прямо в Telegram.',
      stats: '₽180K оборот/мес',
      gradient: 'from-pink-500 to-rose-500'
    },
    {
      name: 'Михаил Соколов',
      role: 'IT предприниматель',
      avatar: 'МС',
      rating: 5,
      text: 'Запустил магазин цифровых товаров буквально за час. Автоматизация заказов, встроенная аналитика, интеграция с платежами - всё работает как часы. Рекомендую всем!',
      stats: '500+ заказов',
      gradient: 'from-blue-500 to-indigo-500'
    },
    {
      name: 'Елена Кузнецова',
      role: 'Флорист',
      avatar: 'ЕК',
      rating: 5,
      text: 'Раньше принимала заказы через личные сообщения - был полный хаос. Теперь у меня красивый каталог, автоматические уведомления, и клиенты сами оформляют заказы. Экономлю 4 часа в день!',
      stats: '95% довольных клиентов',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      name: 'Дмитрий Волков',
      role: 'Продавец электроники',
      avatar: 'ДВ',
      rating: 5,
      text: 'Перешёл с обычного сайта на TeleShop и не жалею. Конверсия выросла на 40%, потому что люди не уходят из Telegram. Плюс встроенная аналитика показывает, что именно покупают.',
      stats: '+40% конверсия',
      gradient: 'from-purple-500 to-violet-500'
    },
    {
      name: 'Ольга Морозова',
      role: 'Дизайнер украшений',
      avatar: 'ОМ',
      rating: 5,
      text: 'Обожаю визуальный конструктор! Могу менять дизайн магазина под настроение или сезон. Клиенты часто пишут, как красиво всё оформлено. Это реально помогает продавать.',
      stats: '₽50K первый месяц',
      gradient: 'from-amber-500 to-orange-500'
    },
    {
      name: 'Александр Попов',
      role: 'Владелец спортмагазина',
      avatar: 'АП',
      rating: 5,
      text: 'Самое крутое - это скорость. Клиент увидел товар, нажал купить, оплатил - всё за 30 секунд. Никаких регистраций и переходов на другие сайты. Продажи улетели в космос!',
      stats: '30 сек среднее время покупки',
      gradient: 'from-teal-500 to-cyan-500'
    }
  ]

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 leading-tight">
            Что говорят наши
            <br />
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">клиенты</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto font-light">
            Более 500 предпринимателей уже зарабатывают с TeleShop
          </p>
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 border border-slate-200/50 hover:border-slate-300/50 hover:-translate-y-2"
            >
              {/* Rating */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <StarIcon key={i} className="w-5 h-5 text-yellow-500" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-slate-700 mb-8 leading-relaxed font-light text-lg">
                "{testimonial.text}"
              </blockquote>

              {/* Stats */}
              <div className={`bg-gradient-to-r ${testimonial.gradient} rounded-2xl p-4 mb-6 shadow-lg`}>
                <div className="flex items-center gap-2 text-white font-semibold">
                  <ArrowTrendingUpIcon className="w-5 h-5" />
                  {testimonial.stats}
                </div>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 bg-gradient-to-br ${testimonial.gradient} rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-bold text-slate-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-slate-600 font-medium">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20"
        >
          <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-3xl p-12 shadow-xl shadow-indigo-100/50 border border-indigo-100/50">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">4.9/5</div>
                <div className="text-slate-600 font-medium">Средняя оценка</div>
              </div>
              <div>
                <div className="text-4xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">500+</div>
                <div className="text-slate-600 font-medium">Довольных клиентов</div>
              </div>
              <div>
                <div className="text-4xl font-black bg-gradient-to-r from-pink-600 to-red-600 bg-clip-text text-transparent mb-2">₽2M+</div>
                <div className="text-slate-600 font-medium">Общий оборот</div>
              </div>
              <div>
                <div className="text-4xl font-black bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent mb-2">99.9%</div>
                <div className="text-slate-600 font-medium">Время работы</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 