"use client"

import Image from "next/image"

interface MenuItemProps {
  item: {
    id: string
    name: string
    category: string
    description: string
    price: number
    image: string
  }
}

export default function MenuItem({ item }: MenuItemProps) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden hover:scale-105 transform">
      <div className="relative h-48 w-full bg-gray-200">
        <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
      </div>
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-sky-600">₹{item.price}</span>
        </div>
      </div>
    </div>
  )
}
