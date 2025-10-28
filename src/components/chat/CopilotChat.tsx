import { useState } from 'react'
import clsx from 'clsx'
import { copilotService, CopilotMessage } from '@/services/copilot'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/components/toast/ToastProvider'

interface CopilotChatProps {
  isOpen: boolean
  onClose: () => void
}

export default function CopilotChat({ isOpen, onClose }: CopilotChatProps) {
  const { selectedRestaurantId } = useAuth()
  const { showToast } = useToast()
  const [messages, setMessages] = useState<CopilotMessage[]>([
    {
      role: 'assistant',
      content: 'Bonjour, je suis le Copilot Cartelia. Comment puis-je vous aider aujourd\'hui ?'
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSend = async () => {
    if (!input.trim() || !selectedRestaurantId) return

    const newMessage: CopilotMessage = { role: 'user', content: input, timestamp: new Date().toISOString() }
    const history = [...messages, newMessage]
    setMessages(history)
    setInput('')

    try {
      setIsLoading(true)
      const response = await copilotService.sendCommand(selectedRestaurantId, input)
      setMessages([
        ...history,
        {
          role: 'assistant',
          content: response.message,
          timestamp: new Date().toISOString(),
        },
      ])
    } catch (error) {
      console.error(error)
      showToast({
        title: 'Copilot indisponible',
        description: 'Impossible de contacter le Copilot pour le moment.',
        type: 'error',
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleQuickAction = async (command: string) => {
    setInput(command)
    await handleSend()
  }

  return (
    <div
      className={clsx(
        'pointer-events-none fixed inset-y-0 right-0 z-[999] w-full max-w-md translate-x-full transition-transform duration-300 ease-in-out',
        {
          '!pointer-events-auto translate-x-0': isOpen,
        },
      )}
    >
      <div className="flex h-full flex-col border-l border-white/10 bg-dark-200/95 backdrop-blur-lg">
        <div className="flex items-center justify-between border-b border-white/10 p-4">
          <div>
            <h3 className="text-lg font-semibold text-white">Copilot Cartelia</h3>
            <p className="text-xs text-white/60">Suggestions IA personnalisées</p>
          </div>
          <button onClick={onClose} className="rounded-full p-2 text-white/50 transition hover:bg-white/5 hover:text-white">
            ✕
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={clsx('flex', {
                'justify-end': message.role === 'user',
              })}
            >
              <div
                className={clsx(
                  'max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                  message.role === 'assistant'
                    ? 'bg-white/8 text-white'
                    : 'bg-gradient-to-br from-violet-500 to-rose-500 text-white shadow-lg shadow-violet-500/20',
                )}
              >
                {message.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-center gap-2 text-sm text-white/60">
              <span className="h-2 w-2 animate-ping rounded-full bg-violet-400"></span>
              Le Copilot réfléchit...
            </div>
          )}
        </div>

        <div className="border-t border-white/10 p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {copilotService.quickActions().map((action) => (
              <button
                key={action.id}
                onClick={() => handleQuickAction(action.command)}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70 transition hover:border-violet-500/40 hover:text-white"
              >
                {action.icon} {action.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-dark-300/60 px-3 py-2">
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Décrivez votre demande..."
              className="flex-1 resize-none bg-transparent text-sm text-white placeholder-white/40 focus:outline-none"
              rows={2}
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !selectedRestaurantId}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-rose-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Envoyer
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
