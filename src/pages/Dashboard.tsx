import { useQuery } from '@tanstack/react-query'
import { dashboardService, CopilotSuggestion, RecentActivity } from '@/services/dashboard'
import { useAuth } from '@/context/AuthContext'
import KPICard from '@/components/ui/KPICard'
import { DataTable } from '@/components/ui/DataTable'
import { format } from 'date-fns'
import Button from '@/components/ui/Button'

export default function Dashboard() {
  const { selectedRestaurantId } = useAuth()

  const { data, isLoading } = useQuery({
    queryKey: ['dashboard-stats', selectedRestaurantId],
    queryFn: () => dashboardService.getStats(selectedRestaurantId!),
    enabled: !!selectedRestaurantId,
  })

  if (!selectedRestaurantId) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-white/60">Veuillez sélectionner un restaurant</p>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-violet-500 border-t-transparent"></div>
      </div>
    )
  }

  const stats = data?.stats

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Tableau de Bord</h1>
        <p className="mt-1 text-white/60">Vue d'ensemble de vos performances</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          label="Avis Totaux"
          value={stats?.totalReviews ?? 0}
          change={stats?.reviewsChange}
          trend={stats?.reviewsChange && stats.reviewsChange > 0 ? 'up' : 'down'}
          icon="⭐"
          gradient="from-orange-500 to-amber-500"
        />
        <KPICard
          label="Note Moyenne"
          value={stats?.avgRating?.toFixed(1) ?? '0.0'}
          icon="📊"
          gradient="from-violet-500 to-purple-500"
        />
        <KPICard
          label="Clients Réactivés"
          value={stats?.reactivatedClients ?? 0}
          change={stats?.clientsChange}
          trend={stats?.clientsChange && stats.clientsChange > 0 ? 'up' : 'down'}
          icon="👥"
          gradient="from-rose-500 to-pink-500"
        />
        <KPICard
          label="ROI"
          value={`${stats?.roi ?? 0}%`}
          change={stats?.revenueChange}
          trend={stats?.revenueChange && stats.revenueChange > 0 ? 'up' : 'down'}
          icon="💰"
          gradient="from-emerald-500 to-green-500"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-dark-200/80 p-6 shadow-lg">
          <h2 className="text-xl font-semibold text-white">Suggestions Copilot</h2>
          <p className="mt-1 text-sm text-white/60">Actions recommandées par l'IA</p>

          <div className="mt-6 space-y-3">
            {data?.suggestions?.map((suggestion: CopilotSuggestion) => (
              <div
                key={suggestion.id}
                className="group cursor-pointer rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-violet-500/40 hover:shadow-lg hover:shadow-violet-500/20"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-white group-hover:text-violet-400">{suggestion.title}</h3>
                    <p className="mt-1 text-sm text-white/60">{suggestion.description}</p>
                  </div>
                  <span className={`rounded-full px-2 py-1 text-xs font-semibold ${
                    suggestion.priority === 'high'
                      ? 'bg-rose-500/20 text-rose-300'
                      : suggestion.priority === 'medium'
                      ? 'bg-orange-500/20 text-orange-300'
                      : 'bg-violet-500/20 text-violet-300'
                  }`}>
                    {suggestion.priority === 'high' ? 'Urgent' : suggestion.priority === 'medium' ? 'Moyen' : 'Faible'}
                  </span>
                </div>
              </div>
            )) ?? (
              <p className="text-sm text-white/50">Aucune suggestion pour le moment</p>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-dark-200/80 p-6 shadow-lg">
          <h2 className="text-xl font-semibold text-white">Activité Récente</h2>
          <p className="mt-1 text-sm text-white/60">Dernières actions importantes</p>

          <div className="mt-6 space-y-3">
            {data?.recentActivity?.map((activity: RecentActivity) => (
              <div
                key={activity.id}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <div className={`mt-1 rounded-lg p-2 text-xl ${
                  activity.type === 'review'
                    ? 'bg-orange-500/20'
                    : activity.type === 'campaign'
                    ? 'bg-violet-500/20'
                    : activity.type === 'scan'
                    ? 'bg-rose-500/20'
                    : 'bg-emerald-500/20'
                }`}>
                  {activity.type === 'review' ? '⭐' : activity.type === 'campaign' ? '📧' : activity.type === 'scan' ? '📱' : '📝'}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-white">{activity.title}</h4>
                  <p className="mt-0.5 text-xs text-white/60">{activity.description}</p>
                  <p className="mt-1 text-xs text-white/40">{format(new Date(activity.timestamp), 'dd/MM/yyyy HH:mm')}</p>
                </div>
              </div>
            )) ?? (
              <p className="text-sm text-white/50">Aucune activité récente</p>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-dark-200/80 p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">Actions Rapides</h2>
            <p className="mt-1 text-sm text-white/60">Lancez vos actions les plus fréquentes</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Button variant="primary" icon="📧" className="h-20 flex-col">
            <span>Nouvelle Campagne</span>
          </Button>
          <Button variant="secondary" icon="⭐" className="h-20 flex-col">
            <span>Demander des Avis</span>
          </Button>
          <Button variant="secondary" icon="📱" className="h-20 flex-col">
            <span>Créer un QR Code</span>
          </Button>
          <Button variant="secondary" icon="📊" className="h-20 flex-col">
            <span>Voir Analytics</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
