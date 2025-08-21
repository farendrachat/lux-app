'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Star, Users, Award } from 'lucide-react'

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const images = [
    { src: '/PartyLight.jpg', alt: 'Party Light' },
    { src: '/BridgeLight.jpg', alt: 'Bridge Light' },
    { src: '/OfficeLights.jpg', alt: 'Office Lights' },
    { src: '/MinarLight.jpg', alt: 'Minar Light' }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [images.length])



  return (
    <section id="home" className="py-8">
      {/* Slideshow Section */}
      <div className="w-full mb-16">
        <div className="relative w-full">
          <div className="relative h-96 md:h-[500px] overflow-hidden">
            {images.map((image, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  index === currentSlide ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
            
            {/* Slide indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentSlide ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content Section Below Slideshow */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit bg-blue-600/20 text-blue-800 border-blue-400/50">
                ⚡ High Efficacy Leader
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight text-gray-800">
                <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">Everbrite</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-lg">
                Transform your space with cutting-edge LED technology. From residential to commercial projects, 
                we deliver exceptional lighting solutions that combine energy efficiency with stunning aesthetics.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">8000m²+</div>
                <div className="text-sm text-gray-500">Dust-free Plants</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">10+</div>
                <div className="text-sm text-gray-500">Years Core Team</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">LM-80</div>
                <div className="text-sm text-gray-500">Full Certification</div>
              </div>
            </div>
          </div>

          {/* Right content - Feature cards */}
          <div className="space-y-6">
            <Card className="p-6 bg-white border-blue-300 shadow-lg">
              <CardContent className="p-0">
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-blue-600/20 rounded-lg">
                    <Star className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 text-gray-800">Premium Quality</h3>
                    <p className="text-sm text-gray-600">
                      Industry-leading LED products with extended warranties and superior performance.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 bg-white border-blue-300 shadow-lg">
              <CardContent className="p-0">
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-blue-600/20 rounded-lg">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 text-gray-800">Expert Installation</h3>
                    <p className="text-sm text-gray-600">
                      Certified technicians ensuring perfect installation and optimal performance.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 bg-white border-blue-300 shadow-lg">
              <CardContent className="p-0">
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-blue-600/20 rounded-lg">
                    <Award className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 text-gray-800">Lifetime Support</h3>
                    <p className="text-sm text-gray-600">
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

