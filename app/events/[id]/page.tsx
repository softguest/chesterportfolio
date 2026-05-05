"use client"

import { useParams, notFound } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, MapPin, Tag } from 'lucide-react'
import { getEventById, getAllEvents } from '@/lib/events'
import { formatDate } from '@/lib/utils'
import { EventGallery } from '@/components/shared/EventGallery'
import { GlassCard } from '@/components/shared/GlassCard'
import { AnimatedHeading } from '@/components/shared/AnimatedText'

export default function EventDetailPage() {
  const params = useParams()
  const event = getEventById(params.id as string)

  if (!event) {
    notFound()
  }

  return (
    <main className="min-h-screen pt-24 pb-20">
      {/* Hero Banner */}
      <section className="relative h-[60vh] min-h-[500px] mb-16">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <img
            src={event.gallery[0]}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f17] via-[#0a1f17]/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1f17]/80 to-transparent" />
        </motion.div>

        {/* Content Overlay */}
        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-4 pb-12">
            {/* Back Button */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Link 
                href="/events"
                className="inline-flex items-center gap-2 text-white/60 hover:text-emerald-400 transition-colors mb-8"
              >
                <ArrowLeft className="w-5 h-5" />
                Back to Events
              </Link>
            </motion.div>

            {/* Event Info */}
            <div className="flex flex-wrap gap-4 mb-6">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/80 backdrop-blur-sm text-white text-sm"
              >
                <Tag className="w-4 h-4" />
                {event.category}
              </motion.span>
            </div>

            <AnimatedHeading 
              as="h1" 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
            >
              {event.title}
            </AnimatedHeading>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-6 text-white/80"
            >
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-400" />
                {formatDate(event.date)}
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-cyan-400" />
                {event.location}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-2xl font-bold text-white mb-6">About This Event</h2>
              <div className="prose prose-invert prose-emerald max-w-none">
                {event.longDescription.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-white/70 mb-4 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>

            {/* Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-16"
            >
              <h2 className="text-2xl font-bold text-white mb-6">Event Gallery</h2>
              <EventGallery images={event.gallery} title={event.title} />
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="sticky top-32"
            >
              <GlassCard className="p-6" glow>
                <h3 className="text-xl font-bold text-white mb-6">Event Details</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-white/5">
                    <Calendar className="w-5 h-5 text-emerald-400 mt-0.5" />
                    <div>
                      <p className="text-white/50 text-sm">Date</p>
                      <p className="text-white">{formatDate(event.date)}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-lg bg-white/5">
                    <MapPin className="w-5 h-5 text-cyan-400 mt-0.5" />
                    <div>
                      <p className="text-white/50 text-sm">Location</p>
                      <p className="text-white">{event.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-lg bg-white/5">
                    <Tag className="w-5 h-5 text-emerald-400 mt-0.5" />
                    <div>
                      <p className="text-white/50 text-sm">Category</p>
                      <p className="text-white">{event.category}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <Link
                    href="/#contact"
                    className="block w-full py-3 px-6 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-600 text-white text-center font-medium hover:from-emerald-500 hover:to-cyan-500 transition-all"
                  >
                    Get in Touch
                  </Link>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  )
}