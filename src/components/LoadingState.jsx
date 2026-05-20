import { t } from '../utils/language.js'

export default function LoadingState({ lang }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 animate-fade-in">
      <div className="relative w-12 h-12 mb-6">
        <div className="absolute inset-0 rounded-full border border-accent-violet/20" />
        <div
          className="absolute inset-0 rounded-full border-t border-accent-violet"
          style={{ animation: 'spin 1.5s linear infinite' }}
        />
        <div className="absolute inset-2 rounded-full border border-accent-gold/10" />
        <style>{`
          @keyframes spin { to { transform: rotate(360deg); } }
        `}</style>
      </div>
      <p className="text-text-faint text-xs font-mono tracking-widest uppercase">
        {t(lang, 'loading')}
      </p>
    </div>
  )
}
