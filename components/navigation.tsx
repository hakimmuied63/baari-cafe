"use client"

import { useState } from "react"
import { MenuIcon, X } from "lucide-react"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const handleNavClick = () => {
    setIsOpen(false)
  }

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-sky-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">☕</span>
            </div>
            <span className="text-xl font-bold text-sky-700">Baari Café</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8">
            <a
              href="#home"
              onClick={handleNavClick}
              className="font-medium text-gray-700 hover:text-sky-600 transition-colors"
            >
              Home
            </a>
            <a
              href="#contact"
              onClick={handleNavClick}
              className="font-medium text-gray-700 hover:text-sky-600 transition-colors"
            >
              Contact
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-700 hover:text-sky-600">
            {isOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-4">
            <a
              href="#home"
              onClick={handleNavClick}
              className="text-left font-medium text-gray-700 hover:text-sky-600 transition-colors"
            >
              Home
            </a>
            <a
              href="#contact"
              onClick={handleNavClick}
              className="text-left font-medium text-gray-700 hover:text-sky-600 transition-colors"
            >
              Contact
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
