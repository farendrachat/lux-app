'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { ThemeToggle } from '@/components/theme-toggle'
import { Menu, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Home', href: '#home' },
  { 
    name: 'About Us', 
    href: '#about',
    submenu: [
      { name: 'Company profile', href: '#company-profile' },
      { name: 'CEO', href: '#ceo' },
      { name: 'Advisor to BOD', href: '#advisor' },
      { name: 'COO', href: '#coo' },
      { name: 'Workshop', href: '#workshop' },
      { name: 'Laboratory', href: '#laboratory' },
      { name: 'Qualification honor', href: '#qualification' },
      { name: 'Privacy policy', href: '#privacy' }
    ]
  },
  { 
    name: 'Products', 
    href: '#products',
    submenu: [
      { name: 'PCT Family', href: '#pct-family' },
      { name: 'EMC Family', href: '#emc-family' },
      { name: 'XPH Family', href: '#xph-family' },
      { name: 'PLUS Family', href: '#plus-family' },
      { name: 'MAX Family', href: '#max-family' },
      { name: 'CMN Family', href: '#cmn-family' },
      { name: 'CMO Family', href: '#cmo-family' },
      { name: 'RGBW Family', href: '#rgbw-family' },
      { name: 'MOD Family', href: '#mod-family' },
      { name: 'FLIP Family', href: '#flip-family' },
      { name: 'EMH Family', href: '#emh-family' },
      { name: 'Fusion Family', href: '#fusion-family' },
      { name: 'OTHERS', href: '#others' }
    ]
  },
  { name: 'Cases', href: '#cases' },
  { name: 'Data Download', href: '#data-download' },
  { name: 'Careers', href: '#careers' },
  { name: 'Contact Us', href: '#contact' },
]

export function NavigationBar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null)

  return (
    <nav className="bg-gradient-to-r from-slate-800 to-slate-900 border-b-2 border-blue-600 shadow-lg sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-center">
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <div 
                key={item.name} 
                className="relative group"
                onMouseEnter={() => item.submenu && setActiveSubmenu(item.name)}
                onMouseLeave={() => setActiveSubmenu(null)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-1 px-4 py-3 text-sm font-medium transition-all duration-300",
                    "hover:text-blue-400 hover:bg-blue-600/20 rounded-md transform hover:scale-105",
                    "text-white border-b-2 border-transparent hover:border-blue-400"
                  )}
                >
                  <span>{item.name}</span>
                  {item.submenu && (
                    <ChevronDown className={cn(
                      "h-4 w-4 transition-transform duration-200",
                      activeSubmenu === item.name && "rotate-180"
                    )} />
                  )}
                </Link>
                
                {/* Desktop Submenu */}
                {item.submenu && (
                  <div className={cn(
                    "absolute top-full left-0 mt-2 w-64 bg-gradient-to-b from-slate-800 to-slate-900 rounded-lg shadow-2xl border border-blue-600/30",
                    "opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0",
                    "z-50"
                  )}>
                    <div className="py-3">
                      {item.submenu.map((subitem) => (
                        <Link
                          key={subitem.name}
                          href={subitem.href}
                          className="block px-5 py-3 text-sm text-gray-200 hover:bg-blue-600/30 hover:text-blue-300 transition-all duration-200 border-l-3 border-transparent hover:border-blue-400"
                        >
                          {subitem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4 ml-8">
            <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-6 py-2 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              Get Quote
            </Button>
            <ThemeToggle />
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex items-center space-x-2 w-full justify-end">
            <ThemeToggle />
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col space-y-4 mt-6">
                  {navigation.map((item) => (
                    <div key={item.name} className="space-y-2">
                      <Link
                        href={item.href}
                        className="text-lg font-medium transition-colors hover:text-primary"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </Link>
                      {item.submenu && (
                        <div className="pl-4 space-y-2">
                          {item.submenu.map((subitem) => (
                            <Link
                              key={subitem.name}
                              href={subitem.href}
                              className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                              onClick={() => setIsOpen(false)}
                            >
                              {subitem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  <Button className="mt-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-lg shadow-lg">
                    Get Quote
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}

