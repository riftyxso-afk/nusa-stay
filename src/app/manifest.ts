import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NusaStay - Booking Villa di Bali",
    short_name: "NusaStay",
    description: "Temukan villa, resort, dan akomodasi terbaik di Bali.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#024590",
    icons: [
      { src: "/icon-192.svg", sizes: "192x192", type: "image/svg+xml" },
      { src: "/icon-512.svg", sizes: "512x512", type: "image/svg+xml" },
    ],
  }
}
