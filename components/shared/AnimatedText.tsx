"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Variants } from "framer-motion";


interface AnimatedTextProps {
  text: string
  className?: string
  delay?: number
  type?: 'words' | 'chars' | 'lines'
}

export function AnimatedText({ 
  text, 
  className = '', 
  delay = 0,
  type = 'words' 
}: AnimatedTextProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const words = text.split(' ')

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: delay,
      },
    },
  }

//   const wordVariants = {
//     hidden: { 
//       opacity: 0, 
//       y: 50,
//       rotateX: -90,
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       rotateX: 0,
//       transition: {
//         type: 'spring',
//         damping: 12,
//         stiffness: 100,
//       },
//     },
//   }

const wordVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 50,
    rotateX: -90,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      type: "spring",
      damping: 12,
      stiffness: 100,
    },
  },
};

  return (
    <motion.span
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={`inline-flex flex-wrap ${className}`}
      style={{ perspective: 1000 }}
    >
      {words.map((word, index) => (
        <motion.span
          key={index}
          variants={wordVariants}
          className="inline-block mr-[0.25em]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  )
}

interface AnimatedHeadingProps {
  children: string
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'h4'
}

export function AnimatedHeading({ 
  children, 
  className = '',
  as: Component = 'h2'
}: AnimatedHeadingProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <Component ref={ref} className={className}>
      <motion.span
        initial={{ opacity: 0, y: 100, skewY: 7 }}
        animate={isInView ? { opacity: 1, y: 0, skewY: 0 } : {}}
        transition={{ 
          duration: 0.8, 
          ease: [0.76, 0, 0.24, 1] 
        }}
        className="inline-block"
      >
        {children}
      </motion.span>
    </Component>
  )
}