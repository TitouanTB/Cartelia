import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '@/context/AuthContext'
import Button from '@/components/ui/Button'
import { useToast } from '@/components/toast/ToastProvider'

const schema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(6, 'Mot de passe trop court'),
})

type FormValues = z.infer<typeof schema>

export default function Login() {
  const { login, signup, isSupabaseConfigured } = useAuth()
  const { showToast } = useToast()
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (values: FormValues) => {
    try {
      if (mode === 'login') {
        await login(values.email, values.password)
        showToast({ title: 'Connexion réussie', type: 'success' })
      } else {
        await signup(values.email, values.password)
        showToast({ title: 'Compte créé', description: 'Un email de confirmation a été envoyé.', type: 'success' })
      }
      window.location.href = '/app/dashboard'
    } catch (error: any) {
      showToast({ title: 'Erreur', description: error?.message ?? 'Une erreur est survenue', type: 'error' })
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-dark-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(147,23,253,0.18),_transparent_50%)]"></div>
      <div className="relative z-10 w-full max-w-4xl rounded-3xl border border-white/10 bg-dark-200/90 p-10 shadow-2xl backdrop-blur-xl lg:grid lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-violet-500 to-rose-500 text-2xl font-bold">
                C
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-white">Cartelia</h1>
                <p className="text-sm text-white/60">Copilot IA pour Restaurateurs</p>
              </div>
            </div>
            <h2 className="mt-10 text-3xl font-bold text-white">{mode === 'login' ? 'Ravi de vous revoir ✨' : 'Rejoignez Cartelia 🚀'}</h2>
            <p className="mt-3 text-sm text-white/60">
              {mode === 'login'
                ? 'Connectez-vous pour accéder à votre tableau de bord et piloter votre marketing.'
                : "Créez votre compte et automatisez la gestion de vos avis, campagnes et QR codes."}
            </p>
          </div>
          <div className="mt-10 hidden text-sm text-white/50 lg:block">
            <p className="font-semibold text-white/70">Points forts :</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>• Réponses IA personnalisées pour chaque avis</li>
              <li>• Campagnes Email & WhatsApp en 3 clics</li>
              <li>• QR codes intelligent pour booster vos conversions</li>
              <li>• Analytics avancés sur vos performances marketing</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 lg:mt-0">
          {!isSupabaseConfigured && (
            <div className="mb-6 rounded-2xl border border-amber-500/50 bg-amber-500/10 p-4 text-sm text-amber-200">
              Supabase n'est pas configuré. Ajoutez vos clés dans <code className="text-xs">.env</code> pour activer l'authentification.
            </div>
          )}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="text-sm font-medium text-white">Email</label>
              <input
                type="email"
                {...register('email')}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-dark-300/60 px-4 py-3 text-white placeholder-white/40 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                placeholder="vous@restaurant.fr"
              />
              {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>}
            </div>

            <div>
              <label className="text-sm font-medium text-white">Mot de passe</label>
              <input
                type="password"
                {...register('password')}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-dark-300/60 px-4 py-3 text-white placeholder-white/40 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                placeholder="••••••••"
              />
              {errors.password && <p className="mt-1 text-xs text-rose-400">{errors.password.message}</p>}
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Veuillez patienter...' : mode === 'login' ? 'Se connecter' : "Créer un compte"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-white/60">
            {mode === 'login' ? (
              <>
                Pas encore de compte ?{' '}
                <button className="text-violet-300 hover:text-violet-200" onClick={() => setMode('signup')}>
                  Inscription
                </button>
              </>
            ) : (
              <>
                Déjà membre ?{' '}
                <button className="text-violet-300 hover:text-violet-200" onClick={() => setMode('login')}>
                  Connexion
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  )
}
