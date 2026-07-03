"use client"

import { Sparkles, House, Building2, Hotel, DoorOpen, TreePine } from "lucide-react"
import { cn } from "@/lib/utils"
import { VillaCategory } from "@/lib/types"

const categories = [
  { id: "all" as VillaCategory | "all", label: "Semua", icon: Sparkles },
  { id: "villa" as VillaCategory | "all", label: "Villa", icon: House },
  { id: "apartment" as VillaCategory | "all", label: "Apartemen", icon: Building2 },
  { id: "resort" as VillaCategory | "all", label: "Resort", icon: Hotel },
  { id: "private-room" as VillaCategory | "all", label: "Privat", icon: DoorOpen },
  { id: "unique-stay" as VillaCategory | "all", label: "Unik", icon: TreePine },
]

interface CategoryIconsProps {
  selected: VillaCategory | "all"
  onSelect: (category: VillaCategory | "all") => void
}

export default function CategoryIcons({ selected, onSelect }: CategoryIconsProps) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
      {categories.map((cat) => {
        const Icon = cat.icon
        const isActive = selected === cat.id
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id as VillaCategory | "all")}
            className={cn(
              "flex flex-col items-center gap-1.5 min-w-[72px] py-2 px-3 rounded-xl transition-all",
              isActive
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            <Icon className="h-5 w-5" />
            <span className="text-[11px] font-medium whitespace-nowrap">{cat.label}</span>
          </button>
        )
      })}
    </div>
  )
}
