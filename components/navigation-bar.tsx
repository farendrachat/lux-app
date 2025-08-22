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
      { 
        name: 'PCT Family', 
        href: '#pct-family',
        submenu: [
          { name: 'EB2835-B1P1', href: '#eb2835-b1p1' }
        ]
      },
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
  { name: 'Contact Us', href: '#contact' },
]

export function NavigationBar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null)

  const handleHashLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute('href')
    if (href && href.startsWith('#')) {
      // Prevent default to ensure we control the navigation
      e.preventDefault()
      
      // Update the URL immediately
      window.location.hash = href
      
      // Trigger hashchange event immediately
      window.dispatchEvent(new Event('hashchange'))
    }
  }

  const handleMobileLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setIsOpen(false)
    handleHashLinkClick(e)
  }

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-40">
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
                    "flex items-center space-x-1 px-4 py-3 text-lg font-medium transition-all duration-300",
                    "hover:text-blue-600 hover:bg-blue-50 rounded-md transform hover:scale-105",
                    "text-gray-700 border-b-2 border-transparent hover:border-blue-400"
                  )}
                  onClick={handleHashLinkClick}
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
                    "absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200",
                    "opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0",
                    "z-50"
                  )}>
                    <div className="py-3">
                      {item.submenu.map((subitem) => (
                        <div key={subitem.name} className="relative group/sub">
                          <Link
                            href={subitem.href}
                            className={cn(
                              "flex items-center justify-between px-5 py-3 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 border-l-3 border-transparent hover:border-blue-400",
                              subitem.submenu && "pr-8"
                            )}
                            onClick={handleHashLinkClick}
                          >
                            <span>{subitem.name}</span>
                            {subitem.submenu && (
                              <ChevronDown className="h-3 w-3 transform -rotate-90" />
                            )}
                          </Link>
                          {/* Nested Submenu */}
                          {subitem.submenu && (
                            <div className={cn(
                              "absolute top-0 left-full ml-1 w-56 bg-white rounded-lg shadow-xl border border-gray-200",
                              "opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-300 transform translate-x-2 group-hover/sub:translate-x-0",
                              "z-60"
                            )}>
                              <div className="py-2">
                                {subitem.submenu.map((nestedItem) => (
                                  <Link
                                    key={nestedItem.name}
                                    href={nestedItem.href}
                                    className="block px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200"
                                    onClick={handleHashLinkClick}
                                  >
                                    {nestedItem.name}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4 ml-8">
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
                        className="text-xl font-medium transition-colors hover:text-primary"
                        onClick={handleMobileLinkClick}
                      >
                        {item.name}
                      </Link>
                      {item.submenu && (
                        <div className="pl-4 space-y-2">
                          {item.submenu.map((subitem) => (
                            <div key={subitem.name} className="space-y-1">
                              <Link
                                href={subitem.href}
                                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                                onClick={handleMobileLinkClick}
                              >
                                {subitem.name}
                              </Link>
                              {subitem.submenu && (
                                <div className="pl-4 space-y-1">
                                  {subitem.submenu.map((nestedItem) => (
                                    <Link
                                      key={nestedItem.name}
                                      href={nestedItem.href}
                                      className="block text-xs text-muted-foreground hover:text-primary transition-colors pl-2"
                                      onClick={handleMobileLinkClick}
                                    >
                                      → {nestedItem.name}
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}

                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}

