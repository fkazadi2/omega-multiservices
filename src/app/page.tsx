'use client'

import Header from '@/components/Header'
import ModernHero from '@/components/ModernHero'
import StatsSection from '@/components/StatsSection'
import ModernServices from '@/components/ModernServices'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <ModernHero />
      <StatsSection />
      <ModernServices />
      <Footer />
    </main>
  )
}
