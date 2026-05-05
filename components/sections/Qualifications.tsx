"use client"

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { GraduationCap, Award, Calendar } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { AnimatedHeading } from '@/components/shared/AnimatedText'

const qualifications = [
  {
    id: 1,
    degree: 'BSc in Environmental Management Science',
    institution: 'Finistech Institute',
    year: '2024',
    description: 'Comprehensive study of environmental systems, policy, and sustainable development practices.',
    icon: GraduationCap,
    color: 'emerald',
  },
  {
    id: 2,
    degree: 'HND in Environmental Impact Assessment',
    institution: 'Finistech Institute',
    year: '2023',
    description: 'Specialized training in conducting and evaluating environmental impact assessments.',
    icon: Award,
    color: 'cyan',
  },
  {
    id: 3,
    degree: 'Advanced Level Certificate',
    institution: 'Government Bilingual High School Etoug-Ebe',
    year: '2019',
    description: 'Strong foundation in Arts.',
    icon: GraduationCap,
    color: 'emerald',
  },
  {
    id: 4,
    degree: 'Ordinary Level Certificate',
    institution: 'Government Bilingual High School Etoug-Ebe',
    year: '2017',
    description: 'Fundamental education with early interest in environmental sciences.',
    icon: Award,
    color: 'cyan',
  },
]

export function Qualifications() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section 
      id="qualifications" 
      ref={containerRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-emerald-400 text-sm tracking-[0.3em] uppercase mb-4"
          >
            Education
          </motion.span>
          <AnimatedHeading className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Academic Journey
          </AnimatedHeading>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-white/60 max-w-2xl mx-auto"
          >
            A continuous pursuit of knowledge in environmental sciences and management
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-emerald-500 to-cyan-500"
            />
          </div>

          {/* Timeline Items */}
          <div className="space-y-24">
            {qualifications.map((qual, index) => (
              <motion.div
                key={qual.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center gap-8 ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                {/* Content Card */}
                <div className="flex-1">
                  <GlassCard className="p-6" glow hover>
                    <div className="flex items-start gap-4">
                      <div className={`
                        p-3 rounded-xl 
                        ${qual.color === 'emerald' 
                          ? 'bg-emerald-500/20 text-emerald-400' 
                          : 'bg-cyan-500/20 text-cyan-400'
                        }
                      `}>
                        <qual.icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 text-white/50 text-sm mb-2">
                          <Calendar className="w-4 h-4" />
                          {qual.year}
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-1">
                          {qual.degree}
                        </h3>
                        <p className="text-emerald-400 text-sm mb-3">{qual.institution}</p>
                        <p className="text-white/60 text-sm">{qual.description}</p>
                      </div>
                    </div>
                  </GlassCard>
                </div>

                {/* Timeline Node */}
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className={`
                    relative z-10 w-12 h-12 rounded-full flex items-center justify-center
                    ${qual.color === 'emerald' 
                      ? 'bg-emerald-500' 
                      : 'bg-cyan-500'
                    }
                    shadow-lg
                  `}
                  style={{
                    boxShadow: qual.color === 'emerald' 
                      ? '0 0 30px rgba(16, 185, 129, 0.5)' 
                      : '0 0 30px rgba(6, 182, 212, 0.5)'
                  }}
                >
                  <span className="text-white font-bold text-sm">{qual.year.slice(-2)}</span>
                </motion.div>

                {/* Empty Space */}
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}