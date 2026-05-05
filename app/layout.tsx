import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { LoadingScreen } from '@/components/shared/LoadingScreen'
import { ScrollProgress } from '@/components/shared/ScrollProgress'
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'Chesah Afubai Bei | Environmental Manager',
  description: 'Environmental Manager and Sustainability Advocate dedicated to protecting our planet through innovative environmental management strategies.',
  keywords: ['Environmental Manager', 'Sustainability', 'Cameroon', 'Environmental Impact Assessment'],
  authors: [{ name: 'Chesah Afubai Bei' }],
  openGraph: {
    title: 'Chesah Afubai Bei | Environmental Manager',
    description: 'Environmental Manager and Sustainability Advocate',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-[#0a1f17] noise`}>
        <SmoothScrollProvider>
          <LoadingScreen />
          <ScrollProgress />
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  )
}