"use client"

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export function WaterDivider() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = 150
    }
    resize()
    window.addEventListener('resize', resize)

    let time = 0
    const waves = [
      { amplitude: 20, frequency: 0.02, speed: 0.03, color: 'rgba(0, 212, 170, 0.3)' },
      { amplitude: 15, frequency: 0.03, speed: 0.02, color: 'rgba(0, 105, 148, 0.3)' },
      { amplitude: 10, frequency: 0.04, speed: 0.04, color: 'rgba(34, 139, 34, 0.2)' },
    ]

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      waves.forEach((wave, index) => {
        ctx.beginPath()
        ctx.moveTo(0, canvas.height)

        for (let x = 0; x <= canvas.width; x += 2) {
          const y = canvas.height / 2 + 
            Math.sin(x * wave.frequency + time * wave.speed + index) * wave.amplitude +
            Math.sin(x * wave.frequency * 2 + time * wave.speed * 1.5) * (wave.amplitude * 0.5)
          ctx.lineTo(x, y)
        }

        ctx.lineTo(canvas.width, canvas.height)
        ctx.closePath()

        const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0)
        gradient.addColorStop(0, wave.color)
        gradient.addColorStop(0.5, wave.color.replace('0.3', '0.5').replace('0.2', '0.4'))
        gradient.addColorStop(1, wave.color)

        ctx.fillStyle = gradient
        ctx.fill()
      })

      time += 1
      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="relative w-full h-[150px] overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />
      
      {/* Floating particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          initial={{
            x: Math.random() * 100 + '%',
            y: Math.random() * 100 + '%',
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            y: [
              Math.random() * 100 + '%',
              Math.random() * 100 + '%',
            ],
            x: [
              Math.random() * 100 + '%',
              Math.random() * 100 + '%',
            ],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
          className="absolute w-2 h-2 rounded-full bg-gradient-to-r from-emerald-400/50 to-cyan-400/50 blur-[2px]"
        />
      ))}
    </div>
  )
}