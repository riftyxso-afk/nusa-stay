import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-bold">
                N
              </div>
              <span className="text-xl font-bold">
                Nusa<span className="text-primary">Stay</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Platform booking villa dan akomodasi terpercaya di Bali. Temukan pengalaman menginap terbaikmu.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Destinasi</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/villas?area=canggu" className="hover:text-primary">Canggu</Link></li>
              <li><Link href="/villas?area=ubud" className="hover:text-primary">Ubud</Link></li>
              <li><Link href="/villas?area=seminyak" className="hover:text-primary">Seminyak</Link></li>
              <li><Link href="/villas?area=uluwatu" className="hover:text-primary">Uluwatu</Link></li>
              <li><Link href="/villas?area=nusa-dua" className="hover:text-primary">Nusa Dua</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Bantuan</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary">Pusat Bantuan</Link></li>
              <li><Link href="#" className="hover:text-primary">Cara Booking</Link></li>
              <li><Link href="#" className="hover:text-primary">Pembatalan</Link></li>
              <li><Link href="#" className="hover:text-primary">Syarat & Ketentuan</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Ikuti Kami</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary">Instagram</Link></li>
              <li><Link href="#" className="hover:text-primary">TikTok</Link></li>
              <li><Link href="#" className="hover:text-primary">YouTube</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} NusaStay. All rights reserved. Built with ❤️ in Bali.</p>
          <p className="mt-2">
            <Link href="/admin" className="text-[10px] text-muted-foreground/40 hover:text-muted-foreground/60">
              Admin
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
