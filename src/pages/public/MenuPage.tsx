import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { publicService } from '@/services/public'

export default function MenuPage() {
  const { id } = useParams<{ id: string }>()

  const { data, isLoading } = useQuery({
    queryKey: ['menu', id],
    queryFn: () => publicService.getMenu(id!),
    enabled: !!id,
  })

  useEffect(() => {
    if (id) {
      publicService.trackScan(id, 'menu')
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
    <div className="min-h-screen bg-dark-100 text-white">
      <header className="border-b border-white/10 bg-dark-200 px-6 py-6">
        <div className="mx-auto flex max-w-4xl items-center gap-4">
          {data?.logoUrl && <img src={data.logoUrl} alt={data.restaurantName} className="h-12 w-12 rounded-xl object-cover" />}
          <h1 className="text-2xl font-bold">{data?.restaurantName}</h1>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-10">
        {data?.categories?.map((category) => (
          <section key={category} className="mb-10">
            <h2 className="mb-6 text-xl font-semibold uppercase tracking-wide text-violet-300">{category}</h2>
            <div className="space-y-4">
              {data.items
                .filter((item) => item.category === category)
                .map((item) => (
                  <div key={item.id} className="flex gap-4 rounded-2xl border border-white/10 bg-dark-200/80 p-4">
                    {item.imageUrl && (
                      <img src={item.imageUrl} alt={item.name} className="h-24 w-24 rounded-xl object-cover" />
                    )}
                    <div className="flex-1">
                      <h3 className="font-semibold text-white">{item.name}</h3>
                      {item.description && <p className="mt-1 text-sm text-white/60">{item.description}</p>}
                    </div>
                    <p className="text-lg font-bold text-orange-400">{item.price}€</p>
                  </div>
                ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  )
}
