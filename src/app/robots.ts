import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/admin", "/profile", "/bookings", "/checkout", "/booking-confirmed"] },
    ],
    sitemap: "https://nusastay.vercel.app/sitemap.xml",
  }
}
