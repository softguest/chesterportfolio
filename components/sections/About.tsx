"use client"

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Leaf, Target, Heart, Globe } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { AnimatedHeading } from '@/components/shared/AnimatedText'
import { ParallaxSection } from '@/components/shared/ParallaxSection'

const values = [
  {
    icon: Leaf,
    title: 'Sustainability',
    description: 'Committed to creating lasting positive environmental change through sustainable practices.',
  },
  {
    icon: Target,
    title: 'Innovation',
    description: 'Leveraging cutting-edge solutions for environmental challenges.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'Driven by a deep love for our planet and all its ecosystems.',
  },
  {
    icon: Globe,
    title: 'Global Impact',
    description: 'Working towards environmental solutions that benefit communities worldwide.',
  },
]

export function About() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -100])

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Animated Background */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 -z-10"
      >
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-emerald-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-cyan-500/10 rounded-full blur-[100px]" />
      </motion.div>

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-emerald-400 text-sm tracking-[0.3em] uppercase mb-4"
          >
            About Me
          </motion.span>
          <AnimatedHeading className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Protecting Our Planet
          </AnimatedHeading>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Image */}
          <ParallaxSection speed={0.3}>
            <GlassCard className="p-4" glow>
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden">
                <img
                  src="images/plastic01.jpeg"
                  alt="Chesah Afubai Bei"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/50 to-transparent" />
                
                {/* Floating Stats */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="absolute bottom-4 left-4 right-4"
                >
                  <GlassCard className="p-4">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <span className="block text-2xl font-bold text-emerald-400">5+</span>
                        <span className="text-xs text-white/60">Years Experience</span>
                      </div>
                      <div>
                        <span className="block text-2xl font-bold text-cyan-400">20+</span>
                        <span className="text-xs text-white/60">Projects Led</span>
                      </div>
                      <div>
                        <span className="block text-2xl font-bold text-emerald-400">4</span>
                        <span className="text-xs text-white/60">Certifications</span>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              </div>
            </GlassCard>
          </ParallaxSection>

          {/* Text Content */}
          <ParallaxSection speed={0.2} direction="down">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-3xl font-bold text-white mb-6">
                A Passionate Advocate for{' '}
                <span className="text-gradient">Environmental Change</span>
              </h3>
              
              <div className="space-y-4 text-white/70 leading-relaxed">
                <p>
                  As an Environmental Manager with a profound commitment to sustainability, 
                  I have dedicated my career to developing and implementing comprehensive 
                  environmental management strategies that protect our planet while supporting 
                  community development.
                </p>
                <p>
                  With a strong academic foundation in Environmental Management Science and 
                  Environmental Impact Assessment, I bring both theoretical knowledge and 
                  practical expertise to every project I undertake.
                </p>
                <p>
                  My approach combines scientific rigor with community engagement, ensuring 
                  that environmental initiatives are not only effective but also inclusive 
                  and sustainable in the long term.
                </p>
              </div>

              {/* Signature */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="mt-8 pt-6 border-t border-white/10"
              >
                <p className="text-emerald-400 font-script text-2xl italic">
                  Chesah Afubai Bei
                </p>
                <p className="text-white/50 text-sm">Environmental Manager</p>
              </motion.div>
            </motion.div>
          </ParallaxSection>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassCard className="p-6 h-full text-center group" hover>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 mb-4 group-hover:from-emerald-500/30 group-hover:to-cyan-500/30 transition-colors"
                >
                  <value.icon className="w-8 h-8 text-emerald-400" />
                </motion.div>
                <h4 className="text-lg font-semibold text-white mb-2">{value.title}</h4>
                <p className="text-white/60 text-sm">{value.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}