import { api } from '@/lib/api'

export type QRType = 'menu' | 'review' | 'register' | 'feedback'

export type QRCode = {
  id: string
  name: string
  type: QRType
  scans: number
  conversions: number
  conversionRate: number
  createdAt: string
  qrUrl: string
  publicUrl: string
}

export type QRListResponse = {
  data: QRCode[]
  total: number
  totalScans: number
  avgConversionRate: number
  activeTags: number
}

export type CreateQRPayload = {
  restaurantId: string
  name: string
  type: QRType
  targetId?: string
  label?: string
  message?: string
}

export type QRStats = {
  scansByDay: { date: string; scans: number }[]
  scansByLocation: { location: string; scans: number }[]
  conversions: number
}

export const qrService = {
  async list(restaurantId: string): Promise<QRListResponse> {
    return api.get<QRListResponse>(`/qr?restaurantId=${restaurantId}`)
  },

  async create(payload: CreateQRPayload): Promise<QRCode> {
    return api.post<QRCode>(`/qr/create`, payload)
  },

  async stats(qrId: string, range?: string): Promise<QRStats> {
    const query = range ? `?range=${range}` : ''
    return api.get<QRStats>(`/stats/scans/${qrId}${query}`)
  },
}
