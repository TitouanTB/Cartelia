import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { qrService, CreateQRPayload, QRCode } from '@/services/qr'
import { useAuth } from '@/context/AuthContext'
import { DataTable } from '@/components/ui/DataTable'
import Button from '@/components/ui/Button'
import Modal from '@/components/modals/Modal'
import { useForm } from 'react-hook-form'
import { format } from 'date-fns'
import { useToast } from '@/components/toast/ToastProvider'

export default function QRPage() {
  const { selectedRestaurantId } = useAuth()
  const queryClient = useQueryClient()
  const { showToast } = useToast()
  const [isModalOpen, setIsModalOpen] = useState(false)

  const { data, isLoading } = useQuery({
    queryKey: ['qr', selectedRestaurantId],
    queryFn: () => qrService.list(selectedRestaurantId!),
    enabled: !!selectedRestaurantId,
  })

  const { register, handleSubmit, reset } = useForm<Omit<CreateQRPayload, 'restaurantId'>>()

  const onSubmit = async (values: Omit<CreateQRPayload, 'restaurantId'>) => {
    if (!selectedRestaurantId) return
    try {
      await qrService.create({ ...values, restaurantId: selectedRestaurantId })
      showToast({ title: 'QR créé', type: 'success' })
      setIsModalOpen(false)
      reset()
      queryClient.invalidateQueries({ queryKey: ['qr', selectedRestaurantId] })
    } catch (error: any) {
      showToast({ title: 'Erreur', description: error?.message, type: 'error' })
    }
  }

  if (!selectedRestaurantId) {
    return <div className="flex h-full items-center justify-center text-white/60">Sélectionnez un restaurant</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">QR & NFC</h1>
          <p className="mt-1 text-white/60">Générez et suivez vos QR codes intelligents</p>
        </div>
        <Button variant="primary" icon="➕" onClick={() => setIsModalOpen(true)}>Créer un QR</Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-dark-200/80 p-6 shadow-lg">
          <h3 className="text-white/70">Scans Totaux</h3>
          <p className="mt-2 text-3xl font-bold text-white">{data?.totalScans ?? 0}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-dark-200/80 p-6 shadow-lg">
          <h3 className="text-white/70">Taux de Conversion</h3>
          <p className="mt-2 text-3xl font-bold text-white">{data?.avgConversionRate ?? 0}%</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-dark-200/80 p-6 shadow-lg">
          <h3 className="text-white/70">Tags Actifs</h3>
          <p className="mt-2 text-3xl font-bold text-white">{data?.activeTags ?? 0}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-dark-200/80 p-6 shadow-lg">
        <h2 className="text-xl font-semibold text-white">Liste des QR Codes</h2>
        <div className="mt-6">
          <DataTable
            data={data?.data ?? []}
            rowKey={(row: QRCode) => row.id}
            isLoading={isLoading}
            columns={[
              { header: 'Nom', accessor: 'name' },
              { header: 'Type', accessor: 'type' },
              { header: 'Scans', accessor: 'scans' },
              { header: 'Conversions', accessor: 'conversions' },
              { header: 'Taux', accessor: (row: QRCode) => `${row.conversionRate}%` },
              { header: 'Créé', accessor: (row: QRCode) => format(new Date(row.createdAt), 'dd/MM/yyyy') },
              { header: 'Actions', accessor: () => <Button variant="ghost" size="sm">Partager</Button> },
            ]}
          />
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Créer un QR" size="md">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-sm text-white/70">Nom</label>
            <input
              {...register('name', { required: true })}
              className="mt-2 w-full rounded-xl border border-white/10 bg-dark-300 px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="text-sm text-white/70">Type</label>
            <select {...register('type')} className="mt-2 w-full rounded-xl border border-white/10 bg-dark-300 px-3 py-2 text-white">
              <option value="menu">Menu</option>
              <option value="review">Avis</option>
              <option value="register">Inscription</option>
              <option value="feedback">Feedback</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-white/70">Message</label>
            <textarea
              {...register('message')}
              rows={3}
              className="mt-2 w-full rounded-xl border border-white/10 bg-dark-300 px-3 py-2 text-white"
            ></textarea>
          </div>
          <Button type="submit" variant="primary" className="w-full">Créer</Button>
        </form>
      </Modal>
    </div>
  )
}
