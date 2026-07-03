import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import BottomNav from "@/components/BottomNav"
import PageTransition from "@/components/PageTransition"
import ScrollToTop from "@/components/ScrollToTop"
import { ThemeProvider } from "@/components/ThemeProvider"
import { Toaster } from "sonner"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-godwit",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
})

export const metadata: Metadata = {
  title: "NusaStay - Booking Villa & Akomodasi di Bali",
  description: "Temukan villa, resort, dan akomodasi terbaik di Bali. Booking mudah, harga transparan.",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          <ScrollToTop />
          <Navbar />
          <main className="min-h-screen pb-16 md:pb-0">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <BottomNav />
          <Toaster richColors position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  )
}
