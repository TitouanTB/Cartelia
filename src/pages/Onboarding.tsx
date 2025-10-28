import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { onboardingService, OnboardingStep } from '@/services/onboarding'
import Button from '@/components/ui/Button'
import { useToast } from '@/components/toast/ToastProvider'

export default function Onboarding() {
  const { showToast } = useToast()
  const [currentStep, setCurrentStep] = useState(0)

  const { data, isLoading } = useQuery({
    queryKey: ['onboarding'],
    queryFn: () => onboardingService.fetch(),
  })

  const handleCompleteStep = async (stepId: string) => {
    try {
      await onboardingService.complete(stepId)
      showToast({ title: 'Étape complétée', type: 'success' })
      if (data?.steps && currentStep < data.steps.length - 1) {
        setCurrentStep(currentStep + 1)
      }
    } catch (error) {
      showToast({ title: 'Erreur', type: 'error' })
    }
  }

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-violet-500 border-t-transparent"></div>
      </div>
    )
  }

  const steps = data?.steps ?? []
  const step = steps[currentStep]

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Bienvenue sur Cartelia 🎉</h1>
        <p className="mt-2 text-white/60">Configurez votre compte en quelques étapes simples.</p>
      </div>

      <div className="flex items-center gap-2">
        {steps.map((s: OnboardingStep, index: number) => (
          <div key={s.id} className="flex flex-1 items-center gap-2">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ${
                s.status === 'completed'
                  ? 'bg-emerald-500 text-white'
                  : index === currentStep
                  ? 'bg-violet-500 text-white'
                  : 'bg-white/10 text-white/50'
              }`}
            >
              {s.status === 'completed' ? '✓' : index + 1}
            </div>
            {index < steps.length - 1 && <div className="h-1 flex-1 rounded-full bg-white/10"></div>}
          </div>
        ))}
      </div>

      {step && (
        <div className="rounded-2xl border border-white/10 bg-dark-200/80 p-10 shadow-lg">
          <h2 className="text-2xl font-bold text-white">{step.title}</h2>
          <p className="mt-2 text-white/60">{step.description}</p>

          {step.actions && step.actions.length > 0 && (
            <div className="mt-8 space-y-3">
              {step.actions.map((action: { id: string; label: string; href?: string }) => (
                <Button key={action.id} variant="secondary" className="w-full justify-between">
                  {action.label}
                  <span>→</span>
                </Button>
              ))}
            </div>
          )}

          <div className="mt-10 flex gap-4">
            {currentStep > 0 && (
              <Button variant="secondary" onClick={() => setCurrentStep(currentStep - 1)}>
                Précédent
              </Button>
            )}
            <Button variant="primary" className="flex-1" onClick={() => handleCompleteStep(step.id)}>
              {currentStep === steps.length - 1 ? 'Terminer' : 'Continuer'}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
