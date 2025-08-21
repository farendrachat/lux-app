import Link from 'next/link'
import Image from 'next/image'
import { Separator } from '@/components/ui/separator'
import { MapPin, Phone, Mail } from 'lucide-react'

export function Footer() {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Cases', href: '#cases' },
    { name: 'Contact Us', href: '#contact' },
  ]

  const services = [
    { name: 'PCT Family', href: '#products' },
    { name: 'XPH Family', href: '#products' },
    { name: 'EMC Family', href: '#products' },
    { name: 'MAX Family', href: '#products' },
    { name: 'Data Download', href: '#data-download' },
  ]



  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Image
                src="/EverbriteLogo1.jpg"
                alt="EverBrite Logo"
                width={32}
                height={32}
                className="h-8 w-auto object-contain"
                style={{ imageRendering: 'crisp-edges' }}
                quality={100}
                unoptimized
              />
              <div className="flex flex-col">
                              <span className="text-lg font-bold leading-tight">Everbrite</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Based in USA, with Innovations from Silicon Valley in California, EVERBRITE is High Efficacy Leader 
              focusing on the research, development and design of high efficiency optoelectronic products.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span>NO 9, XING XI ROAD, HUBEI TOWN, HUBEI DISTRICT, CHINA</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span>+1 650-668-4570</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span>sales@manluxled.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link 
                    href={service.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>


        </div>

        <Separator className="mb-6" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-muted-foreground">
            All rights reserved © EVERBRITE INC. 2023.
          </div>

        </div>

        {/* Certification Badges */}
        <div className="mt-6 pt-6 border-t border-border/40">
          <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <div className="w-4 h-4 bg-green-500 rounded-full" />
              <span>Energy Star Certified</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-4 h-4 bg-blue-500 rounded-full" />
              <span>UL Listed</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-4 h-4 bg-purple-500 rounded-full" />
              <span>FCC Compliant</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-4 h-4 bg-orange-500 rounded-full" />
              <span>RoHS Certified</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

