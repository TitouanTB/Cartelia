import { api } from '@/lib/api'

export type DashboardStats = {
  totalReviews: number
  avgRating: number
  reactivatedClients: number
  revenue: number
  roi: number
  reviewsChange: number
  clientsChange: number
  revenueChange: number
}

export type CopilotSuggestion = {
  id: string
  title: string
  description: string
  action: string
  priority: 'high' | 'medium' | 'low'
}

export type RecentActivity = {
  id: string
  type: 'review' | 'campaign' | 'scan' | 'registration'
  title: string
  description: string
  timestamp: string
}

export type DashboardData = {
  stats: DashboardStats
  suggestions: CopilotSuggestion[]
  recentActivity: RecentActivity[]
}

export const dashboardService = {
  async getStats(restaurantId: string): Promise<DashboardData> {
    return api.get<DashboardData>(`/dashboard/stats?restaurantId=${restaurantId}`)
  },
}
