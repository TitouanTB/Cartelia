import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { settingsService } from '@/services/settings'
import { useAuth } from '@/context/AuthContext'
import Button from '@/components/ui/Button'
import { uploadImage } from '@/lib/storage'
import { useToast } from '@/components/toast/ToastProvider'

export default function Settings() {
  const { selectedRestaurantId, restaurants } = useAuth()
  const queryClient = useQueryClient()
  const { showToast } = useToast()
  const [uploading, setUploading] = useState(false)

  const selectedRestaurant = restaurants.find((r) => r.id === selectedRestaurantId)

  const { data: integrations, isLoading: integrationsLoading } = useQuery({
    queryKey: ['integrations-status'],
    queryFn: () => settingsService.getIntegrationStatus(),
  })

  const { data: whatsappQR } = useQuery({
    queryKey: ['whatsapp-qr'],
    queryFn: () => settingsService.getWhatsAppQR(),
  })

  const handleLogoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file || !selectedRestaurantId) return

    setUploading(true)
    try {
      const path = `restaurants/${selectedRestaurantId}/logo-${Date.now()}.${file.name.split('.').pop()}`
      const { url, error } = await uploadImage(file, path)
      if (error) throw error

      await settingsService.updateRestaurant({ restaurantId: selectedRestaurantId, logoUrl: url })
      queryClient.invalidateQueries({ queryKey: ['auth'] })
      showToast({ title: 'Logo mis à jour', type: 'success' })
    } catch (error: any) {
      showToast({ title: 'Erreur', description: error?.message, type: 'error' })
    } finally {
      setUploading(false)
    }
  }

  if (!selectedRestaurantId) {
    return <div className="flex h-full items-center justify-center text-white/60">Sélectionnez un restaurant</div>
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Paramètres</h1>
        <p className="mt-1 text-white/60">Configurez votre restaurant et intégrations</p>
      </div>

      <div className="space-y-6">
        <div className="rounded-2xl border border-white/10 bg-dark-200/80 p-6 shadow-lg">
          <h2 className="text-xl font-semibold text-white">Branding</h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div>
              <label className="text-sm text-white/70">Nom du Restaurant</label>
              <input
                defaultValue={selectedRestaurant?.name}
                className="mt-2 w-full rounded-xl border border-white/10 bg-dark-300 px-4 py-2 text-white"
              />
            </div>
            <div>
              <label className="text-sm text-white/70">Couleur Principale</label>
              <input
                type="color"
                defaultValue={selectedRestaurant?.primaryColor ?? '#9317FD'}
                className="mt-2 h-10 w-full rounded-xl border border-white/10 bg-dark-300"
              />
            </div>
            <div>
              <label className="text-sm text-white/70">Logo</label>
              <div className="mt-2 flex items-center gap-4">
                {selectedRestaurant?.logoUrl && (
                  <img src={selectedRestaurant.logoUrl} alt="Logo" className="h-16 w-16 rounded-lg object-cover" />
                )}
                <label className="cursor-pointer rounded-xl border border-white/10 bg-dark-300 px-4 py-2 text-sm text-white hover:bg-white/5">
                  {uploading ? 'Envoi...' : 'Télécharger'}
                  <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} disabled={uploading} />
                </label>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <Button variant="primary">Enregistrer</Button>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-dark-200/80 p-6 shadow-lg">
          <h2 className="text-xl font-semibold text-white">Intégrations</h2>
          {integrationsLoading ? (
            <p className="mt-4 text-sm text-white/60">Chargement...</p>
          ) : (
            <div className="mt-6 space-y-4">
              {integrations?.map((integration) => (
                <div key={integration.channel} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4">
                  <div>
                    <h3 className="font-semibold capitalize text-white">{integration.channel}</h3>
                    <p className="text-sm text-white/60">
                      {integration.status === 'connected' ? 'Connecté' : integration.status === 'pending' ? 'En attente' : 'Non connecté'}
                    </p>
                  </div>
                  <div className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    integration.status === 'connected' ? 'bg-emerald-500/20 text-emerald-300' :
                    integration.status === 'pending' ? 'bg-orange-500/20 text-orange-300' :
                    'bg-rose-500/20 text-rose-300'
                  }`}>
                    {integration.status}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-white/10 bg-dark-200/80 p-6 shadow-lg">
          <h2 className="text-xl font-semibold text-white">WhatsApp Business</h2>
          <p className="mt-2 text-sm text-white/60">Scannez ce QR avec WhatsApp pour connecter votre compte</p>
          {whatsappQR?.qrUrl ? (
            <div className="mt-6 flex justify-center">
              <img src={whatsappQR.qrUrl} alt="WhatsApp QR" className="h-64 w-64 rounded-2xl bg-white p-4" />
            </div>
          ) : (
            <p className="mt-4 text-sm text-white/50">Aucun QR disponible</p>
          )}
        </div>
      </div>
    </div>
  )
}
