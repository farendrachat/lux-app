'use client'

import { useState, useEffect } from 'react'
import { LogoHeader } from '@/components/logo-header'
import { NavigationBar } from '@/components/navigation-bar'
import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { ProductsSection } from '@/components/services-section'
import { PortfolioSection } from '@/components/portfolio-section'
import { ContactSection } from '@/components/contact-section'
import { Footer } from '@/components/footer'
import { ProductDetail } from '@/components/product-detail'

export default function Home() {
  const [activeProduct, setActiveProduct] = useState<string | null>(null)

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1)
      if (hash === 'eb2835-b1p1') {
        setActiveProduct('eb2835-b1p1')
      } else {
        setActiveProduct(null)
      }
    }

    // Check initial hash
    handleHashChange()
    
    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange)
    
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const handleCloseProduct = () => {
    setActiveProduct(null)
    window.history.pushState(null, '', window.location.pathname)
  }

  return (
    <div className="min-h-screen bg-background">
      <LogoHeader />
      <NavigationBar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <PortfolioSection />
        <ContactSection />
      </main>
      <Footer />
      
      {/* Product Detail Overlay */}
      <ProductDetail
        productId={activeProduct || ''}
        isVisible={!!activeProduct}
        onClose={handleCloseProduct}
      />
    </div>
  )
}