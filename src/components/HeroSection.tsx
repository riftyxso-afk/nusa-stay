"use client"

import { useEffect, useState } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import SearchBar from "@/components/SearchBar"

const heroImages = [
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1600&q=80",
  "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1600&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80",
]

export default function HeroSection() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden rounded-b-3xl">
      {heroImages.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <img src={src} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        </div>
      ))}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
          Tempat Liburan<br />
          <span className="text-primary">Impianmu</span> di Bali
        </h1>
        <p className="text-white/80 text-lg sm:text-xl mb-8 max-w-2xl mx-auto">
          Temukan villa, resort, dan akomodasi terbaik di seluruh Bali.
          Booking mudah, harga transparan.
        </p>
        <div className="mb-8">
          <SearchBar />
        </div>
        <Button variant="outline" size="lg" className="text-white border-white/30 hover:bg-white/10">
          Jelajahi Semua <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </section>
  )
}
