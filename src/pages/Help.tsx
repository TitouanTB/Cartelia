import Button from '@/components/ui/Button'

export default function Help() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Support & Documentation</h1>
        <p className="mt-1 text-white/60">Besoin d'aide ? Retrouvez toutes les ressources ici.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-dark-200/80 p-6 shadow-lg">
          <h2 className="text-xl font-semibold text-white">Centre d'aide</h2>
          <p className="mt-2 text-sm text-white/60">Guides étape par étape pour configurer Cartelia.</p>
          <div className="mt-4 space-y-3 text-sm text-white/70">
            <p>• Configurer les intégrations WhatsApp et Google</p>
            <p>• Lancer votre première campagne</p>
            <p>• Automatiser les réponses aux avis</p>
          </div>
          <Button variant="secondary" className="mt-6">Ouvrir la documentation</Button>
        </div>

        <div className="rounded-2xl border border-white/10 bg-dark-200/80 p-6 shadow-lg">
          <h2 className="text-xl font-semibold text-white">Contact</h2>
          <p className="mt-2 text-sm text-white/60">Notre équipe support répond en moins de 24h.</p>
          <div className="mt-6">
            <label className="text-sm text-white/70">Votre message</label>
            <textarea className="mt-2 w-full rounded-xl border border-white/10 bg-dark-300 px-4 py-3 text-white" rows={4}></textarea>
            <Button variant="primary" className="mt-4">Envoyer</Button>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-dark-200/80 p-6 shadow-lg">
        <h2 className="text-xl font-semibold text-white">Tutoriels vidéo</h2>
        <p className="mt-2 text-sm text-white/60">Suivez nos tutoriels pour maîtriser Cartelia en quelques minutes.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {['Onboarding', 'Campagnes', 'Avis', 'QR Codes'].map((title) => (
            <div key={title} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="aspect-video rounded-lg bg-black/50"></div>
              <p className="mt-3 text-sm font-semibold text-white">{title}</p>
              <p className="text-xs text-white/60">Durée 3 min</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
