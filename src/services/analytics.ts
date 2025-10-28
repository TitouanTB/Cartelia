import { api } from '@/lib/api'

export type DateRange = '7d' | '30d' | '90d' | '12m' | 'custom'

export type AnalyticsFilters = {
  restaurantId: string
  range?: DateRange
  from?: string
  to?: string
  segment?: string
}

export type TrendPoint = {
  date: string
  value: number
}

export type AnalyticsResponse = {
  reviewsTrend: TrendPoint[]
  roiByChannel: { channel: string; roi: number }[]
  scansByLocation: { location: string; scans: number }[]
  conversions: { label: string; value: number }[]
}

export const analyticsService = {
  async fetch(filters: AnalyticsFilters) {
    const query = new URLSearchParams({ restaurantId: filters.restaurantId })
    if (filters.range) query.append('range', filters.range)
    if (filters.from) query.append('from', filters.from)
    if (filters.to) query.append('to', filters.to)
    if (filters.segment) query.append('segment', filters.segment)
    return api.get<AnalyticsResponse>(`/analytics?${query.toString()}`)
  },

  async export(filters: AnalyticsFilters) {
    const query = new URLSearchParams({ restaurantId: filters.restaurantId })
    if (filters.range) query.append('range', filters.range)
    if (filters.from) query.append('from', filters.from)
    if (filters.to) query.append('to', filters.to)
    if (filters.segment) query.append('segment', filters.segment)
    return api.get<{ url: string }>(`/analytics/export?${query.toString()}`)
  },
}
