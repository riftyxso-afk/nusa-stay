"use client"

import Link from "next/link"
import Image from "next/image"
import { Heart, Star, MapPin, Users, Bed } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { useWishlistStore } from "@/store/wishlist-store"
import { Villa } from "@/lib/types"
import { formatIDR } from "@/lib/utils"
import { cn } from "@/lib/utils"

export default function VillaCard({ villa }: { villa: Villa }) {
  const { villaIds, toggle } = useWishlistStore()
  const isWishlisted = villaIds.includes(villa.id)

  return (
    <Card className="group overflow-hidden border-0 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={villa.images[0]}
          alt={villa.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 bg-white/80 hover:bg-white rounded-full h-8 w-8"
          onClick={(e) => {
            e.preventDefault()
            toggle(villa.id)
          }}
        >
          <Heart className={cn("h-4 w-4", isWishlisted && "fill-red-500 text-red-500")} />
        </Button>
        {villa.isPopular && (
          <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground">
            Populer
          </Badge>
        )}
      </div>
      <CardContent className="p-4">
        <Link href={`/villas/${villa.slug}`}>
          <div className="flex items-start justify-between mb-1">
            <h3 className="font-semibold text-base leading-tight line-clamp-1">{villa.name}</h3>
            <div className="flex items-center gap-1 text-sm shrink-0 ml-2">
              <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{villa.rating}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
            <MapPin className="h-3 w-3" />
            <span>{villa.location}</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
            <span className="flex items-center gap-1">
              <Bed className="h-3 w-3" /> {villa.bedrooms} kamar
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3" /> {villa.maxGuests} tamu
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-primary font-bold text-lg">{formatIDR(villa.pricePerNight)}</span>
            <span className="text-xs text-muted-foreground">/malam</span>
          </div>
        </Link>
      </CardContent>
    </Card>
  )
}
