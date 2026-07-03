"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface ImageGalleryProps {
  images: string[]
  initialIndex?: number
  open: boolean
  onClose: () => void
}

export default function ImageGallery({ images, initialIndex = 0, open, onClose }: ImageGalleryProps) {
  const [current, setCurrent] = useState(initialIndex)

  const prev = useCallback(() => setCurrent((i) => (i === 0 ? images.length - 1 : i - 1)), [images.length])
  const next = useCallback(() => setCurrent((i) => (i === images.length - 1 ? 0 : i + 1)), [images.length])

  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") prev()
      if (e.key === "ArrowRight") next()
    }
    document.addEventListener("keydown", handler)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", handler)
      document.body.style.overflow = ""
    }
  }, [open, onClose, prev, next])

  useEffect(() => { setCurrent(initialIndex) }, [initialIndex, open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col">
      <div className="flex items-center justify-between p-4 z-10">
        <button onClick={onClose} className="text-white/80 hover:text-white">
          <X className="h-6 w-6" />
        </button>
        <span className="text-white/60 text-sm">
          {current + 1} / {images.length}
        </span>
        <div className="w-6" />
      </div>

      <div className="flex-1 relative flex items-center justify-center">
        <button
          onClick={prev}
          className="absolute left-2 sm:left-4 z-10 text-white/60 hover:text-white p-2"
          aria-label="Previous"
        >
          <ChevronLeft className="h-8 w-8" />
        </button>

        <div className="relative w-full h-full max-w-4xl max-h-[70vh] mx-auto px-4">
          <Image
            src={images[current]}
            alt={`Gallery ${current + 1}`}
            fill
            className="object-contain"
            sizes="100vw"
            priority
          />
        </div>

        <button
          onClick={next}
          className="absolute right-2 sm:right-4 z-10 text-white/60 hover:text-white p-2"
          aria-label="Next"
        >
          <ChevronRight className="h-8 w-8" />
        </button>
      </div>

      <div className="flex justify-center gap-2 p-4 overflow-x-auto">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={cn(
              "relative w-16 h-12 shrink-0 rounded-lg overflow-hidden border-2 transition-all",
              i === current ? "border-white opacity-100" : "border-transparent opacity-50 hover:opacity-75"
            )}
          >
            <Image src={img} alt="" fill className="object-cover" sizes="64px" />
          </button>
        ))}
      </div>
    </div>
  )
}
