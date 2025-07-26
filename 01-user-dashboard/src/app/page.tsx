'use client';

import React, { useState } from 'react'
import Link from 'next/link'
import { 
  HeroSection, 
  FeaturesSection,
  TestimonialsSection,
  PricingSection,
  TechnologySection,
  FAQSection,
  CTASection 
} from '@/components/landing'
import { WhyFirstSection } from '@/components/landing/WhyFirstSection'
import { NavigationProfile } from '@/components/NavigationProfile'
import {
  SparklesIcon,
  Bars3Icon,
  XMarkIcon,
  RocketLaunchIcon
} from '@heroicons/react/24/outline'

// Navigation Component
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm z-50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
              <SparklesIcon className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">TeleShop</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            <a href="#hero" className="px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200 font-medium">Главная</a>
            <a href="#features" className="px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200 font-medium">Возможности</a>
            <a href="#testimonials" className="px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200 font-medium">Отзывы</a>
            <a href="#pricing" className="px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200 font-medium">Цены</a>
            <a href="#technology" className="px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200 font-medium">Технологии</a>
            <a href="#faq" className="px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200 font-medium">FAQ</a>
            <Link href="/about" className="px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200 font-medium">О нас</Link>
            <Link href="/contact" className="px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200 font-medium">Контакты</Link>
          </div>

          {/* Profile / Auth */}
          <div className="hidden md:block">
            <NavigationProfile />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-3 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200"
          >
            {isOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-6 border-t border-slate-200">
            <div className="flex flex-col gap-2">
              <a href="#hero" className="px-4 py-3 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200 font-medium">Главная</a>
              <a href="#features" className="px-4 py-3 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200 font-medium">Возможности</a>
              <a href="#testimonials" className="px-4 py-3 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200 font-medium">Отзывы</a>
              <a href="#pricing" className="px-4 py-3 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200 font-medium">Цены</a>
              <a href="#technology" className="px-4 py-3 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200 font-medium">Технологии</a>
              <a href="#faq" className="px-4 py-3 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200 font-medium">FAQ</a>
              <Link href="/about" className="px-4 py-3 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200 font-medium">О нас</Link>
              <Link href="/contact" className="px-4 py-3 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200 font-medium">Контакты</Link>
              <div className="pt-4 mt-4 border-t border-slate-200">
                <Link
                  href="/login"
                  className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 font-semibold"
                >
                  <RocketLaunchIcon className="w-5 h-5" />
                  Начать создавать
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

// Footer Component
const Footer = () => (
  <footer className="bg-gradient-to-b from-slate-50 to-white py-20 border-t border-slate-200/50">
    <div className="container mx-auto px-6">
      {/* Main footer content */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        {/* Logo and description */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
              <SparklesIcon className="w-7 h-7 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">TeleShop</span>
          </div>
          <p className="text-slate-600 mb-8 max-w-md font-light text-lg leading-relaxed">
            Платформа для создания профессиональных Telegram магазинов без программирования. 
            Запустите свой бизнес за минуты.
          </p>
          <div className="flex flex-wrap gap-8">
            <div className="text-center">
              <div className="text-3xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">500+</div>
              <div className="text-sm text-slate-500 font-medium">Магазинов</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">50K+</div>
              <div className="text-sm text-slate-500 font-medium">Пользователей</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black bg-gradient-to-r from-pink-600 to-red-600 bg-clip-text text-transparent">₽2M+</div>
              <div className="text-sm text-slate-500 font-medium">Оборот</div>
            </div>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="font-bold text-slate-900 mb-6 text-lg">Платформа</h3>
          <ul className="space-y-3">
            <li><a href="#features" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">Возможности</a></li>
            <li><a href="#pricing" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">Цены</a></li>
            <li><Link href="/about" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">О нас</Link></li>
            <li><Link href="/contact" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">Контакты</Link></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="font-bold text-slate-900 mb-6 text-lg">Документы</h3>
          <ul className="space-y-3">
            <li><Link href="/terms" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">Условия использования</Link></li>
            <li><Link href="/privacy" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">Политика конфиденциальности</Link></li>
            <li><a href="#faq" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">FAQ</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-200/50 pt-8 text-center">
        <p className="text-slate-500 font-medium">&copy; 2024 TeleShop. Все права защищены.</p>
      </div>
    </div>
  </footer>
)

// Main Landing Page
export default function LandingPage() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <WhyFirstSection />
        <FeaturesSection />
        <TestimonialsSection />
        <PricingSection />
        <TechnologySection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}


