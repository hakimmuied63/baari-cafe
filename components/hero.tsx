"use client"

import { useState, useEffect } from "react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    // Show for 2 seconds, then fade out over 1 second
    const timer = setTimeout(() => {
      setIsVisible(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className={`fixed inset-0 bg-gradient-to-r from-sky-400 via-sky-300 to-sky-200 flex items-center justify-center overflow-hidden transition-all duration-1000 z-50 ${
        isVisible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Hero Text - Centered both vertically and horizontally on full screen */}
      <div className="relative z-10 text-center">
        <h1 className="text-6xl md:text-7xl font-bold text-white drop-shadow-lg animate-fade-in">
          <span style={{ fontFamily: "'Delmona', serif" }}>Baari </span>
          Café
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mt-4 drop-shadow-md">Taste the Difference</p>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }
      `}</style>
    </div>
  )
}
