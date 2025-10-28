import { api } from '@/lib/api'
import { Restaurant } from '@/lib/auth'

export type IntegrationStatus = {
  channel: 'google' | 'whatsapp'
  status: 'connected' | 'pending' | 'disconnected'
  lastSyncedAt?: string
  qrImageUrl?: string
}

export type UpdateRestaurantPayload = Partial<Pick<Restaurant, 'name' | 'logoUrl' | 'primaryColor'>> & {
  restaurantId: string
}

export const settingsService = {
  async getWhatsAppQR() {
    return api.get<{ qrUrl: string }>('/integrations/whatsapp/qr')
  },

  async getIntegrationStatus(): Promise<IntegrationStatus[]> {
    return api.get<IntegrationStatus[]>('/integrations/whatsapp/status')
  },

  async updateRestaurant(payload: UpdateRestaurantPayload) {
    return api.post('/restaurant/update', payload)
  },
}
