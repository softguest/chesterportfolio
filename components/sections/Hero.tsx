"use client"

import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronDown, Leaf, Droplets, Globe2 } from 'lucide-react'
import { Scene } from '@/components/three/Scene'
import { AnimatedText } from '@/components/shared/AnimatedText'

gsap.registerPlugin(ScrollTrigger)

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 300])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate floating icons
      gsap.to('.floating-icon', {
        y: -20,
        duration: 2,
        ease: 'power1.inOut',
        stagger: 0.3,
        repeat: -1,
        yoyo: true,
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <motion.section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ opacity }}
    >
      {/* 3D Background */}
      <Scene />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a1f17] pointer-events-none" />

      {/* Content */}
      <motion.div 
        style={{ y, scale }}
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
      >
        {/* Floating Icons */}
        <div className="absolute -left-20 top-1/4 floating-icon opacity-30">
          <Leaf className="w-12 h-12 text-emerald-400" />
        </div>
        <div className="absolute -right-20 top-1/3 floating-icon opacity-30">
          <Droplets className="w-10 h-10 text-cyan-400" />
        </div>
        <div className="absolute -left-10 bottom-1/4 floating-icon opacity-20">
          <Globe2 className="w-8 h-8 text-emerald-300" />
        </div>

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <motion.span 
            className="inline-block text-emerald-400 text-lg md:text-xl tracking-[0.3em] uppercase mb-6"
            initial={{ opacity: 0, letterSpacing: '0.5em' }}
            animate={{ opacity: 1, letterSpacing: '0.3em' }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            Welcome to My World
          </motion.span>
        </motion.div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 overflow-hidden">
          <AnimatedText 
            text="Chesah Afubai Bei" 
            className="text-gradient"
            delay={0.3}
          />
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mb-8"
        >
          <p className="text-xl md:text-2xl lg:text-3xl text-white/80">
            <span className="text-emerald-400">Environmental Manager</span>
            <span className="mx-4 text-white/30">|</span>
            <span className="text-cyan-400">Sustainability Advocate</span>
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="text-lg text-white/60 max-w-2xl mx-auto mb-12"
        >
          Dedicated to protecting our planet through innovative environmental 
          management strategies and sustainable development practices.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="#about"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-emerald-600 to-cyan-600 text-white font-medium hover:from-emerald-500 hover:to-cyan-500 transition-all shadow-lg shadow-emerald-500/25"
          >
            Discover My Journey
          </motion.a>
          <motion.a
            href="/events"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full border border-emerald-500/50 text-emerald-400 font-medium hover:bg-emerald-500/10 transition-all"
          >
            View Events
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center text-white/50"
        >
          <span className="text-sm mb-2">Scroll to Explore</span>
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.div>
    </motion.section>
  )
}