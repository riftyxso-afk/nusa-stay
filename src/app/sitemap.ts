import type { MetadataRoute } from "next"
import { villas } from "@/lib/mock-data"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://nusastay.vercel.app"

  const staticPages = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "daily" as const, priority: 1 },
    { url: `${baseUrl}/villas`, lastModified: new Date(), changeFrequency: "daily" as const, priority: 0.9 },
    { url: `${baseUrl}/wishlist`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.3 },
    { url: `${baseUrl}/bookings`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.3 },
    { url: `${baseUrl}/profile`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.2 },
    { url: `${baseUrl}/admin`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.1 },
  ]

  const villaPages = villas.map((v) => ({
    url: `${baseUrl}/villas/${v.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }))

  return [...staticPages, ...villaPages]
}
