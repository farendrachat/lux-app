import { LogoHeader } from '@/components/logo-header'
import { NavigationBar } from '@/components/navigation-bar'
import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { ProductsSection } from '@/components/services-section'
import { PortfolioSection } from '@/components/portfolio-section'
import { ContactSection } from '@/components/contact-section'
import { Footer } from '@/components/footer'

export default function Home() {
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
    </div>
  )
}