"use client"

import { useState, useEffect } from "react"
import MenuItem from "./menu-item"
import { menuData } from "@/lib/menu-data"

const categories = ["All", "Pizza & Pasta", "Appetizers & Platters", "Sandwiches & Burgers", "Chinese & Rice", "Cold Coolers & Shakes",]

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("home")
    if (element) {
      observer.observe(element)
    }

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [])

  const filteredItems =
    activeCategory === "All" ? menuData : menuData.filter((item) => item.category === activeCategory)

  return (
    <section
      className={`py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Menu</h2>
        <p className="text-lg text-gray-600">Explore our delicious selection of dishes</p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
              activeCategory === category
                ? "bg-sky-500 text-white shadow-lg scale-105"
                : "bg-sky-100 text-sky-700 hover:bg-sky-200"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item, index) => (
          <div
            key={item.id}
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{
              transitionDelay: isVisible ? `${index * 50}ms` : "0ms",
            }}
          >
            <MenuItem item={item} />
          </div>
        ))}
      </div>
    </section>
  )
}
