'use client';

import React from 'react'
import { motion } from 'framer-motion'

export const TechnologySection = () => {
  const technologies = [
    {
      category: 'Frontend',
      color: 'from-blue-500 to-cyan-500',
      techs: [
        { name: 'Next.js 14', logo: '⚛️', description: 'React фреймворк' },
        { name: 'TypeScript', logo: '📘', description: 'Типизированный JS' },
        { name: 'Tailwind CSS', logo: '🎨', description: 'Utility-first CSS' }
      ]
    },
    {
      category: 'Backend',
      color: 'from-green-500 to-emerald-500',
      techs: [
        { name: 'FastAPI', logo: '🚀', description: 'Python веб-фреймворк' },
        { name: 'PostgreSQL', logo: '🐘', description: 'Надежная база данных' },
        { name: 'Redis', logo: '🔴', description: 'Быстрое кеширование' }
      ]
    },
    {
      category: 'Infrastructure',
      color: 'from-purple-500 to-pink-500', 
      techs: [
        { name: 'Docker', logo: '🐳', description: 'Контейнеризация' },
        { name: 'GitHub Actions', logo: '⚙️', description: 'CI/CD пайплайн' },
        { name: 'Beget Cloud', logo: '☁️', description: 'Облачный хостинг' }
      ]
    },
    {
      category: 'Telegram',
      color: 'from-blue-400 to-blue-600',
      techs: [
        { name: 'Bot API', logo: '🤖', description: 'Telegram боты' },
        { name: 'WebApp', logo: '📱', description: 'Мини-приложения' },
        { name: 'Payments', logo: '💳', description: 'Встроенные платежи' }
      ]
    }
  ]

  const benefits = [
    {
      icon: '⚡',
      title: 'Высокая производительность',
      description: 'SSR + кеширование = загрузка за 0.5 сек'
    },
    {
      icon: '🛡️',
      title: 'Корпоративная безопасность',
      description: 'JWT токены + шифрование + аудит безопасности'
    },
    {
      icon: '📈',
      title: 'Масштабируемость',
      description: 'Микросервисная архитектура + Docker'
    },
    {
      icon: '🔄',
      title: 'Автообновления',
      description: 'CI/CD пайплайн + zero-downtime deploy'
    }
  ]

  return (
    <section id="technology" className="py-24 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Современные технологии
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Используем проверенный tech stack для создания быстрой, надежной и безопасной платформы
          </p>
        </div>

        {/* Technology Stack */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {technologies.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
            >
              <div className={`inline-block px-3 py-1 bg-gradient-to-r ${category.color} rounded-full text-sm font-medium text-white mb-4`}>
                {category.category}
              </div>
              
              <div className="space-y-4">
                {category.techs.map((tech, techIndex) => (
                  <div key={techIndex} className="flex items-start gap-3">
                    <div className="text-2xl">{tech.logo}</div>
                    <div>
                      <div className="font-semibold text-white">{tech.name}</div>
                      <div className="text-sm text-gray-400">{tech.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-200"
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {benefit.title}
              </h3>
              <p className="text-gray-300 text-sm">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          <div>
            <div className="text-3xl font-bold text-white mb-2">99.9%</div>
            <div className="text-gray-400 text-sm">Uptime</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-2">0.5s</div>
            <div className="text-gray-400 text-sm">Загрузка</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-2">5</div>
            <div className="text-gray-400 text-sm">Микросервисов</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-2">24/7</div>
            <div className="text-gray-400 text-sm">Мониторинг</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 