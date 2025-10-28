import { useForm } from 'react-hook-form'
import { publicService, WaitlistPayload } from '@/services/public'
import Button from '@/components/ui/Button'
import { useToast } from '@/components/toast/ToastProvider'

export default function WaitlistPage() {
  const { register, handleSubmit, reset } = useForm<WaitlistPayload>()
  const { showToast } = useToast()

  const onSubmit = async (values: WaitlistPayload) => {
    try {
      await publicService.submitWaitlist(values)
      showToast({ title: 'Merci !', description: 'Vous serez contacté prochainement.', type: 'success' })
      reset()
    } catch (error: any) {
      showToast({ title: 'Erreur', description: error?.message ?? 'Impossible de soumettre la demande', type: 'error' })
    }
  }

  return (
    <div className="min-h-screen bg-dark-100 text-white">
      <header className="flex items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-violet-500 to-rose-500 text-lg font-bold">
            C
          </div>
          <span className="text-xl font-semibold">Cartelia</span>
        </div>
        <Button variant="secondary" size="sm">Se connecter</Button>
      </header>

      <main className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(147,23,253,0.25),_transparent_60%)]"></div>
        <section className="relative mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">COPILOT IA POUR RESTAURATEURS</p>
              <h1 className="mt-6 text-4xl font-black leading-tight sm:text-5xl">
                Plus d'avis, plus de clients, <span className="text-orange-400">moins d'effort</span>
              </h1>
              <p className="mt-6 text-lg text-white/70">
                Automatisation des avis, campagnes Email & WhatsApp, QR codes intelligents, analytics et Copilot IA. Tout ce qu'il faut pour booster votre restaurant.
              </p>
              <div className="mt-8 flex flex-wrap gap-4 text-sm text-white/70">
                <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">⭐ +142 avis/mois</span>
                <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">📈 ROI x6</span>
                <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">🤖 Copilot IA assistant</span>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-dark-200/90 p-8 shadow-2xl backdrop-blur-xl">
              <h2 className="text-2xl font-semibold">Rejoindre la bêta</h2>
              <p className="mt-2 text-sm text-white/60">30 restaurants acceptés pour la bêta privée.</p>
              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
                <div>
                  <label className="text-sm text-white/70">Email professionnel</label>
                  <input
                    type="email"
                    {...register('email', { required: true })}
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-dark-300 px-4 py-3 text-white focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                    placeholder="vous@restaurant.fr"
                  />
                </div>
                <div>
                  <label className="text-sm text-white/70">Téléphone</label>
                  <input
                    type="tel"
                    {...register('phone')}
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-dark-300 px-4 py-3 text-white"
                    placeholder="06 12 34 56 78"
                  />
                </div>
                <Button type="submit" variant="primary" className="w-full" size="lg" icon="🚀">
                  Rejoindre la liste d'attente
                </Button>
              </form>
              <p className="mt-4 text-xs text-white/50">Pas de spam. Un email par semaine maximum.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Cartelia. Tous droits réservés.
      </footer>
    </div>
  )
}
