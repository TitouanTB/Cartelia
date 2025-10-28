import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { publicService } from '@/services/public'
import Button from '@/components/ui/Button'

export default function ReviewPage() {
  const { id } = useParams<{ id: string }>()

  const { data, isLoading } = useQuery({
    queryKey: ['review-public', id],
    queryFn: () => publicService.getReview(id!),
    enabled: !!id,
  })

  useEffect(() => {
    if (id) {
      publicService.trackScan(id, 'review')
    }
  }, [id])

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-dark-100">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-violet-500 border-t-transparent"></div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-dark-100 text-white">
      <header className="border-b border-white/10 bg-dark-200 px-6 py-8">
        <div className="mx-auto flex max-w-3xl items-center gap-4">
          {data?.logoUrl && <img src={data.logoUrl} alt={data.restaurantName} className="h-12 w-12 rounded-xl object-cover" />}
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-violet-300">Partagez votre expérience</p>
            <h1 className="text-3xl font-bold">{data?.restaurantName}</h1>
          </div>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-2xl rounded-3xl border border-white/10 bg-dark-200/80 p-10 text-center shadow-2xl">
          <h2 className="text-2xl font-semibold">Merci d'avoir scanné</h2>
          <p className="mt-3 text-sm text-white/60">
            Laissez-nous un avis pour aider d'autres clients à découvrir {data?.restaurantName}. Vos retours nous aident à nous améliorer.
          </p>
          <div className="mt-8 space-y-4">
            {data?.googleReviewUrl && (
              <Button
                as="a"
                href={data.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full justify-center"
                variant="primary"
                icon="⭐"
              >
                Avis Google
              </Button>
            )}
            {data?.whatsappUrl && (
              <Button
                as="a"
                href={data.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full justify-center"
                variant="secondary"
                icon="💬"
              >
                Avis via WhatsApp
              </Button>
            )}
          </div>
          <p className="mt-6 text-xs text-white/50">Merci pour votre confiance.</p>
        </div>
      </main>
    </div>
  )
}
