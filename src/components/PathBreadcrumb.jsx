import { t } from '../utils/language.js'

const EMOTION_COLORS = {
  calm: 'text-accent-sage',
  neutral: 'text-text-muted',
  reflective: 'text-accent-violet',
  tense: 'text-accent-rose',
  expansive: 'text-accent-gold',
}

export default function PathBreadcrumb({ path, lang }) {
  if (!path || path.length === 0) return null

  return (
    <div className="flex items-center gap-1.5 flex-wrap px-1">
      <span className="text-text-faint text-[10px] font-mono uppercase tracking-widest mr-1">
        {t(lang, 'path_label')}
      </span>
      {path.map((step, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="text-text-faint flex-shrink-0">
              <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          <span
            className={`text-[10px] font-mono truncate max-w-[100px] ${
              i === path.length - 1 ? 'text-text-muted' : 'text-text-faint'
            }`}
          >
            {step.label}
          </span>
        </span>
      ))}
    </div>
  )
}
