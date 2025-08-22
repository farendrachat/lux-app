'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Download, ArrowLeft } from 'lucide-react'
import Image from 'next/image'

interface ProductDetailProps {
  productId: string
  isVisible: boolean
  onClose: () => void
}

export function ProductDetail({ productId, isVisible, onClose }: ProductDetailProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'specification'>('overview')

  if (!isVisible || productId !== 'eb2835-b1p1') return null

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = '/Datasheet/File/EB2835-B1P1- Datasheet.pdf'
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
            {/* Breadcrumb Navigation */}
            <div className="bg-gray-50 px-6 py-3 rounded-t-lg border-b">
              <nav className="flex text-sm text-gray-600">
                <span>Home</span>
                <span className="mx-2">»</span>
                <span>Products</span>
                <span className="mx-2">»</span>
                <span className="text-gray-900">PCT Family</span>
              </nav>
            </div>

            {/* Tabs */}
            <div className="border-b">
              <div className="flex">
                <button
                  className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === 'overview'
                      ? 'border-blue-600 text-blue-600 bg-blue-50'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                  onClick={() => setActiveTab('overview')}
                >
                  OVERVIEW
                </button>
                <button
                  className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === 'specification'
                      ? 'border-blue-600 text-blue-600 bg-blue-50'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                  onClick={() => setActiveTab('specification')}
                >
                  PRODUCT SPECIFICATION
                </button>
                <div className="ml-auto flex items-center px-6">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={onClose}
                    className="mr-4"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back
                  </Button>
                  <Button
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6"
                  >
                    EVERBRITE
                  </Button>
                </div>
              </div>
            </div>

            {/* Header with Product Title */}
            <div className="px-6 py-4 bg-gray-50 border-b">
              <h1 className="text-2xl font-bold text-gray-900">PCT 2835-A13A</h1>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {activeTab === 'overview' && (
                <div className="flex items-start justify-between">
                  {/* Left: Title */}
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">
                      PCT EB2835-B1P1
                    </h2>
                  </div>
                  
                  {/* Right: Image */}
                  <div className="flex-shrink-0 ml-8">
                    <div className="w-64 h-64 relative">
                      <Image
                        src="/Datasheet/Image/2835-B1P1.jpg"
                        alt="PCT EB2835-B1P1"
                        fill
                        sizes="256px"
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'specification' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    Product Specification
                  </h2>
                  
                  <div className="overflow-x-auto">
                    <table className="min-w-full border border-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                            Data Name
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                            File Type
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                            Download
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            EB2835-B1P1
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            PDF
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={handleDownload}
                              className="text-blue-600 hover:text-blue-800 hover:bg-blue-50"
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

