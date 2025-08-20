'use client'

import { Phone, Mail } from 'lucide-react'

export function ContactBar() {
  return (
    <div className="hidden md:block bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-2">
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span>+1 650-668-4570</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>sales@manluxled.com</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span>Follow us on social media</span>
          </div>
        </div>
      </div>
    </div>
  )
}

