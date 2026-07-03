"use client"

import { useEffect, useRef } from "react"
import { MapPin } from "lucide-react"

interface VillaMapProps {
  lat: number
  lng: number
  name: string
}

export default function VillaMap({ lat, lng, name }: VillaMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstance = useRef<any>(null)
  const markerRef = useRef<any>(null)

  useEffect(() => {
    let L: any
    const initMap = async () => {
      L = (await import("leaflet")).default
      if (!mapRef.current || mapInstance.current) return

      // Fix Leaflet icon path
      delete (L.Icon.Default.prototype as any)._getIconUrl
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      })

      mapInstance.current = L.map(mapRef.current, {
        center: [lat, lng],
        zoom: 15,
        scrollWheelZoom: false,
        zoomControl: false,
      })

      L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
        subdomains: "abcd",
        maxZoom: 19,
      }).addTo(mapInstance.current)

      markerRef.current = L.marker([lat, lng])
        .addTo(mapInstance.current)
        .bindPopup(name)
    }

    initMap()

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove()
        mapInstance.current = null
      }
    }
  }, [lat, lng, name])

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold flex items-center gap-2">
        <MapPin className="h-5 w-5 text-primary" />
        Lokasi
      </h2>
      <div ref={mapRef} className="w-full h-[300px] rounded-xl border overflow-hidden z-0" />
    </div>
  )
}
