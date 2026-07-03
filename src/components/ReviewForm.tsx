"use client"

import { useState } from "react"
import { Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

interface ReviewFormProps {
  villaId: string
  villaName: string
}

export default function ReviewForm({ villaId, villaName }: ReviewFormProps) {
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [name, setName] = useState("")
  const [comment, setComment] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!rating || !name || !comment) {
      toast.error("Lengkapi rating, nama, dan ulasan")
      return
    }

    const reviews = JSON.parse(localStorage.getItem("nusastay-reviews") || "[]")
    reviews.push({
      id: `rev-${Date.now()}`,
      villaId,
      userName: name,
      rating,
      date: new Date().toISOString(),
      comment,
    })
    localStorage.setItem("nusastay-reviews", JSON.stringify(reviews))
    setSubmitted(true)
    toast.success("Ulasan terkirim! Terima kasih.")
  }

  if (submitted) {
    return (
      <div className="rounded-xl border bg-card p-6 text-center">
        <div className="mx-auto w-fit bg-primary/10 p-3 rounded-full mb-3">
          <Star className="h-6 w-6 text-primary fill-primary" />
        </div>
        <p className="font-semibold">Ulasan terkirim!</p>
        <p className="text-sm text-muted-foreground mt-1">Terima kasih telah memberi ulasan di {villaName}.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border bg-card p-6 space-y-4">
      <h3 className="font-semibold">Tulis Ulasan</h3>

      <div>
        <Label className="text-sm">Rating</Label>
        <div className="flex gap-1 mt-1.5">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              className="p-0.5 transition-transform hover:scale-110"
            >
              <Star
                className={cn(
                  "h-6 w-6",
                  (hover || rating) >= star
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-muted-foreground/30"
                )}
              />
            </button>
          ))}
        </div>
      </div>

      <div>
        <Label htmlFor="review-name">Nama</Label>
        <Input id="review-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama kamu" className="mt-1" />
      </div>

      <div>
        <Label htmlFor="review-comment">Ulasan</Label>
        <textarea
          id="review-comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Bagaimana pengalaman menginap kamu?"
          rows={3}
          className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm mt-1"
        />
      </div>

      <Button type="submit" size="sm">Kirim Ulasan</Button>
    </form>
  )
}
