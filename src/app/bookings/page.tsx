"use client"

import Link from "next/link"
import Image from "next/image"
import { ClipboardList, CalendarDays, ChevronRight, XCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/dialog"
import { useBookingStore } from "@/store/booking-store"
import { usePageTitle } from "@/hooks/usePageTitle"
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

export default function BookingsPage() {
  usePageTitle("Pesanan Saya")
  const { bookings, cancelBooking } = useBookingStore()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <ClipboardList className="h-6 w-6 text-primary" />
        <h1 className="text-3xl font-bold">Pesanan Saya</h1>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-20">
          <ClipboardList className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold mb-2">Belum ada pesanan</h2>
          <p className="text-muted-foreground mb-6">Pesan villa pertamamu sekarang!</p>
          <Button asChild>
            <Link href="/villas">Cari Villa</Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <Card key={booking.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="flex flex-col sm:flex-row">
                  <div className="relative w-full sm:w-48 h-40 shrink-0">
                    <Image src={booking.villaImage} alt={booking.villaName} fill className="object-cover" sizes="192px" />
                  </div>
                  <div className="p-4 flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-lg">{booking.villaName}</h3>
                        <p className="text-sm text-muted-foreground">
                          {booking.guests} tamu &middot; {formatIDR(booking.totalPrice)}
                        </p>
                      </div>
                      <Badge className={cn(statusStyles[booking.status])}>
                        {statusLabels[booking.status]}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {formatDate(booking.checkIn)} - {formatDate(booking.checkOut)}
                      </span>
                    </div>
                    <Separator className="mb-3" />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/bookings/${booking.id}`}>
                            Detail <ChevronRight className="h-3 w-3 ml-1" />
                          </Link>
                        </Button>
                        {booking.status !== "cancelled" && booking.status !== "completed" && (
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-700">
                                <XCircle className="h-3.5 w-3.5 mr-1" /> Batal
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Konfirmasi Pembatalan</DialogTitle>
                                <DialogDescription>
                                  Batalkan pesanan di <strong>{booking.villaName}</strong>?
                                </DialogDescription>
                              </DialogHeader>
                              <DialogFooter className="gap-2">
                                <DialogTrigger asChild>
                                  <Button variant="outline">Tidak</Button>
                                </DialogTrigger>
                                <Button variant="destructive" onClick={() => { cancelBooking(booking.id); toast.success("Pesanan dibatalkan") }}>
                                  Ya, batalkan
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="hidden sm:inline">{booking.customerName}</span>
                        <span className="text-[10px] text-muted-foreground/60">{new Date(booking.createdAt).toLocaleDateString("id-ID")}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
