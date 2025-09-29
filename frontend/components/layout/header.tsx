"use client"

import { Button } from "@/components/ui/button"
import { Heart, Menu, X } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false)
      }
    }

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Element
      if (isMenuOpen && !target.closest("header")) {
        setIsMenuOpen(false)
      }
    }

    if (isMenuOpen) {
      document.addEventListener("keydown", handleEscape)
      document.addEventListener("click", handleClickOutside)
      // Prevent body scroll when menu is open
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.removeEventListener("click", handleClickOutside)
      document.body.style.overflow = "unset"
    }
  }, [isMenuOpen])

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        isScrolled
          ? "bg-background/98 backdrop-blur-md shadow-sm"
          : "bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      }`}
    >
      <div className="container-responsive flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex items-center space-x-2 hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-md p-1"
        >
          <Heart className="h-8 w-8 text-primary transition-transform hover:scale-110" />
          <span className="text-xl font-bold text-foreground hidden sm:inline">Healthy Family Care</span>
          <span className="text-lg font-bold text-foreground sm:hidden">HFC</span>
        </Link>

        {/* Desktop Navigation - Updated hover states for better contrast */}
        <nav className="hidden md:flex items-center space-x-1">
          <Link
            href="/"
            className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            About
          </Link>
          <Link
            href="/services"
            className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            Services
          </Link>
          <Link
            href="/doctors"
            className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            Doctors
          </Link>
          <Link
            href="/appointment"
            className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            Appointment
          </Link>
          <Link
            href="/contact"
            className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            Contact
          </Link>
          <Link
            href="/faq"
            className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            FAQ
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="sm"
          className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center hover:bg-primary/10 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          <div className="relative w-5 h-5">
            <Menu
              className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${
                isMenuOpen ? "opacity-0 rotate-180" : "opacity-100 rotate-0"
              }`}
            />
            <X
              className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${
                isMenuOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-180"
              }`}
            />
          </div>
        </Button>
      </div>

      {/* Mobile Navigation - Updated hover states for better contrast */}
      <div
        className={`md:hidden border-t bg-background/98 backdrop-blur-md transition-all duration-300 ease-out ${
          isMenuOpen ? "max-h-96 opacity-100 mobile-menu-enter" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <nav className="container-responsive py-4 space-y-1">
          <Link
            href="/"
            className="block px-3 py-3 text-base font-medium text-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-all duration-200 min-h-[44px] flex items-center"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/about"
            className="block px-3 py-3 text-base font-medium text-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-all duration-200 min-h-[44px] flex items-center"
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="/services"
            className="block px-3 py-3 text-base font-medium text-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-all duration-200 min-h-[44px] flex items-center"
            onClick={() => setIsMenuOpen(false)}
          >
            Services
          </Link>
          <Link
            href="/doctors"
            className="block px-3 py-3 text-base font-medium text-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-all duration-200 min-h-[44px] flex items-center"
            onClick={() => setIsMenuOpen(false)}
          >
            Doctors
          </Link>
          <Link
            href="/appointment"
            className="block px-3 py-3 text-base font-medium text-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-all duration-200 min-h-[44px] flex items-center"
            onClick={() => setIsMenuOpen(false)}
          >
            Appointment
          </Link>
          <Link
            href="/contact"
            className="block px-3 py-3 text-base font-medium text-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-all duration-200 min-h-[44px] flex items-center"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </Link>
          <Link
            href="/faq"
            className="block px-3 py-3 text-base font-medium text-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-all duration-200 min-h-[44px] flex items-center"
            onClick={() => setIsMenuOpen(false)}
          >
            FAQ
          </Link>
        </nav>
      </div>
    </header>
  )
}
