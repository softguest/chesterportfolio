"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { EventCard } from '@/components/shared/EventCard'
import { AnimatedHeading } from '@/components/shared/AnimatedText'
import { getFeaturedEvents } from '@/lib/events'

export function FeaturedEvents() {
  const featuredEvents = getFeaturedEvents().slice(0, 3)

  return (
    <section id="events" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1f17] via-[#0a2520] to-[#0a1f17]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-emerald-400 text-sm tracking-[0.3em] uppercase mb-4"
            >
              Portfolio
            </motion.span>
            <AnimatedHeading className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
              Featured Events
            </AnimatedHeading>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Link 
              href="/events"
              className="group inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors mt-6 md:mt-0"
            >
              View All Events
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredEvents.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}