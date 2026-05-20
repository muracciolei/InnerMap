import { useState } from 'react'
import { t } from '../utils/language.js'

export default function ApiKeySetup({ lang, onSave, existingKey }) {
  const [key, setKey] = useState(existingKey || '')
  const [showKey, setShowKey] = useState(false)
  const [error, setError] = useState('')

  function handleSave() {
    const trimmed = key.trim()
    if (!trimmed.startsWith('sk-ant-')) {
      setError('Key must start with sk-ant-')
      return
    }
    onSave(trimmed)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#07070e]/95 backdrop-blur-sm px-4">
      <div className="w-full max-w-md animate-slide-up">
        <div className="card p-8">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-accent-violet/20 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 1a4 4 0 0 1 4 4v1H4V5a4 4 0 0 1 4-4z" stroke="#8b7cf8" strokeWidth="1.2" />
                <rect x="2" y="6" width="12" height="9" rx="2" stroke="#8b7cf8" strokeWidth="1.2" />
                <circle cx="8" cy="10.5" r="1" fill="#8b7cf8" />
              </svg>
            </div>
            <h2 className="text-text-primary font-medium">{t(lang, 'api_key_title')}</h2>
          </div>

          <p className="text-text-muted text-sm mb-6 leading-relaxed">{t(lang, 'api_key_desc')}</p>

          {/* Input */}
          <div className="relative mb-2">
            <input
              type={showKey ? 'text' : 'password'}
              value={key}
              onChange={(e) => {
                setKey(e.target.value)
                setError('')
              }}
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
              placeholder={t(lang, 'api_key_placeholder')}
              className="input-field pr-10 font-mono text-sm"
              autoFocus
            />
            <button
              onClick={() => setShowKey((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-faint hover:text-text-muted transition-colors"
            >
              {showKey ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" stroke="currentColor" strokeWidth="1.2" />
                  <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.2" />
                  <line x1="2" y1="2" x2="14" y2="14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" stroke="currentColor" strokeWidth="1.2" />
                  <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              )}
            </button>
          </div>

          {error && <p className="text-accent-rose text-xs mb-4">{error}</p>}

          <button
            onClick={handleSave}
            disabled={!key.trim()}
            className="btn-primary w-full mt-4 disabled:opacity-40 disabled:cursor-not-allowed disabled:scale-100"
          >
            {t(lang, 'api_key_save')}
          </button>

          <p className="text-center text-text-faint text-xs mt-4 font-mono">
            {t(lang, 'api_key_link')}
          </p>
        </div>
      </div>
    </div>
  )
}
