"use client"

import { useState, useMemo } from "react"
import { usePageTitle } from "@/hooks/usePageTitle"
import { motion } from "framer-motion"
import { Search, SlidersHorizontal, X } from "lucide-react"
import VillaCard from "@/components/VillaCard"
import CategoryIcons from "@/components/CategoryIcons"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { villas, areas } from "@/lib/mock-data"
import { VillaCategory } from "@/lib/types"
import { cn } from "@/lib/utils"

type SortOption = "recommended" | "price-asc" | "price-desc" | "rating" | "popular"

export default function VillasPage() {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState<VillaCategory | "all">("all")
  const [sort, setSort] = useState<SortOption>("recommended")
  const [areaFilter, setAreaFilter] = useState("all")
  const [minPrice, setMinPrice] = useState("")
  const [maxPrice, setMaxPrice] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  usePageTitle("Cari Villa")

  const filtered = useMemo(() => {
    let result = villas.filter((v) => {
      const matchCategory = category === "all" || v.category === category
      const matchSearch =
        !search ||
        v.name.toLowerCase().includes(search.toLowerCase()) ||
        v.location.toLowerCase().includes(search.toLowerCase()) ||
        v.area.toLowerCase().includes(search.toLowerCase())
      const matchArea = areaFilter === "all" || v.area.toLowerCase() === areaFilter
      const matchMin = !minPrice || v.pricePerNight >= parseInt(minPrice)
      const matchMax = !maxPrice || v.pricePerNight <= parseInt(maxPrice)
      return matchCategory && matchSearch && matchArea && matchMin && matchMax
    })

    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.pricePerNight - b.pricePerNight)
        break
      case "price-desc":
        result.sort((a, b) => b.pricePerNight - a.pricePerNight)
        break
      case "rating":
        result.sort((a, b) => b.rating - a.rating)
        break
      case "popular":
        result.sort((a, b) => (b.reviewCount * b.rating) - (a.reviewCount * a.rating))
        break
      default:
        result.sort((a, b) => (a.isFeatured === b.isFeatured ? 0 : a.isFeatured ? -1 : 1))
    }

    return result
  }, [search, category, sort, areaFilter, minPrice, maxPrice])

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-3xl font-bold">
          {category === "all" ? "Semua Villa" : category.replace("-", " ")}
        </h1>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Cari nama atau lokasi..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Button variant="outline" size="icon" onClick={() => setShowFilters(!showFilters)}>
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mb-6">
        <CategoryIcons selected={category} onSelect={setCategory} />
      </div>

      {showFilters && (
        <div className="mb-6 p-4 rounded-xl border bg-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Filter</h3>
            <Button variant="ghost" size="sm" onClick={() => setShowFilters(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <Label className="text-xs">Area</Label>
              <select
                value={areaFilter}
                onChange={(e) => setAreaFilter(e.target.value)}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm mt-1"
              >
                <option value="all">Semua Area</option>
                {areas.map((a) => (
                  <option key={a.id} value={a.id}>{a.name} ({a.count})</option>
                ))}
              </select>
            </div>
            <div>
              <Label className="text-xs">Harga Min</Label>
              <Input
                type="number"
                placeholder="Rp 0"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-xs">Harga Max</Label>
              <Input
                type="number"
                placeholder="Rp 10.000.000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-xs">Urutkan</Label>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm mt-1"
              >
                <option value="recommended">Rekomendasi</option>
                <option value="price-asc">Harga Terendah</option>
                <option value="price-desc">Harga Tertinggi</option>
                <option value="rating">Rating Tertinggi</option>
                <option value="popular">Terpopuler</option>
              </select>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-muted-foreground">
          {filtered.length} villa ditemukan
        </p>
        {!showFilters && (
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="h-8 rounded-md border border-input bg-transparent px-2 text-xs"
          >
            <option value="recommended">Rekomendasi</option>
            <option value="price-asc">Harga Terendah</option>
            <option value="price-desc">Harga Tertinggi</option>
            <option value="rating">Rating</option>
            <option value="popular">Terpopuler</option>
          </select>
        )}
      </div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
      >
        {filtered.map((villa) => (
          <motion.div
            key={villa.id}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
            }}
          >
            <VillaCard villa={villa} />
          </motion.div>
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="text-muted-foreground text-lg">Villa tidak ditemukan.</p>
          <p className="text-muted-foreground text-sm mt-1">Coba ubah kata kunci atau filter.</p>
        </div>
      )}
    </div>
  )
}
