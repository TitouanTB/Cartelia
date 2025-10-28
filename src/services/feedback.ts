import { api } from '@/lib/api'

export type FeedbackPayload = {
  satisfaction: number
  comment?: string
  features?: string[]
}

export const feedbackService = {
  async submit(payload: FeedbackPayload) {
    return api.post('/feedback', payload)
  },
}
