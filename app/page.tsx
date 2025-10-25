"use client"

import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import Menu from "@/components/menu"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white">
      <Navigation />

      <Hero />
      <div id="home">
        <Menu />
      </div>
      <div id="contact">
        <Contact />
      </div>

      <Footer />
    </div>
  )
}
