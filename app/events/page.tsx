"use client"

import { motion } from 'framer-motion'
import { EventCard } from '@/components/shared/EventCard'
import { AnimatedHeading } from '@/components/shared/AnimatedText'
import { getAllEvents } from '@/lib/events'

export default function EventsPage() {
  const events = getAllEvents()

  return (
    <main className="min-h-screen pt-32 pb-20">
      {/* Hero Section */}
      <section className="relative mb-20">
        {/* Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[150px]" />
        </div>

        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block text-emerald-400 text-sm tracking-[0.3em] uppercase mb-4"
            >
              Portfolio
            </motion.span>
            
            <AnimatedHeading 
              as="h1"
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
            >
              Environmental Events
            </AnimatedHeading>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-white/60 text-lg"
            >
              Explore the environmental initiatives, workshops, and conferences 
              that I have organized and participated in throughout my career.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>
      </section>
    </main>
  )
}