import { api } from '@/lib/api'

export type CampaignChannel = 'email' | 'whatsapp'

export type CampaignStatus = 'draft' | 'scheduled' | 'sending' | 'sent' | 'failed'

export type Campaign = {
  id: string
  name: string
  channel: CampaignChannel
  audience: string
  sends: number
  opened?: number
  clicked?: number
  ctr?: number
  status: CampaignStatus
  createdAt: string
  scheduledAt?: string
}

export type CampaignsResponse = {
  data: Campaign[]
  total: number
  activeCampaigns: number
  avgOpenRate: number
  avgConversions: number
}

export type CreateCampaignPayload = {
  restaurantId: string
  name: string
  channel: CampaignChannel
  audienceSegment: string[]
  subject?: string
  message: string
  scheduledAt?: string
  templateId?: string
}

export type CampaignTemplate = {
  id: string
  name: string
  channel: CampaignChannel
  description: string
  subject?: string
  message: string
}

export const campaignService = {
  async list(restaurantId: string): Promise<CampaignsResponse> {
    return api.get<CampaignsResponse>(`/campaigns?restaurantId=${restaurantId}`)
  },

  async create(payload: CreateCampaignPayload) {
    return api.post(`/campaigns/create`, payload)
  },

  async send(campaignId: string) {
    return api.post(`/campaigns/send`, { campaignId })
  },

  async templates(channel?: CampaignChannel): Promise<CampaignTemplate[]> {
    const query = channel ? `?channel=${channel}` : ''
    return api.get<CampaignTemplate[]>(`/campaigns/templates${query}`)
  },
}
