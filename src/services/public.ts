import { api } from '@/lib/api'

export type MenuItem = {
  id: string
  category: string
  name: string
  description?: string
  price: number
  imageUrl?: string
}

export type MenuPageData = {
  restaurantName: string
  logoUrl?: string
  categories: string[]
  items: MenuItem[]
}

export type ReviewPageData = {
  restaurantName: string
  logoUrl?: string
  googleReviewUrl?: string
  whatsappUrl?: string
}

export type RegistrationPageData = {
  restaurantName: string
  logoUrl?: string
  primaryColor?: string
}

export type RegisterPayload = {
  restaurantId: string
  name: string
  email: string
  phone: string
  whatsappConsent: boolean
}

export type WaitlistPayload = {
  email: string
  phone?: string
}

export const publicService = {
  async getMenu(id: string): Promise<MenuPageData> {
    return api.get<MenuPageData>(`/menu/${id}`)
  },

  async getReview(id: string): Promise<ReviewPageData> {
    return api.get<ReviewPageData>(`/review/${id}`)
  },

  async getRegistration(id: string): Promise<RegistrationPageData> {
    return api.get<RegistrationPageData>(`/register/${id}`)
  },

  async submitRegistration(payload: RegisterPayload) {
    return api.post('/public/register', payload)
  },

  async submitWaitlist(payload: WaitlistPayload) {
    return api.post('/waitlist', payload)
  },

  async trackScan(id: string, type: string) {
    return api.post('/stats/scan', { id, type })
  },
}
