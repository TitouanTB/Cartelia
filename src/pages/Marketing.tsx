import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { campaignService, Campaign } from '@/services/campaigns'
import { useAuth } from '@/context/AuthContext'
import { DataTable } from '@/components/ui/DataTable'
import Button from '@/components/ui/Button'
import KPICard from '@/components/ui/KPICard'
import { format } from 'date-fns'

export default function Marketing() {
  const { selectedRestaurantId } = useAuth()
  const [channelFilter, setChannelFilter] = useState<'all' | 'email' | 'whatsapp'>('all')

  const { data, isLoading } = useQuery({
    queryKey: ['campaigns', selectedRestaurantId, channelFilter],
    queryFn: () => campaignService.list(selectedRestaurantId!),
    enabled: !!selectedRestaurantId,
  })

  if (!selectedRestaurantId) {
    return <div className="flex h-full items-center justify-center text-white/60">Sélectionnez un restaurant</div>
  }

  const campaigns: Campaign[] = data?.data?.filter((campaign) =>
    channelFilter === 'all' ? true : campaign.channel === channelFilter,
  ) ?? []

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Marketing</h1>
          <p className="mt-1 text-white/60">Pilotez vos campagnes email & WhatsApp</p>
        </div>
        <Button variant="primary" icon="➕">Nouvelle campagne</Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <KPICard
          label="Campagnes actives"
          value={data?.activeCampaigns ?? 0}
          icon="📣"
          gradient="from-emerald-500 to-teal-500"
        />
        <KPICard
          label="Taux d'ouverture"
          value={`${data?.avgOpenRate ?? 0}%`}
          icon="✉️"
          gradient="from-orange-500 to-amber-500"
        />
        <KPICard
          label="Conversions"
          value={`${data?.avgConversions ?? 0}%`}
          icon="🔥"
          gradient="from-violet-500 to-purple-500"
        />
      </div>

      <div className="rounded-2xl border border-white/10 bg-dark-200/80 p-6 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-semibold text-white">Campagnes</h2>
          <div className="flex items-center gap-3">
            <select
              value={channelFilter}
              onChange={(event) => setChannelFilter(event.target.value as any)}
              className="rounded-xl border border-white/10 bg-dark-300 px-3 py-2 text-sm text-white"
            >
              <option value="all">Tous les canaux</option>
              <option value="email">Email</option>
              <option value="whatsapp">WhatsApp</option>
            </select>
            <Button variant="secondary" icon="📄">Templates</Button>
          </div>
        </div>

        <div className="mt-6">
          <DataTable
            data={campaigns}
            rowKey={(row: Campaign) => row.id}
            isLoading={isLoading}
            columns={[
              { header: 'Campagne', accessor: 'name' },
              { header: 'Canal', accessor: (row: Campaign) => row.channel === 'email' ? 'Email' : 'WhatsApp' },
              { header: 'Audience', accessor: 'audience' },
              { header: 'Envois', accessor: (row: Campaign) => row.sends ?? 0 },
              { header: 'CTR', accessor: (row: Campaign) => `${row.ctr ?? 0}%` },
              { header: 'Statut', accessor: (row: Campaign) => <span className={`rounded-full px-2 py-1 text-xs ${
                row.status === 'sent' ? 'bg-emerald-500/20 text-emerald-300' :
                row.status === 'failed' ? 'bg-rose-500/20 text-rose-300' :
                row.status === 'scheduled' ? 'bg-orange-500/20 text-orange-300' : 'bg-violet-500/20 text-violet-300'
              }`}>{row.status}</span> },
              { header: 'Créée', accessor: (row: Campaign) => format(new Date(row.createdAt), 'dd/MM/yyyy') },
            ]}
          />
        </div>
      </div>
    </div>
  )
}
