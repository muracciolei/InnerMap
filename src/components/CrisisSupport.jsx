import { CRISIS_RESOURCES } from '../utils/crisis.js'
import { t } from '../utils/language.js'

export default function CrisisSupport({ lang, onContinue }) {
  const resources = CRISIS_RESOURCES[lang] || CRISIS_RESOURCES.en

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#07070e]/95 backdrop-blur-sm px-4">
      <div className="w-full max-w-md animate-slide-up">
        <div className="card p-8">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 rounded-full bg-accent-rose/20 flex items-center justify-center flex-shrink-0">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 2a6 6 0 1 1 0 12A6 6 0 0 1 8 2z" stroke="#d4788a" strokeWidth="1.2" />
                <path d="M8 5v4" stroke="#d4788a" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="8" cy="11" r="0.8" fill="#d4788a" />
              </svg>
            </div>
            <h2 className="text-text-primary font-medium">{t(lang, 'crisis_title')}</h2>
          </div>

          <p className="text-text-muted text-sm leading-relaxed mb-6">
            {t(lang, 'crisis_text')}
          </p>

          <div className="mb-6">
            <p className="text-[10px] font-mono uppercase tracking-widest text-text-faint mb-3">
              {t(lang, 'crisis_resources')}
            </p>
            <div className="flex flex-col gap-2">
              {resources.map((r, i) => (
                <div key={i} className="card p-3">
                  <p className="text-text-primary text-sm font-medium">{r.name}</p>
                  <p className="text-text-muted text-xs mt-0.5">{r.info}</p>
                </div>
              ))}
            </div>
          </div>

          <button onClick={onContinue} className="btn-ghost w-full text-sm">
            {t(lang, 'crisis_continue')}
          </button>
        </div>
      </div>
    </div>
  )
}
