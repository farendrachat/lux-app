'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Star, Users, Award } from 'lucide-react'

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* LED-themed background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900" />
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `url('/led-hero-bg.svg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        />
      </div>
      
      {/* LED circuit pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%233b82f6' stroke-width='1' opacity='0.6'%3E%3Cpath d='M10,10 L70,10 L70,30 L50,30 L50,50 L70,50 L70,70 L10,70 L10,50 L30,50 L30,30 L10,30 Z'/%3E%3Ccircle cx='10' cy='10' r='2' fill='%2360a5fa'/%3E%3Ccircle cx='70' cy='70' r='2' fill='%2360a5fa'/%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit bg-blue-600/20 text-blue-300 border-blue-400/50">
                ⚡ High Efficacy Leader
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight text-white">
                HUBEI EVERBRITE
                <span className="block bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">OPTO ELECTRONICS CO. LTD</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-lg">
                Transform your space with cutting-edge LED technology. From residential to commercial projects, 
                we deliver exceptional lighting solutions that combine energy efficiency with stunning aesthetics.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                View Products
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" size="lg" className="border-blue-400/50 text-blue-300 hover:bg-blue-600/20 hover:border-blue-400">
                Download Data
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">8000m²+</div>
                <div className="text-sm text-gray-400">Dust-free Plants</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">10+</div>
                <div className="text-sm text-gray-400">Years Core Team</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">LM-80</div>
                <div className="text-sm text-gray-400">Full Certification</div>
              </div>
            </div>
          </div>

          {/* Right content - LED Product Showcase & Feature cards */}
          <div className="space-y-6">
            {/* LED Product Showcase */}
            <div className="relative">
              <img 
                src="/led-product-showcase.svg" 
                alt="LED Product Showcase" 
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
            
            <Card className="p-6 bg-gradient-to-r from-blue-600/20 to-slate-800/20 border-blue-400/30 backdrop-blur-sm">
              <CardContent className="p-0">
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-blue-600/20 rounded-lg">
                    <Star className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 text-white">Premium Quality</h3>
                    <p className="text-sm text-gray-300">
                      Industry-leading LED products with extended warranties and superior performance.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 bg-gradient-to-r from-slate-800/20 to-blue-600/20 border-blue-400/30 backdrop-blur-sm">
              <CardContent className="p-0">
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-blue-600/20 rounded-lg">
                    <Users className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 text-white">Expert Installation</h3>
                    <p className="text-sm text-gray-300">
                      Certified technicians ensuring perfect installation and optimal performance.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 bg-gradient-to-r from-blue-600/20 to-slate-800/20 border-blue-400/30 backdrop-blur-sm">
              <CardContent className="p-0">
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-blue-600/20 rounded-lg">
                    <Award className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 text-white">Lifetime Support</h3>
                    <p className="text-sm text-gray-300">
                      Comprehensive maintenance and support services for all your LED installations.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

