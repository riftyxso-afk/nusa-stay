export interface Villa {
  id: string
  name: string
  slug: string
  location: string
  area: string
  description: string
  pricePerNight: number
  images: string[]
  rating: number
  reviewCount: number
  maxGuests: number
  bedrooms: number
  bathrooms: number
  amenities: string[]
  hostName: string
  hostAvatar: string
  lat: number
  lng: number
  category: VillaCategory
  isPopular?: boolean
  isFeatured?: boolean
}

export type VillaCategory =
  | "villa"
  | "apartment"
  | "resort"
  | "private-room"
  | "unique-stay"

export interface Review {
  id: string
  villaId: string
  userName: string
  userAvatar: string
  rating: number
  date: string
  comment: string
}

export interface Booking {
  id: string
  villaId: string
  villaName: string
  villaImage: string
  checkIn: string
  checkOut: string
  guests: number
  totalPrice: number
  status: "confirmed" | "pending" | "cancelled" | "completed"
  createdAt: string
  customerName: string
  customerEmail: string
  customerPhone: string
  specialRequests?: string
}

export interface WishlistItem {
  villaId: string
  addedAt: string
}

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  avatar?: string
  isLoggedIn: boolean
}

export interface SearchFilters {
  location: string
  checkIn: string
  checkOut: string
  guests: number
  category: VillaCategory | "all"
  minPrice?: number
  maxPrice?: number
}
