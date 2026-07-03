"use client"

import Link from "next/link"
import { CheckCircle, ClipboardList, ArrowLeft, Printer, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { toast } from "sonner"

export default function BookingConfirmedPage() {
  return (
    <div className="container mx-auto px-4 py-20 max-w-lg text-center">
      <Card>
        <CardContent className="p-8">
          <div className="mx-auto w-fit bg-green-100 dark:bg-green-900/30 p-4 rounded-full mb-6">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Booking Berhasil!</h1>
          <p className="text-muted-foreground mb-6">
            Pesanan villa kamu telah dikonfirmasi. Detail pesanan sudah tersimpan.
          </p>
          <div className="space-y-3">
            <Button className="w-full" asChild>
              <Link href="/bookings">
                <ClipboardList className="h-4 w-4 mr-2" />
                Lihat Pesanan Saya
              </Link>
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => window.print()}>
                <Printer className="h-4 w-4 mr-2" />
                Cetak
              </Button>
              <Button variant="outline" className="flex-1" onClick={() => {
                if (navigator.share) navigator.share({ title: "NusaStay Booking", text: "Saya baru booking villa di NusaStay!" })
                else { navigator.clipboard.writeText(window.location.href); toast("Link disalin!") }
              }}>
                <Share2 className="h-4 w-4 mr-2" />
                Bagikan
              </Button>
            </div>
            <Button variant="ghost" className="w-full" asChild>
              <Link href="/villas">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Cari Villa Lain
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
