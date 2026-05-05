"use client"

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '@/lib/store'

export function LoadingScreen() {
  const { isLoading, setIsLoading } = useAppStore()
  const [progress, setProgress] = useState(0)
  const [particles, setParticles] = useState<
    { x: number; y: number; delay: number; duration: number }[]
  >([])

  // ✅ Generate particles ONLY on client
  useEffect(() => {
    const generated = Array.from({ length: 20 }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: window.innerHeight + 100,
      delay: Math.random() * 2,
      duration: Math.random() * 3 + 2,
    }))
    setParticles(generated)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => setIsLoading(false), 500)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 100)

    return () => clearInterval(interval)
  }, [setIsLoading])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a1f17]"
        >
          {/* your existing UI stays unchanged */}

          {/* ✅ SAFE particles */}
          {particles.map((p, i) => (
            <motion.div
              key={i}
              initial={{
                x: p.x,
                y: p.y,
                opacity: 0,
              }}
              animate={{
                y: -100,
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: "linear",
              }}
              className="absolute w-1 h-1 bg-emerald-400 rounded-full"
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}