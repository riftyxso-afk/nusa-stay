"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Search, Heart, User, Home, ClipboardList } from "lucide-react"
import { cn } from "@/lib/utils"

const items = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/villas", label: "Cari", icon: Search },
  { href: "/bookings", label: "Pesanan", icon: ClipboardList },
  { href: "/wishlist", label: "Favorit", icon: Heart },
  { href: "/profile", label: "Akun", icon: User },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background md:hidden">
      <div className="flex items-center justify-around h-16">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 text-xs font-medium transition-colors",
                isActive ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
