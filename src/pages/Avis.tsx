import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { reviewService, ReviewFilters, Review } from '@/services/reviews'
import { useAuth } from '@/context/AuthContext'
import { DataTable } from '@/components/ui/DataTable'
import Button from '@/components/ui/Button'
import KPICard from '@/components/ui/KPICard'
import { format } from 'date-fns'

export default function Avis() {
  const { selectedRestaurantId } = useAuth()
  const [filters, setFilters] = useState<ReviewFilters>({ status: 'all' })

  const { data, isLoading } = useQuery({
    queryKey: ['reviews', selectedRestaurantId, filters],
    queryFn: () => reviewService.list(selectedRestaurantId!, filters),
    enabled: !!selectedRestaurantId,
  })

  const { data: stats } = useQuery({
    queryKey: ['review-stats', selectedRestaurantId],
    queryFn: () => reviewService.stats(selectedRestaurantId!),
    enabled: !!selectedRestaurantId,
  })

  if (!selectedRestaurantId) {
    return <div className="flex h-full items-center justify-center">
      <p className="text-white/60">Veuillez sélectionner un restaurant</p>
    </div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Avis Clients</h1>
          <p className="mt-1 text-white/60">Gérez vos avis et améliorez votre réputation</p>
        </div>
        <Button variant="primary" icon="⭐">Demander des Avis</Button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          label="Total Avis"
          value={stats?.reviewCount ?? 0}
          icon="⭐"
          gradient="from-orange-500 to-amber-500"
        />
        <KPICard
          label="Note Moyenne"
          value={stats?.averageRating?.toFixed(1) ?? '0.0'}
          icon="📊"
          gradient="from-violet-500 to-purple-500"
        />
        <KPICard
          label="Taux de Réponse"
          value={`${stats?.responseRate ?? 0}%`}
          icon="💬"
          gradient="from-rose-500 to-pink-500"
        />
        <KPICard
          label="5 Étoiles"
          value={stats?.ratingDistribution?.find((r) => r.rating === 5)?.count ?? 0}
          icon="🌟"
          gradient="from-emerald-500 to-green-500"
        />
      </div>

      <div className="rounded-2xl border border-white/10 bg-dark-200/80 p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">Liste des Avis</h2>
          <select
            value={filters.status ?? 'all'}
            onChange={(e) => setFilters({ ...filters, status: e.target.value as any })}
            className="rounded-xl border border-white/10 bg-dark-300 px-3 py-2 text-sm text-white"
          >
            <option value="all">Tous</option>
            <option value="pending">En attente</option>
            <option value="published">Publiés</option>
            <option value="flagged">Signalés</option>
          </select>
        </div>

        <div className="mt-6">
          <DataTable
            columns={[
              { header: 'Auteur', accessor: 'authorName' },
              { header: 'Note', accessor: (row: Review) => `${'⭐'.repeat(row.rating)}` },
              { header: 'Commentaire', accessor: 'comment' },
              { header: 'Plateforme', accessor: 'platform' },
              { header: 'Date', accessor: (row: Review) => format(new Date(row.createdAt), 'dd/MM/yyyy') },
              { header: 'Status', accessor: (row: Review) => <span className={`rounded-full px-2 py-1 text-xs ${
                row.status === 'published' ? 'bg-emerald-500/20 text-emerald-300' : 
                row.status === 'flagged' ? 'bg-rose-500/20 text-rose-300' : 
                'bg-violet-500/20 text-violet-300'
              }`}>{row.status}</span> },
            ]}
            data={data?.data ?? []}
            rowKey={(row: Review) => row.id}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  )
}
