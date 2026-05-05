import { create } from 'zustand'

interface AppState {
  isLoading: boolean
  setIsLoading: (loading: boolean) => void
  cursorVariant: 'default' | 'hover' | 'click'
  setCursorVariant: (variant: 'default' | 'hover' | 'click') => void
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
  scrollProgress: number
  setScrollProgress: (progress: number) => void
}

export const useAppStore = create<AppState>((set) => ({
  isLoading: true,
  setIsLoading: (loading) => set({ isLoading: loading }),
  cursorVariant: 'default',
  setCursorVariant: (variant) => set({ cursorVariant: variant }),
  menuOpen: false,
  setMenuOpen: (open) => set({ menuOpen: open }),
  scrollProgress: 0,
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
}))