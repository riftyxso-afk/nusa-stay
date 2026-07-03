"use client"

import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, CalendarDays, MapPin, Users, Phone, Mail, MessageSquare, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/dialog"
import { useBookingStore } from "@/store/booking-store"
import { useAuthStore } from "@/store/auth-store"
import { formatIDR, formatDate } from "@/lib/utils"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

const statusStyles = {
  confirmed: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  pending: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  cancelled: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  completed: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
}

const statusLabels = {
  confirmed: "Dikonfirmasi",
  pending: "Menunggu",
  cancelled: "Dibatalkan",
  completed: "Selesai",
}

export default function BookingDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { bookings, cancelBooking } = useBookingStore()
  const booking = bookings.find((b) => b.id === params.id)

  if (!booking) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Pesanan tidak ditemukan</h1>
        <Button asChild>
          <Link href="/bookings">Kembali ke Pesanan</Link>
        </Button>
      </div>
    )
  }

  const handleCancel = () => {
    cancelBooking(booking.id)
    toast.success("Pesanan dibatalkan")
    router.refresh()
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <Button variant="ghost" asChild className="mb-4 -ml-2">
        <Link href="/bookings">
          <ArrowLeft className="h-4 w-4 mr-1" /> Kembali
        </Link>
      </Button>

      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-1">Detail Pesanan</h1>
          <p className="text-sm text-muted-foreground">ID: {booking.id}</p>
        </div>
        <Badge className={cn("text-sm px-3 py-1", statusStyles[booking.status])}>
          {statusLabels[booking.status]}
        </Badge>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex gap-4 mb-4">
              <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0">
                <Image src={booking.villaImage} alt={booking.villaName} fill className="object-cover" sizes="96px" />
              </div>
              <div>
                <h2 className="text-xl font-bold">{booking.villaName}</h2>
                <Button variant="link" asChild className="px-0 h-auto text-sm">
                  <Link href="/villas">Lihat villa</Link>
                </Button>
              </div>
            </div>

            <Separator className="mb-4" />

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground mb-0.5">Check-in</p>
                <p className="font-medium">{formatDate(booking.checkIn)}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-0.5">Check-out</p>
                <p className="font-medium">{formatDate(booking.checkOut)}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-0.5">Tamu</p>
                <p className="font-medium">{booking.guests} tamu</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-0.5">Total</p>
                <p className="font-bold text-primary">{formatIDR(booking.totalPrice)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Informasi Pemesan</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span>{booking.customerName}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{booking.customerEmail}</span>
              </div>
              {booking.customerPhone && (
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{booking.customerPhone}</span>
                </div>
              )}
              {booking.specialRequests && (
                <div className="flex items-start gap-3">
                  <MessageSquare className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <span>{booking.specialRequests}</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {booking.status !== "cancelled" && booking.status !== "completed" && (
          <Card className="border-red-200 dark:border-red-900">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 text-red-600 mb-2">
                <AlertTriangle className="h-5 w-5" />
                <h3 className="font-semibold">Batalkan Pesanan</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Pembatalan dapat dilakukan kapan saja. Dana akan dikembalikan sesuai kebijakan pembatalan.
              </p>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="destructive">Batalkan Pesanan</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Konfirmasi Pembatalan</DialogTitle>
                    <DialogDescription>
                      Apakah kamu yakin ingin membatalkan pesanan di <strong>{booking.villaName}</strong>?
                      Tindakan ini tidak dapat dibatalkan.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter className="gap-2">
                    <Button variant="outline" asChild>
                      <DialogTrigger>Tidak, tetap pesan</DialogTrigger>
                    </Button>
                    <Button variant="destructive" onClick={handleCancel}>
                      Ya, batalkan
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
