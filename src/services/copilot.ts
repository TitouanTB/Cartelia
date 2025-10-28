import { api } from '@/lib/api'

export type CopilotMessage = {
  role: 'user' | 'assistant'
  content: string
  timestamp?: string
}

export type CopilotResponse = {
  message: string
  actions?: { id: string; label: string; data?: Record<string, unknown> }[]
}

export type QuickAction = {
  id: string
  label: string
  icon: string
  command: string
}

export const copilotService = {
  async sendCommand(restaurantId: string, command: string): Promise<CopilotResponse> {
    return api.post<CopilotResponse>('/copilot', { restaurantId, command })
  },

  quickActions: (): QuickAction[] => [
    { id: 'generate-campaign', label: 'Créer une campagne', icon: '📧', command: 'Créer une nouvelle campagne email' },
    { id: 'respond-reviews', label: 'Répondre aux avis', icon: '⭐', command: 'Répondre aux avis non traités' },
    { id: 'generate-qr', label: 'Générer un QR', icon: '📱', command: 'Créer un nouveau QR code' },
    { id: 'report', label: 'Rapport hebdomadaire', icon: '📊', command: 'Générer un rapport de la semaine' },
  ],
}
