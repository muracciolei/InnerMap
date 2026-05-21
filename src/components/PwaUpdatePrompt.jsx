import { useRegisterSW } from 'virtual:pwa-register/react'

export default function PwaUpdatePrompt() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW()

  if (!needRefresh) return null

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
      <div className="flex items-center gap-4 bg-surface-3 border border-border-2 rounded-xl px-5 py-3 shadow-xl">
        <span className="text-text-muted text-xs">Update available</span>
        <button
          onClick={() => updateServiceWorker(true)}
          className="text-accent-violet text-xs font-medium hover:underline"
        >
          Reload
        </button>
        <button
          onClick={() => setNeedRefresh(false)}
          className="text-text-faint hover:text-text-muted transition-colors"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}
