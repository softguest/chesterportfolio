"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Leaf, Heart, ArrowUp } from 'lucide-react'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-[#061510] border-t border-white/10">
      {/* Decorative Wave */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />

      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-white">Chesah Afubai Bei</span>
            </Link>
            <p className="text-white/60 max-w-md">
              Environmental Manager dedicated to creating sustainable solutions 
              and fostering environmental awareness in communities across Cameroon.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['About', 'Qualifications', 'Events', 'Contact'].map((link) => (
                <li key={link}>
                  <Link 
                    href={`/#${link.toLowerCase()}`}
                    className="text-white/60 hover:text-emerald-400 transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-white/60">
              <li>
                <a href="tel:+237670724164" className="hover:text-emerald-400 transition-colors">
                  +237 670 724 164
                </a>
              </li>
              <li>
                <a href="mailto:chesahafubai4@gmail.com" className="hover:text-emerald-400 transition-colors">
                  chesahafubai4@gmail.com
                </a>
              </li>
              <li>Cameroon</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10">
          <p className="text-white/40 text-sm flex items-center gap-1">
            © {new Date().getFullYear()} Chesah Afubai Bei. Made with 
            <Heart className="w-4 h-4 text-red-400" /> 
            for the planet.
          </p>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="mt-4 md:mt-0 p-3 rounded-full bg-white/5 hover:bg-emerald-500/20 transition-colors"
          >
            <ArrowUp className="w-5 h-5 text-emerald-400" />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}