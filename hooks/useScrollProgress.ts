"use client"

import { useState, useEffect } from 'react'
import { useAppStore } from '@/lib/store'

export function useScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const setGlobalProgress = useAppStore((state) => state.setScrollProgress)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = (window.scrollY / totalHeight) * 100
      setScrollProgress(progress)
      setGlobalProgress(progress)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [setGlobalProgress])

  return scrollProgress
}