"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Check, Loader2 } from 'lucide-react'
import { GlassCard } from './GlassCard'

export function ContactForm() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    
    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormState({ name: '', email: '', subject: '', message: '' })
    }, 3000)
  }

  const inputClasses = `
    w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 
    text-white placeholder-transparent focus:outline-none focus:border-emerald-500/50 
    focus:bg-white/10 transition-all duration-300
  `

  return (
    <GlassCard className="p-8" glow>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Field */}
        <div className="relative">
          <input
            type="text"
            id="name"
            value={formState.name}
            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
            onFocus={() => setFocusedField('name')}
            onBlur={() => setFocusedField(null)}
            className={inputClasses}
            placeholder="Name"
            required
          />
          <motion.label
            htmlFor="name"
            animate={{
              y: formState.name || focusedField === 'name' ? -24 : 0,
              scale: formState.name || focusedField === 'name' ? 0.85 : 1,
              color: focusedField === 'name' ? '#00d4aa' : 'rgba(255,255,255,0.5)',
            }}
            className="absolute left-4 top-3 text-white/50 pointer-events-none origin-left transition-all"
          >
            Your Name
          </motion.label>
        </div>

        {/* Email Field */}
        <div className="relative">
          <input
            type="email"
            id="email"
            value={formState.email}
            onChange={(e) => setFormState({ ...formState, email: e.target.value })}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            className={inputClasses}
            placeholder="Email"
            required
          />
          <motion.label
            htmlFor="email"
            animate={{
              y: formState.email || focusedField === 'email' ? -24 : 0,
              scale: formState.email || focusedField === 'email' ? 0.85 : 1,
              color: focusedField === 'email' ? '#00d4aa' : 'rgba(255,255,255,0.5)',
            }}
            className="absolute left-4 top-3 text-white/50 pointer-events-none origin-left transition-all"
          >
            Your Email
          </motion.label>
        </div>

        {/* Subject Field */}
        <div className="relative">
          <input
            type="text"
            id="subject"
            value={formState.subject}
            onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
            onFocus={() => setFocusedField('subject')}
            onBlur={() => setFocusedField(null)}
            className={inputClasses}
            placeholder="Subject"
            required
          />
          <motion.label
            htmlFor="subject"
            animate={{
              y: formState.subject || focusedField === 'subject' ? -24 : 0,
              scale: formState.subject || focusedField === 'subject' ? 0.85 : 1,
              color: focusedField === 'subject' ? '#00d4aa' : 'rgba(255,255,255,0.5)',
            }}
            className="absolute left-4 top-3 text-white/50 pointer-events-none origin-left transition-all"
          >
            Subject
          </motion.label>
        </div>

        {/* Message Field */}
        <div className="relative">
          <textarea
            id="message"
            value={formState.message}
            onChange={(e) => setFormState({ ...formState, message: e.target.value })}
            onFocus={() => setFocusedField('message')}
            onBlur={() => setFocusedField(null)}
            className={`${inputClasses} min-h-[150px] resize-none`}
            placeholder="Message"
            required
          />
          <motion.label
            htmlFor="message"
            animate={{
              y: formState.message || focusedField === 'message' ? -24 : 0,
              scale: formState.message || focusedField === 'message' ? 0.85 : 1,
              color: focusedField === 'message' ? '#00d4aa' : 'rgba(255,255,255,0.5)',
            }}
            className="absolute left-4 top-3 text-white/50 pointer-events-none origin-left transition-all"
          >
            Your Message
          </motion.label>
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={isSubmitting || isSubmitted}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`
            relative w-full py-4 px-6 rounded-xl font-medium text-white
            overflow-hidden transition-all duration-300
            ${isSubmitted 
              ? 'bg-emerald-500' 
              : 'bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500'
            }
            disabled:cursor-not-allowed
          `}
        >
          <motion.span
            initial={false}
            animate={{
              y: isSubmitting ? -40 : 0,
              opacity: isSubmitting ? 0 : 1,
            }}
            className="flex items-center justify-center gap-2"
          >
            {isSubmitted ? (
              <>
                <Check className="w-5 h-5" />
                Message Sent!
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Send Message
              </>
            )}
          </motion.span>
          
          {isSubmitting && (
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Loader2 className="w-6 h-6 animate-spin" />
            </motion.div>
          )}
        </motion.button>
      </form>
    </GlassCard>
  )
}