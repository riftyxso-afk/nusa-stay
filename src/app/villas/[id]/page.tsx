"use client"

import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { useState, useMemo } from "react"
import { ArrowLeft, Star, MapPin, Users, Bed, Bath, Heart, Share2, ChevronRight, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import VillaCard from "@/components/VillaCard"
import VillaMap from "@/components/VillaMap"
import ImageGallery from "@/components/ImageGallery"
import ReviewForm from "@/components/ReviewForm"
import { villas, reviews } from "@/lib/mock-data"
import { formatIDR, formatDate } from "@/lib/utils"
import { cn } from "@/lib/utils"
import { useWishlistStore } from "@/store/wishlist-store"
import { useAuthStore } from "@/store/auth-store"
import { useBookingStore } from "@/store/booking-store"
import { toast } from "sonner"

function getDaysBetween(a: string, b: string): number {
  const start = new Date(a)
  const end = new Date(b)
  return Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)))
}

export default function VillaDetailPage() {
  const params = useParams()
  const router = useRouter()
  const villa = villas.find((v) => v.slug === params.id)
  const { villaIds, toggle } = useWishlistStore()
  const { user } = useAuthStore()
  const { addBooking } = useBookingStore()

  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState("1")
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [galleryIndex, setGalleryIndex] = useState(0)

  const isWishlisted = villaIds.includes(villa?.id ?? "")

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 1
    return getDaysBetween(checkIn, checkOut)
  }, [checkIn, checkOut])

  const totalPrice = villa ? villa.pricePerNight * nights : 0

  const relatedVillas = useMemo(() => {
    if (!villa) return []
    return villas
      .filter((v) => v.id !== villa.id && (v.area === villa.area || v.category === villa.category))
      .slice(0, 4)
  }, [villa])

  const handleBook = () => {
    if (!villa) return
    if (!user) {
      toast.error("Silakan masuk terlebih dahulu")
      router.push("/profile")
      return
    }
    if (!checkIn || !checkOut) {
      toast.error("Pilih tanggal check-in dan check-out")
      return
    }
    if (new Date(checkOut) <= new Date(checkIn)) {
      toast.error("Check-out harus setelah check-in")
      return
    }
    const params = new URLSearchParams({
      villaId: villa.id,
      checkIn,
      checkOut,
      guests,
      totalPrice: totalPrice.toString(),
    })
    router.push(`/checkout?${params.toString()}`)
  }

  if (!villa) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Villa tidak ditemukan</h1>
        <Button asChild>
          <Link href="/villas">Kembali</Link>
        </Button>
      </div>
    )
  }

  const villaReviews = reviews.filter((r) => r.villaId === villa.id)

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" asChild className="mb-4 -ml-2">
        <Link href="/villas">
          <ArrowLeft className="h-4 w-4 mr-1" /> Kembali
        </Link>
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="grid grid-cols-2 gap-2 rounded-xl overflow-hidden mb-6 cursor-pointer">
            <div className="relative aspect-[4/3] col-span-2 sm:col-span-1" onClick={() => { setGalleryIndex(0); setGalleryOpen(true) }}>
              <Image src={villa.images[0]} alt={villa.name} fill className="object-cover hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            {villa.images.slice(1, 3).map((img, i) => (
              <div key={i} className="relative aspect-[4/3] hidden sm:block" onClick={() => { setGalleryIndex(i + 1); setGalleryOpen(true) }}>
                <Image src={img} alt={`${villa.name} ${i + 2}`} fill className="object-cover hover:scale-105 transition-transform duration-500" sizes="25vw" />
              </div>
            ))}
          </div>

          <ImageGallery images={villa.images} initialIndex={galleryIndex} open={galleryOpen} onClose={() => setGalleryOpen(false)} />

          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-1">{villa.name}</h1>
              <div className="flex items-center gap-1 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{villa.location}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" onClick={() => { toggle(villa.id); toast(isWishlisted ? "Dihapus dari favorit" : "Ditambahkan ke favorit") }}>
                <Heart className={cn("h-4 w-4", isWishlisted && "fill-red-500 text-red-500")} />
              </Button>
              <Button variant="outline" size="icon" onClick={() => { navigator.clipboard.writeText(window.location.href); toast("Link disalin!") }}>
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1">
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold">{villa.rating}</span>
              <span className="text-muted-foreground text-sm">({villa.reviewCount} ulasan)</span>
            </div>
            <Badge variant="secondary">{villa.category.replace("-", " ")}</Badge>
          </div>

          <div className="flex gap-6 mb-6 text-sm">
            <div className="flex items-center gap-1.5">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span>{villa.maxGuests} tamu</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Bed className="h-4 w-4 text-muted-foreground" />
              <span>{villa.bedrooms} kamar</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Bath className="h-4 w-4 text-muted-foreground" />
              <span>{villa.bathrooms} kamar mandi</span>
            </div>
          </div>

          <Separator className="mb-6" />

          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Tentang Villa Ini</h2>
            <p className="text-muted-foreground leading-relaxed">{villa.description}</p>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Fasilitas</h2>
            <div className="flex flex-wrap gap-2">
              {villa.amenities.map((a) => (
                <Badge key={a} variant="outline" className="py-1.5">
                  {a}
                </Badge>
              ))}
            </div>
          </div>

          <Separator className="mb-6" />

          <div className="flex items-center gap-3 mb-6">
            <Avatar className="h-12 w-12">
              <AvatarImage src={villa.hostAvatar} />
              <AvatarFallback>{villa.hostName.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">Host: {villa.hostName}</p>
              <p className="text-sm text-muted-foreground">Superhost</p>
            </div>
          </div>

          <Separator className="mb-6" />

          {villaReviews.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-4">Ulasan</h2>
              <div className="space-y-4">
                {villaReviews.map((review) => (
                  <div key={review.id} className="flex gap-3">
                    <Avatar className="h-10 w-10 shrink-0">
                      <AvatarImage src={review.userAvatar} />
                      <AvatarFallback>{review.userName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-sm">{review.userName}</p>
                        <div className="flex items-center gap-0.5">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs font-medium">{review.rating}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">{formatDate(review.date)}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{review.comment}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <Separator className="mb-6" />

          <ReviewForm villaId={villa.id} villaName={villa.name} />

          <div className="mb-6" />

          <VillaMap lat={villa.lat} lng={villa.lng} name={villa.name} />
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-20 rounded-xl border bg-card p-6 shadow-sm">
            <div className="flex items-baseline gap-1 mb-6">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="text-3xl font-bold text-primary cursor-help">{formatIDR(villa.pricePerNight)}</span>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" className="w-56 p-3">
                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between"><span>Harga dasar</span><span>{formatIDR(villa.pricePerNight)}</span></div>
                      <div className="flex justify-between"><span>Biaya layanan</span><span className="text-green-400">Gratis</span></div>
                      <Separator className="bg-primary-foreground/20" />
                      <div className="flex justify-between font-semibold"><span>Total/malam</span><span>{formatIDR(villa.pricePerNight)}</span></div>
                    </div>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <span className="text-muted-foreground">/malam</span>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <Label>Check-in</Label>
                <Input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Check-out</Label>
                <Input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  min={checkIn || new Date().toISOString().split("T")[0]}
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Tamu</Label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm mt-1"
                >
                  {Array.from({ length: villa.maxGuests }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>{n} tamu</option>
                  ))}
                </select>
              </div>
            </div>

            {checkIn && checkOut && (
              <div className="space-y-2 mb-4 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>{formatIDR(villa.pricePerNight)} x {nights} malam</span>
                  <span>{formatIDR(villa.pricePerNight * nights)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold text-base">
                  <span>Total</span>
                  <span className="text-primary">{formatIDR(totalPrice)}</span>
                </div>
              </div>
            )}

            <Button className="w-full mb-3" size="lg" onClick={handleBook}>
              Pesan Sekarang
            </Button>
            <p className="text-xs text-center text-muted-foreground">Kamu tidak akan dikenakan biaya sekarang</p>
          </div>
        </div>
      </div>

      {relatedVillas.length > 0 && (
        <section className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Villa Terkait</h2>
            <Link href="/villas" className="text-sm text-primary hover:underline flex items-center gap-1">
              Lihat semua <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedVillas.map((v) => (
              <VillaCard key={v.id} villa={v} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
