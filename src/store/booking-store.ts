"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import { Booking } from "@/lib/types"

interface BookingState {
  bookings: Booking[]
  addBooking: (booking: Omit<Booking, "id" | "createdAt">) => void
  cancelBooking: (id: string) => void
  getBooking: (id: string) => Booking | undefined
}

export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      bookings: [],
      addBooking: (booking) =>
        set((state) => ({
          bookings: [
            {
              ...booking,
              id: `booking-${Date.now()}`,
              createdAt: new Date().toISOString(),
            },
            ...state.bookings,
          ],
        })),
      cancelBooking: (id) =>
        set((state) => ({
          bookings: state.bookings.map((b) =>
            b.id === id ? { ...b, status: "cancelled" as const } : b
          ),
        })),
      getBooking: (id) => get().bookings.find((b) => b.id === id),
    }),
    { name: "nusastay-bookings" }
  )
)
