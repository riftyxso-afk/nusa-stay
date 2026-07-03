"use client"

import { Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { ArrowLeft, ShieldCheck, CreditCard, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent } from "@/components/ui/card"
import { villas } from "@/lib/mock-data"
import { formatIDR, formatDate } from "@/lib/utils"
import { useBookingStore } from "@/store/booking-store"
import { useAuthStore } from "@/store/auth-store"
import { toast } from "sonner"

function CheckoutForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user } = useAuthStore()
  const { addBooking } = useBookingStore()

  const villaId = searchParams.get("villaId") || ""
  const checkIn = searchParams.get("checkIn") || ""
  const checkOut = searchParams.get("checkOut") || ""
  const guests = searchParams.get("guests") || "1"
  const totalPrice = parseInt(searchParams.get("totalPrice") || "0")

  const villa = villas.find((v) => v.id === villaId)

  const [name, setName] = useState(user?.name || "")
  const [email, setEmail] = useState(user?.email || "")
  const [phone, setPhone] = useState("")
  const [requests, setRequests] = useState("")
  const [submitting, setSubmitting] = useState(false)

  if (!villa) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Data tidak valid</h1>
        <Button asChild>
          <Link href="/villas">Kembali ke Villa</Link>
        </Button>
      </div>
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email) {
      toast.error("Lengkapi nama dan email")
      return
    }
    setSubmitting(true)

    addBooking({
      villaId: villa.id,
      villaName: villa.name,
      villaImage: villa.images[0],
      checkIn,
      checkOut,
      guests: parseInt(guests),
      totalPrice,
      status: "confirmed",
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      specialRequests: requests || undefined,
    })

    toast.success("Booking berhasil!")
    setTimeout(() => {
      router.push("/booking-confirmed")
    }, 800)
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Button variant="ghost" asChild className="mb-4 -ml-2">
        <Link href={`/villas/${villa.slug}`}>
          <ArrowLeft className="h-4 w-4 mr-1" /> Kembali
        </Link>
      </Button>

      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <Card>
            <CardContent className="p-6">
              <h2 className="font-semibold text-lg mb-4">Informasi Pemesan</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Masukkan nama" required />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Masukkan email" required />
                </div>
                <div>
                  <Label htmlFor="phone">No. Telepon</Label>
                  <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Contoh: 08123456789" />
                </div>
                <div>
                  <Label htmlFor="requests">Permintaan Khusus (opsional)</Label>
                  <textarea
                    id="requests"
                    value={requests}
                    onChange={(e) => setRequests(e.target.value)}
                    placeholder="Contoh: butuh baby cot, request kamar lantai dasar..."
                    className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm mt-1"
                  />
                </div>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h2 className="font-semibold text-lg mb-4">Metode Pembayaran</h2>
              <div className="flex items-center gap-3 p-3 rounded-lg border bg-muted/30">
                <CreditCard className="h-5 w-5 text-muted-foreground" />
                <div className="flex-1">
                  <p className="font-medium text-sm">Simulasi Pembayaran</p>
                  <p className="text-xs text-muted-foreground">Mode demo - tidak ada transaksi riil</p>
                </div>
                <Check className="h-5 w-5 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <div className="sticky top-20 space-y-4">
            <Card>
              <CardContent className="p-6">
                <h2 className="font-semibold text-lg mb-4">Ringkasan Pesanan</h2>
                <div className="flex gap-3 mb-4">
                  <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0">
                    <Image src={villa.images[0]} alt={villa.name} fill className="object-cover" sizes="80px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm leading-tight">{villa.name}</p>
                    <p className="text-xs text-muted-foreground">{villa.location}</p>
                    <p className="text-xs text-muted-foreground">{guests} tamu</p>
                  </div>
                </div>

                <Separator className="mb-4" />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Check-in</span>
                    <span className="font-medium">{formatDate(checkIn)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Check-out</span>
                    <span className="font-medium">{formatDate(checkOut)}</span>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Harga villa</span>
                    <span>{formatIDR(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Biaya layanan</span>
                    <span className="text-green-600">Gratis</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold text-base">
                    <span>Total</span>
                    <span className="text-primary">{formatIDR(totalPrice)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button className="w-full" size="lg" onClick={handleSubmit} disabled={submitting}>
              {submitting ? "Memproses..." : "Konfirmasi Booking"}
            </Button>

            <div className="flex items-center gap-2 text-xs text-muted-foreground justify-center">
              <ShieldCheck className="h-3 w-3" />
              <span>Data kamu aman dan terenkripsi</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-20 text-center"><p className="text-muted-foreground">Memuat...</p></div>}>
      <CheckoutForm />
    </Suspense>
  )
}
