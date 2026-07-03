"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

interface WishlistState {
  villaIds: string[]
  toggle: (villaId: string) => void
  isWishlisted: (villaId: string) => boolean
  clear: () => void
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      villaIds: [],
      toggle: (villaId) =>
        set((state) => {
          const exists = state.villaIds.includes(villaId)
          return {
            villaIds: exists
              ? state.villaIds.filter((id) => id !== villaId)
              : [...state.villaIds, villaId],
          }
        }),
      isWishlisted: (villaId) => get().villaIds.includes(villaId),
      clear: () => set({ villaIds: [] }),
    }),
    { name: "nusastay-wishlist" }
  )
)
