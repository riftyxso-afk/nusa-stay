"use client"

import Link from "next/link"
import { Heart, ArrowLeft } from "lucide-react"
import VillaCard from "@/components/VillaCard"
import { Button } from "@/components/ui/button"
import { useWishlistStore } from "@/store/wishlist-store"
import { usePageTitle } from "@/hooks/usePageTitle"
import { villas } from "@/lib/mock-data"

export default function WishlistPage() {
  usePageTitle("Favorit")
  const { villaIds } = useWishlistStore()
  const wishlistedVillas = villas.filter((v) => villaIds.includes(v.id))

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Heart className="h-6 w-6 text-primary" />
        <h1 className="text-3xl font-bold">Favorit</h1>
      </div>

      {wishlistedVillas.length === 0 ? (
        <div className="text-center py-20">
          <Heart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold mb-2">Belum ada favorit</h2>
          <p className="text-muted-foreground mb-6">Simpan villa favoritmu dengan menekan ikon hati.</p>
          <Button asChild>
            <Link href="/villas">Jelajahi Villa</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistedVillas.map((villa) => (
            <VillaCard key={villa.id} villa={villa} />
          ))}
        </div>
      )}
    </div>
  )
}
