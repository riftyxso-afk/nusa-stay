"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Star, MapPin } from "lucide-react"
import HeroSection from "@/components/HeroSection"
import VillaCard from "@/components/VillaCard"
import CategoryIcons from "@/components/CategoryIcons"
import { VillaCategory } from "@/lib/types"
import { villas } from "@/lib/mock-data"
import { formatIDR } from "@/lib/utils"
import { useState } from "react"
import Image from "next/image"

export default function Home() {
  const [category, setCategory] = useState<VillaCategory | "all">("all")

  const filtered = category === "all" ? villas : villas.filter((v) => v.category === category)
  const popular = villas.filter((v) => v.isPopular)
  const featured = villas.filter((v) => v.isFeatured)

  return (
    <>
      <HeroSection />

      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Kategori</h2>
        </div>
        <CategoryIcons selected={category} onSelect={setCategory} />
      </section>

      {category === "all" && featured.length > 0 && (
        <section className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Pilihan Terbaik</h2>
            <Link href="/villas" className="text-sm text-primary hover:underline flex items-center gap-1">
              Lihat semua <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
          >
            {featured.slice(0, 3).map((villa) => (
              <motion.div key={villa.id} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                <VillaCard villa={villa} />
              </motion.div>
            ))}
          </motion.div>
        </section>
      )}

      {category === "all" && (
        <section className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Populer di NusaStay</h2>
            <Link href="/villas" className="text-sm text-primary hover:underline flex items-center gap-1">
              Lihat semua <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
          >
            {popular.slice(0, 8).map((villa) => (
              <motion.div key={villa.id} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                <VillaCard villa={villa} />
              </motion.div>
            ))}
          </motion.div>
        </section>
      )}

      {category !== "all" && (
        <section className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold mb-6">Hasil Kategori</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((villa) => (
              <VillaCard key={villa.id} villa={villa} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-12">Belum ada villa dalam kategori ini.</p>
          )}
        </section>
      )}

      <section className="container mx-auto px-4 py-12">
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-primary to-secondary p-8 md:p-12 text-white">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Siap Liburan ke Bali?
            </h2>
            <p className="text-white/80 mb-6 text-lg">
              Daftar sekarang dan dapatkan akses ke penawaran eksklusif, diskon early bird, dan rekomendasi villa terpersonalisasi.
            </p>
            <Link
              href="/profile"
              className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-6 py-3 rounded-lg hover:bg-white/90 transition-colors"
            >
              Daftar Sekarang <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
