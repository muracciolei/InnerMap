import { useEffect, useState } from 'react'
import { SUPPORTED_LANGUAGES, t } from '../utils/language.js'

const STAR_COUNT = 40

function Stars() {
  const [stars] = useState(() =>
    Array.from({ length: STAR_COUNT }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 1.5 + 0.5,
      delay: Math.random() * 4,
      duration: Math.random() * 3 + 2,
    }))
  )

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full bg-text-primary animate-pulse-soft"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
            opacity: 0.15 + Math.random() * 0.25,
          }}
        />
      ))}
    </div>
  )
}

export default function WelcomeScreen({ lang, onBegin, onChangeLanguage }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#07070e]">
      <Stars />

      {/* Glow orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(139,124,248,0.06) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Language selector — top right */}
      <div className="absolute top-6 right-6">
        <select
          value={lang}
          onChange={(e) => onChangeLanguage(e.target.value)}
          className="bg-surface border border-border text-text-muted text-xs rounded-lg px-2.5 py-1.5
                     focus:outline-none focus:border-accent-violet cursor-pointer font-mono
                     appearance-none pr-6"
          style={{ backgroundImage: 'none' }}
        >
          {Object.entries(SUPPORTED_LANGUAGES).map(([code, name]) => (
            <option key={code} value={code} className="bg-surface-2">
              {name}
            </option>
          ))}
        </select>
      </div>

      {/* Main content */}
      <div
        className={`relative z-10 flex flex-col items-center text-center px-6 transition-all duration-1000 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        {/* Logo mark */}
        <div className="mb-8 animate-float">
          <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
            <circle cx="28" cy="28" r="26" stroke="rgba(139,124,248,0.3)" strokeWidth="1" />
            <circle cx="28" cy="28" r="18" stroke="rgba(139,124,248,0.2)" strokeWidth="1" />
            <circle cx="28" cy="28" r="4" fill="#8b7cf8" />
            <circle cx="28" cy="8" r="2" fill="#c8a96e" opacity="0.7" />
            <circle cx="28" cy="48" r="2" fill="#c8a96e" opacity="0.7" />
            <circle cx="8" cy="28" r="2" fill="#c8a96e" opacity="0.7" />
            <circle cx="48" cy="28" r="2" fill="#c8a96e" opacity="0.7" />
            <line x1="28" y1="10" x2="28" y2="24" stroke="rgba(139,124,248,0.4)" strokeWidth="0.75" />
            <line x1="28" y1="32" x2="28" y2="46" stroke="rgba(139,124,248,0.4)" strokeWidth="0.75" />
            <line x1="10" y1="28" x2="24" y2="28" stroke="rgba(139,124,248,0.4)" strokeWidth="0.75" />
            <line x1="32" y1="28" x2="46" y2="28" stroke="rgba(139,124,248,0.4)" strokeWidth="0.75" />
          </svg>
        </div>

        <h1 className="text-4xl sm:text-5xl font-light tracking-widest text-text-primary mb-3 uppercase">
          {t(lang, 'welcome_title')}
        </h1>

        <p className="text-sm text-text-muted tracking-[0.2em] font-mono mb-16 uppercase">
          {t(lang, 'welcome_subtitle')}
        </p>

        <button
          onClick={onBegin}
          className="group flex items-center gap-3 bg-transparent border border-accent-violet/40
                     text-accent-violet px-8 py-3.5 rounded-full font-light tracking-widest
                     uppercase text-sm transition-all duration-300
                     hover:bg-accent-violet/10 hover:border-accent-violet/80 hover:scale-105
                     focus:outline-none focus:ring-2 focus:ring-accent-violet/30"
        >
          {t(lang, 'begin')}
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Bottom subtle line */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-faint text-[10px] font-mono tracking-widest uppercase">
        v1.0
      </div>
    </div>
  )
}
