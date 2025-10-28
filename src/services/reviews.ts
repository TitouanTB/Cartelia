import { api } from '@/lib/api'

export type ReviewStatus = 'pending' | 'published' | 'flagged'

export type Review = {
  id: string
  authorName: string
  rating: number
  comment: string
  createdAt: string
  status: ReviewStatus
  platform: 'google' | 'facebook' | 'thefork' | 'direct'
}

export type ReviewFilters = {
  rating?: number
  status?: ReviewStatus | 'all'
}

export type ReviewsResponse = {
  data: Review[]
  total: number
}

export type ReviewStats = {
  ratingDistribution: { rating: number; count: number }[]
  averageRating: number
  reviewCount: number
  responseRate: number
}

export const reviewService = {
  async list(restaurantId: string, filters: ReviewFilters = {}): Promise<ReviewsResponse> {
    const query = new URLSearchParams({ restaurantId })
    if (filters.rating) query.append('rating', filters.rating.toString())
    if (filters.status && filters.status !== 'all') query.append('status', filters.status)
    return api.get<ReviewsResponse>(`/avis?${query.toString()}`)
  },

  async reply(reviewId: string, message: string) {
    return api.post(`/avis/reply`, { reviewId, message })
  },

  async request(restaurantId: string, payload: { channel: 'email' | 'whatsapp'; audience: string[] }) {
    return api.post(`/avis/request`, { restaurantId, ...payload })
  },

  async stats(restaurantId: string, range?: string) {
    const query = new URLSearchParams({ restaurantId })
    if (range) query.append('range', range)
    return api.get<ReviewStats>(`/avis/stats?${query.toString()}`)
  },
}
