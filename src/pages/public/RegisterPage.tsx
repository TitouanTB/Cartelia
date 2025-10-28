import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { publicService, RegisterPayload } from '@/services/public'
import Button from '@/components/ui/Button'
import { useForm } from 'react-hook-form'
import { useToast } from '@/components/toast/ToastProvider'

export default function RegisterPage() {
  const { id } = useParams<{ id: string }>()
  const { showToast } = useToast()
  const [submitted, setSubmitted] = useState(false)

  const { data, isLoading } = useQuery({
    queryKey: ['register-public', id],
    queryFn: () => publicService.getRegistration(id!),
    enabled: !!id,
  })

  const { register, handleSubmit, formState: { errors } } = useForm<Omit<RegisterPayload, 'restaurantId'>>()

  useEffect(() => {
    if (id) {
      publicService.trackScan(id, 'register')
    }
  }, [id])

  const onSubmit = async (values: Omit<RegisterPayload, 'restaurantId'>) => {
    if (!id) return
    try {
      await publicService.submitRegistration({ ...values, restaurantId: id })
      showToast({ title: 'Inscription réussie', type: 'success' })
      setSubmitted(true)
    } catch (error: any) {
      showToast({ title: 'Erreur', description: error?.message ?? 'Erreur lors de l\'inscription', type: 'error' })
    }
  }

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-dark-100">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-violet-500 border-t-transparent"></div>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-dark-100 px-6 text-white">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-dark-200/80 p-10 text-center shadow-2xl">
          <div className="text-6xl">🎉</div>
          <h2 className="mt-6 text-2xl font-bold">Merci !</h2>
          <p className="mt-3 text-sm text-white/60">
            Votre inscription est confirmée. Vous recevrez nos actualités et offres exclusives par email et WhatsApp.
          </p>
          <Button variant="primary" className="mt-8 w-full" onClick={() => window.close()}>
            Fermer
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-100 text-white">
      <header className="border-b border-white/10 bg-dark-200 px-6 py-8">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-4">
            {data?.logoUrl && <img src={data.logoUrl} alt={data.restaurantName} className="h-12 w-12 rounded-xl object-cover" />}
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-violet-300">Inscription</p>
              <h1 className="text-3xl font-bold">{data?.restaurantName}</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-12">
        <div className="rounded-3xl border border-white/10 bg-dark-200/80 p-10 shadow-2xl">
          <h2 className="text-2xl font-semibold">Rejoignez notre communauté</h2>
          <p className="mt-2 text-sm text-white/60">
            Inscrivez-vous pour recevoir nos actualités, offres exclusives et demandes d'avis. Vous pourrez vous désinscrire à tout moment.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
            <div>
              <label className="text-sm text-white/70">Nom complet</label>
              <input
                type="text"
                {...register('name', { required: true })}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-dark-300 px-4 py-3 text-white focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                placeholder="Jean Dupont"
              />
              {errors.name && <p className="mt-1 text-xs text-rose-400">Nom requis</p>}
            </div>

            <div>
              <label className="text-sm text-white/70">Email</label>
              <input
                type="email"
                {...register('email', { required: true })}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-dark-300 px-4 py-3 text-white"
                placeholder="jean@example.com"
              />
              {errors.email && <p className="mt-1 text-xs text-rose-400">Email requis</p>}
            </div>

            <div>
              <label className="text-sm text-white/70">Téléphone (avec indicatif)</label>
              <input
                type="tel"
                {...register('phone', { required: true })}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-dark-300 px-4 py-3 text-white"
                placeholder="+33 6 12 34 56 78"
              />
              {errors.phone && <p className="mt-1 text-xs text-rose-400">Téléphone requis</p>}
            </div>

            <label className="flex cursor-pointer items-start gap-3">
              <input type="checkbox" {...register('whatsappConsent', { required: true })} className="mt-1" />
              <span className="text-xs text-white/60">
                J'accepte de recevoir des emails et messages WhatsApp pour des demandes d'avis, offres et actualités. Conformément au RGPD, vous pouvez vous désinscrire à tout moment.
              </span>
            </label>
            {errors.whatsappConsent && <p className="text-xs text-rose-400">Consentement requis</p>}

            <Button type="submit" variant="primary" className="w-full" size="lg">
              S'inscrire
            </Button>
          </form>
        </div>
      </main>
    </div>
  )
}
