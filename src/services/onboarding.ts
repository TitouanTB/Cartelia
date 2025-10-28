import { api } from '@/lib/api'

export type OnboardingStepStatus = 'pending' | 'in_progress' | 'completed'

export type OnboardingStep = {
  id: string
  title: string
  description: string
  status: OnboardingStepStatus
  actions?: { id: string; label: string; href?: string }[]
}

export type OnboardingResponse = {
  steps: OnboardingStep[]
  currentStepId?: string
}

export const onboardingService = {
  async fetch(): Promise<OnboardingResponse> {
    return api.get<OnboardingResponse>('/onboarding')
  },

  async complete(stepId: string) {
    return api.post('/onboarding/complete', { stepId })
  },
}
