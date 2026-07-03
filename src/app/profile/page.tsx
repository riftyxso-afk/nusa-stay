"use client"

import { useState } from "react"
import { User, Mail, Phone, LogOut, ChevronRight, Moon, Sun } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useAuthStore } from "@/store/auth-store"
import { usePageTitle } from "@/hooks/usePageTitle"
import { useBookingStore } from "@/store/booking-store"
import { useWishlistStore } from "@/store/wishlist-store"
import { useTheme } from "next-themes"

export default function ProfilePage() {
  usePageTitle("Profil")
  const { user, login, logout, updateProfile } = useAuthStore()
  const { bookings } = useBookingStore()
  const { villaIds } = useWishlistStore()
  const { theme, setTheme } = useTheme()
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-md">
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit mb-2">
              <User className="h-8 w-8 text-primary" />
            </div>
            <CardTitle>Masuk / Daftar</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="name">Nama</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Masukkan nama" />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Masukkan email" />
            </div>
            <Button
              className="w-full"
              onClick={() => {
                if (name && email) login(email, name)
              }}
              disabled={!name || !email}
            >
              Masuk
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              Login simulasi — data hanya disimpan di localStorage.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={user.avatar} />
              <AvatarFallback className="text-lg">{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-xl font-bold">{user.name}</h2>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
            <Button variant="outline" size="sm" onClick={logout}>
              <LogOut className="h-4 w-4 mr-1" /> Keluar
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Edit Profil</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="edit-name">Nama</Label>
            <Input id="edit-name" value={name || user.name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="edit-phone">Telepon</Label>
            <Input id="edit-phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Contoh: 08123456789" />
          </div>
          <Button onClick={() => { updateProfile({ name: name || user.name, phone }); setName("") }}>
            Simpan
          </Button>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Preferensi</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {theme === "dark" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              <div>
                <p className="font-medium">Tema Gelap</p>
                <p className="text-sm text-muted-foreground">Atur tampilan aplikasi</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? "Terang" : "Gelap"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Aktivitas</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Total Pesanan</span>
            <span className="font-semibold">{bookings.length}</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Favorit Tersimpan</span>
            <span className="font-semibold">{villaIds.length}</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Status</span>
            <span className="text-sm text-green-600 font-medium">Aktif</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
