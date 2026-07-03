"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import { User } from "@/lib/types"

interface AuthState {
  user: User | null
  login: (email: string, name: string) => void
  logout: () => void
  updateProfile: (data: Partial<User>) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (email, name) =>
        set({
          user: {
            id: `user-${Date.now()}`,
            name,
            email,
            isLoggedIn: true,
          },
        }),
      logout: () => set({ user: null }),
      updateProfile: (data) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...data } : null,
        })),
    }),
    { name: "nusastay-auth" }
  )
)
