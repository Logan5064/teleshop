'use client';

import React from 'react'
import { motion } from 'framer-motion'
import { SparklesIcon, ArrowRightIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

export const CTASection = () => (
  <section className="py-24 bg-gray-900 text-white">
    <div className="max-w-4xl mx-auto px-6 text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-bold mb-4"
      >
        Готовы запустить свой Telegram магазин?
      </motion.h2>
      
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        className="text-xl text-gray-300 mb-8"
      >
        Создайте профессиональный магазин за 5 минут. Без кода, без сложностей.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        viewport={{ once: true }}
      >
        <Link
          href="/login"
          className="inline-flex items-center gap-3 px-8 py-4 bg-white text-gray-900 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          <SparklesIcon className="w-5 h-5" />
          Начать создавать бесплатно
          <ArrowRightIcon className="w-4 h-4" />
        </Link>
      </motion.div>
    </div>
  </section>
) 