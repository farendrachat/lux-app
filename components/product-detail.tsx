'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Download, ArrowLeft, Eye } from 'lucide-react'

interface ProductDetailProps {
  productId: string
  isVisible: boolean
  onClose: () => void
}

export function ProductDetail({ productId, isVisible, onClose }: ProductDetailProps) {
  if (!isVisible || productId !== 'eb2835-b1p1') return null

  const productData = {
    name: 'EB2835-B1P1',
    overview: 'PCT EB2835-B1P1',
    family: 'PCT Family',
    specifications: {
      'Forward Voltage': '3.0-3.4V',
      'Forward Current': '150mA',
      'Luminous Flux': '60-70 lm',
      'Color Temperature': '5700K',
      'CRI': '≥80',
      'Viewing Angle': '120°',
      'Package Size': '2.8 × 3.5 × 0.8mm',
      'Thermal Resistance': '≤10°C/W',
      'Operating Temperature': '-40°C to +105°C',
      'Reverse Voltage': '5V',
      'ESD': '2KV (HBM)',
      'Reflow Temperature': '260°C'
    },
    features: [
      'High efficacy LED with excellent performance',
      'Compact 2835 package design',
      'Wide operating temperature range',
      'High reliability and long lifespan',
      'RoHS compliant',
      'Suitable for general lighting applications'
    ],
    applications: [
      'General lighting',
      'Commercial lighting',
      'Residential lighting',
      'Industrial lighting',
      'Street lighting',
      'Architectural lighting'
    ]
  }

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = '/Datasheet/EB2835-B1P1- Datasheet.pdf'
    link.download = 'EB2835-B1P1-Datasheet.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 overflow-y-auto">
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-lg shadow-2xl">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClose}
                    className="text-white hover:bg-white/20"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back
                  </Button>
                  <div>
                    <Badge className="bg-white/20 text-white mb-2">
                      {productData.family}
                    </Badge>
                    <h1 className="text-3xl font-bold">{productData.name}</h1>
                    <p className="text-white/90 mt-1">{productData.overview}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Button
                    onClick={handleDownload}
                    className="bg-white text-blue-600 hover:bg-gray-100 font-semibold"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Datasheet
                  </Button>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Overview */}
                <div className="lg:col-span-2 space-y-8">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Eye className="h-5 w-5 text-blue-600" />
                        <span>Overview</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <h3 className="text-xl font-semibold mb-4">{productData.overview}</h3>
                      <p className="text-gray-600 mb-6">
                        The EB2835-B1P1 is a high-performance LED from our PCT family, designed for 
                        excellent reliability and efficiency. This compact 2835 package LED delivers 
                        superior luminous output with excellent thermal management characteristics.
                      </p>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold mb-3 text-gray-800">Key Features</h4>
                          <ul className="space-y-2">
                            {productData.features.map((feature, index) => (
                              <li key={index} className="flex items-start space-x-2">
                                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                                <span className="text-sm text-gray-600">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-3 text-gray-800">Applications</h4>
                          <ul className="space-y-2">
                            {productData.applications.map((application, index) => (
                              <li key={index} className="flex items-start space-x-2">
                                <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                                <span className="text-sm text-gray-600">{application}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Specifications */}
                <div>
                  <Card className="sticky top-6">
                    <CardHeader>
                      <CardTitle className="text-lg">Product Specifications</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {Object.entries(productData.specifications).map(([key, value]) => (
                          <div key={key} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                            <span className="text-sm font-medium text-gray-700">{key}</span>
                            <span className="text-sm text-gray-900 font-semibold">{value}</span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="mt-6 pt-4 border-t">
                        <h4 className="font-semibold mb-3">Downloads</h4>
                        <Button
                          onClick={handleDownload}
                          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          EB2835-B1P1 Datasheet
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

