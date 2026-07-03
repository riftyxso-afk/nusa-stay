"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search, MapPin, Users, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function SearchBar() {
  const router = useRouter()
  const [location, setLocation] = useState("")
  const [guests, setGuests] = useState("1")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (location) params.set("location", location)
    if (guests) params.set("guests", guests)
    router.push(`/villas?${params.toString()}`)
  }

  return (
    <form onSubmit={handleSearch} className="w-full max-w-3xl mx-auto">
      <div className="flex flex-col sm:flex-row gap-2 p-2 bg-white rounded-xl shadow-lg border">
        <div className="flex-1 flex items-center gap-2 px-3 py-1">
          <MapPin className="h-5 w-5 text-muted-foreground shrink-0" />
          <Input
            placeholder="Cari lokasi..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="border-0 shadow-none focus-visible:ring-0 px-0"
          />
        </div>
        <div className="flex items-center gap-2 px-3 py-1 border-t sm:border-t-0 sm:border-l border-border">
          <Users className="h-5 w-5 text-muted-foreground shrink-0" />
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="flex h-9 w-full rounded-md border-0 bg-transparent py-1 text-sm focus:outline-none focus:ring-0"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
              <option key={n} value={n}>
                {n} tamu
              </option>
            ))}
          </select>
        </div>
        <Button type="submit" size="lg" className="shrink-0">
          <Search className="h-4 w-4 mr-2" />
          Cari
        </Button>
      </div>
    </form>
  )
}
