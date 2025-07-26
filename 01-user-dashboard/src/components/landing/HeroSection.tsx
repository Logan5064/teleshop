'use client';

import React from 'react'
import { motion } from 'framer-motion'
import {
  SparklesIcon,
  PlayIcon,
  RocketLaunchIcon,
  ArrowRightIcon,
  CubeTransparentIcon
} from '@heroicons/react/24/outline'
import Link from 'next/link'
import { DragDropDemo } from './DragDropDemo'

export const HeroSection = () => (
  <section id="hero" className="relative min-h-screen bg-gradient-to-br from-slate-200 via-slate-100 to-slate-150 overflow-hidden">
    {/* Glass background pattern */}
    <div className="absolute inset-0">
             {/* Subtle glass orbs */}
       <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-slate-300/30 to-slate-400/30 rounded-full blur-3xl"></div>
       <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-slate-200/40 to-slate-300/40 rounded-full blur-3xl"></div>
       
       {/* Grid pattern */}
       <div className="absolute inset-0 bg-[linear-gradient(to_right,#94a3b8_1px,transparent_1px),linear-gradient(to_bottom,#94a3b8_1px,transparent_1px)] bg-[size:32px_32px] opacity-20"></div>
      
      {/* Floating glass particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
                         className="absolute w-2 h-2 bg-slate-400/50 rounded-full backdrop-blur-sm animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
    </div>

         <div className="relative z-10 container mx-auto px-6 py-32 min-h-screen">
       
       {/* Two Column Layout */}
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-screen">
         
         {/* Left Column - Content */}
         <div className="flex flex-col justify-center text-center lg:text-left">
      {/* Glass badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
                 <div className="inline-flex items-center gap-3 px-8 py-4 bg-white/80 backdrop-blur-xl border border-white/60 text-slate-700 font-bold rounded-2xl shadow-xl shadow-slate-400/30">
          <div className="w-2 h-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full animate-pulse"></div>
          ПЕРВАЯ В МИРЕ ПЛАТФОРМА
        </div>
      </motion.div>

      {/* Glass logo container */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        className="mb-12"
      >
        <div className="relative">
          {/* Glass container */}
                     <div className="relative w-40 h-40 bg-white/75 backdrop-blur-2xl border border-white/60 rounded-3xl flex items-center justify-center shadow-2xl shadow-slate-400/40">
            <div className="absolute inset-2 bg-gradient-to-br from-slate-100/50 to-slate-200/50 rounded-2xl"></div>
            <CubeTransparentIcon className="relative w-20 h-20 text-slate-600" />
          </div>
          
          {/* Floating glass elements */}
                     <div className="absolute -top-4 -right-4 w-8 h-8 bg-white/90 backdrop-blur-sm border border-white/70 rounded-full shadow-lg"></div>
           <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-white/85 backdrop-blur-sm border border-white/65 rounded-full shadow-lg"></div>
        </div>
      </motion.div>

      {/* Modern heading */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mb-8"
      >
        <h1 className="text-7xl md:text-9xl font-black text-slate-800 mb-6 leading-none tracking-tight">
          TeleShop
        </h1>
        <div className="text-3xl md:text-4xl font-light text-slate-600 tracking-wide mb-4">
          Революция в
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent font-bold"> E-Commerce</span>
        </div>
        <div className="text-lg md:text-xl text-slate-500 font-light">
          Первый в мире визуальный конструктор Telegram-магазинов
        </div>
      </motion.div>

             {/* Modern subtitle */}
       <motion.p
         initial={{ opacity: 0, y: 30 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.8, delay: 0.6 }}
         className="text-lg md:text-xl text-slate-600 mb-12 max-w-3xl leading-relaxed font-light"
       >
         <span className="text-indigo-600 font-semibold">Полноценные магазины внутри Telegram</span> — без кода, просто <span className="text-purple-600 font-semibold">перетащи и продавай</span>
       </motion.p>

             {/* Glass stats cards */}
       <motion.div
         initial={{ opacity: 0, y: 30 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.8, delay: 0.8 }}
         className="flex flex-wrap justify-center gap-8 mb-16"
       >
         <div className="bg-white/80 backdrop-blur-xl border border-white/60 rounded-2xl p-6 shadow-xl shadow-slate-400/30 text-center min-w-[140px]">
           <div className="text-4xl font-black text-slate-700 mb-2">ПЕРВЫЕ</div>
           <div className="text-slate-500 font-medium">В мире</div>
         </div>
         <div className="bg-white/80 backdrop-blur-xl border border-white/60 rounded-2xl p-6 shadow-xl shadow-slate-400/30 text-center min-w-[140px]">
           <div className="text-4xl font-black text-slate-700 mb-2">0%</div>
           <div className="text-slate-500 font-medium">Конкурентов</div>
         </div>
         <div className="bg-white/80 backdrop-blur-xl border border-white/60 rounded-2xl p-6 shadow-xl shadow-slate-400/30 text-center min-w-[140px]">
           <div className="text-4xl font-black text-slate-700 mb-2">∞</div>
           <div className="text-slate-500 font-medium">Возможностей</div>
         </div>
       </motion.div>

                 {/* Glass CTA Buttons */}
           <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 1 }}
             className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start"
           >
             <Link
               href="/login"
               className="group relative inline-flex items-center gap-4 px-12 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xl font-bold rounded-2xl shadow-2xl shadow-indigo-500/25 hover:shadow-3xl hover:shadow-indigo-500/30 transform hover:-translate-y-1 hover:scale-105 transition-all duration-500"
             >
               <RocketLaunchIcon className="w-7 h-7" />
               СТАТЬ ПЕРВОПРОХОДЦЕМ
               <ArrowRightIcon className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
             </Link>
             
             <button className="group inline-flex items-center gap-4 px-12 py-5 bg-white/80 backdrop-blur-xl border border-white/60 text-slate-700 text-xl font-bold rounded-2xl shadow-xl shadow-slate-400/30 hover:bg-white/90 hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-500">
               <PlayIcon className="w-7 h-7" />
               УВИДЕТЬ ДЕМО
             </button>
           </motion.div>
         </div>

         {/* Right Column - Drag & Drop Demo */}
         <div className="flex justify-center lg:justify-end">
           <DragDropDemo />
         </div>
       </div>

       {/* Glass scroll indicator */}
       <motion.div
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ duration: 1, delay: 1.5 }}
         className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
       >
         <div className="w-8 h-12 bg-white/80 backdrop-blur-xl border border-white/60 rounded-full flex justify-center shadow-lg">
           <div className="w-1.5 h-4 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full mt-2 animate-bounce"></div>
         </div>
       </motion.div>
     </div>

         <style jsx>{`
       @keyframes spin-slow {
         from { transform: rotate(0deg); }
         to { transform: rotate(360deg); }
       }
       @keyframes spin-reverse {
         from { transform: rotate(360deg); }
         to { transform: rotate(0deg); }
       }
       .animate-spin-slow {
         animation: spin-slow 20s linear infinite;
       }
       .animate-spin-reverse {
         animation: spin-reverse 15s linear infinite;
       }
     `}</style>
  </section>
) 