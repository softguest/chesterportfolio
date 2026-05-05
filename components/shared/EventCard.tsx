"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, MapPin, ArrowRight } from 'lucide-react'
import { GlassCard } from './GlassCard'
import { formatDate } from '@/lib/utils'
import type { Event } from '@/lib/events'

interface EventCardProps {
  event: Event
  index: number
}

export function EventCard({ event, index }: EventCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        ease: [0.76, 0, 0.24, 1]
      }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <Link href={`/events/${event.id}`}>
        <GlassCard className="group cursor-pointer h-full" glow>
          {/* Image */}
          <div className="relative h-56 overflow-hidden rounded-t-2xl">
            <motion.img
              src={event.gallery[0]}
              alt={event.title}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            
            {/* Category Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="absolute top-4 left-4 px-3 py-1 rounded-full bg-emerald-500/80 backdrop-blur-sm text-xs font-medium text-white"
            >
              {event.category}
            </motion.div>

            {/* Featured Badge */}
            {event.featured && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="absolute top-4 right-4 px-3 py-1 rounded-full bg-cyan-500/80 backdrop-blur-sm text-xs font-medium text-white"
              >
                Featured
              </motion.div>
            )}
          </div>

          {/* Content */}
          <div className="p-6">
            <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-emerald-400 transition-colors">
              {event.title}
            </h3>

            <div className="flex flex-wrap gap-4 mb-4 text-sm text-white/60">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-400" />
                {formatDate(event.date)}
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" />
                {event.location}
              </div>
            </div>

            <p className="text-white/70 text-sm line-clamp-3 mb-4">
              {event.description}
            </p>

            <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium group-hover:gap-4 transition-all">
              View Details
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </GlassCard>
      </Link>
    </motion.div>
  )
}