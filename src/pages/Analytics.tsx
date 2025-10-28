import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { analyticsService, DateRange } from '@/services/analytics'
import { useAuth } from '@/context/AuthContext'
import LineChart from '@/components/charts/LineChart'
import Button from '@/components/ui/Button'

export default function Analytics() {
  const { selectedRestaurantId } = useAuth()
  const [range, setRange] = useState<DateRange>('30d')

  const { data, isLoading } = useQuery({
    queryKey: ['analytics', selectedRestaurantId, range],
    queryFn: () => analyticsService.fetch({ restaurantId: selectedRestaurantId!, range }),
    enabled: !!selectedRestaurantId,
  })

  if (!selectedRestaurantId) {
    return <div className="flex h-full items-center justify-center text-white/60">Sélectionnez un restaurant</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Analytics</h1>
          <p className="mt-1 text-white/60">Suivez vos performances marketing en temps réel</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={range}
            onChange={(event) => setRange(event.target.value as DateRange)}
            className="rounded-xl border border-white/10 bg-dark-300 px-3 py-2 text-sm text-white"
          >
            <option value="7d">7 derniers jours</option>
            <option value="30d">30 derniers jours</option>
            <option value="90d">90 derniers jours</option>
            <option value="12m">12 derniers mois</option>
          </select>
          <Button variant="secondary" icon="📥">Exporter</Button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex h-96 items-center justify-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-violet-500 border-t-transparent"></div>
        </div>
      ) : (
        <>
          <div className="rounded-2xl border border-white/10 bg-dark-200/80 p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-white">Évolution des Avis</h2>
            <div className="mt-6 h-80">
              <LineChart
                labels={data?.reviewsTrend?.map((item) => item.date) ?? []}
                datasets={[
                  {
                    label: 'Avis reçus',
                    data: data?.reviewsTrend?.map((item) => item.value) ?? [],
                    borderColor: '#9317FD',
                    backgroundColor: 'rgba(147, 23, 253, 0.1)',
                  },
                ]}
              />
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-dark-200/80 p-6 shadow-lg">
              <h2 className="text-xl font-semibold text-white">ROI par Canal</h2>
              <div className="mt-6 space-y-4">
                {data?.roiByChannel?.map((item) => (
                  <div key={item.channel} className="flex items-center justify-between">
                    <span className="text-sm capitalize text-white/70">{item.channel}</span>
                    <span className="text-lg font-semibold text-white">{item.roi}%</span>
                  </div>
                )) ?? <p className="text-sm text-white/50">Aucune donnée</p>}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-dark-200/80 p-6 shadow-lg">
              <h2 className="text-xl font-semibold text-white">Scans par Emplacement</h2>
              <div className="mt-6 space-y-4">
                {data?.scansByLocation?.map((item) => (
                  <div key={item.location} className="flex items-center justify-between">
                    <span className="text-sm text-white/70">{item.location}</span>
                    <span className="text-lg font-semibold text-white">{item.scans}</span>
                  </div>
                )) ?? <p className="text-sm text-white/50">Aucune donnée</p>}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
