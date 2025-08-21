'use client'

import Link from 'next/link'
import Image from 'next/image'

export function LogoHeader() {
  return (
    <div className="bg-background border-b shadow-sm">
      <div className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-4">
            <Image
              src="/EverbriteLogo1.jpg"
              alt="EverBrite Logo"
              width={80}
              height={80}
              className="h-16 w-auto object-contain"
              style={{ imageRendering: 'crisp-edges' }}
              priority
              quality={100}
              unoptimized
            />
          </Link>
          <div className="text-right">
            <span className="text-2xl md:text-3xl font-bold text-blue-600">HUBEI EVERBRITE OPTO ELECTRONICS CO. LTD</span>
          </div>
        </div>
      </div>
    </div>
  )
}

