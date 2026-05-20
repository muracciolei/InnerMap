import { useState } from 'react'
import { t } from '../utils/language.js'

const TRADITION_COLORS = {
  Stoicism: { accent: '#8b7cf8', bg: 'rgba(139,124,248,0.08)', border: 'rgba(139,124,248,0.2)' },
  Buddhism: { accent: '#5a9e8f', bg: 'rgba(90,158,143,0.08)', border: 'rgba(90,158,143,0.2)' },
  Taoism: { accent: '#c8a96e', bg: 'rgba(200,169,110,0.08)', border: 'rgba(200,169,110,0.2)' },
  Existentialism: { accent: '#d4788a', bg: 'rgba(212,120,138,0.08)', border: 'rgba(212,120,138,0.2)' },
  Psychology: { accent: '#7ab8d4', bg: 'rgba(122,184,212,0.08)', border: 'rgba(122,184,212,0.2)' },
}

function getColors(tradition) {
  return TRADITION_COLORS[tradition] || { accent: '#6b6880', bg: 'rgba(107,104,128,0.08)', border: 'rgba(107,104,128,0.2)' }
}

export default function ReflectionNode({ node, lang, onContinue }) {
  const [openPerspective, setOpenPerspective] = useState(null)

  return (
    <div className="animate-slide-up w-full max-w-xl mx-auto">
      {/* Title */}
      <h2 className="text-xl font-light text-text-primary mb-5 tracking-wide">
        {node.title}
      </h2>

      {/* Insight */}
      <p className="text-text-primary text-base leading-relaxed mb-8 text-balance border-l-2 border-accent-violet/40 pl-4">
        {node.insight}
      </p>

      {/* Perspectives */}
      {node.perspectives?.length > 0 && (
        <div className="mb-6">
          <p className="text-[10px] font-mono uppercase tracking-widest text-text-faint mb-3">
            {t(lang, 'perspectives')}
          </p>
          <div className="flex flex-col gap-2">
            {node.perspectives.map((p, i) => {
              const c = getColors(p.tradition)
              const isOpen = openPerspective === i

              return (
                <div
                  key={i}
                  className="rounded-xl border overflow-hidden transition-all duration-300"
                  style={{ borderColor: c.border, background: isOpen ? c.bg : 'transparent' }}
                >
                  <button
                    onClick={() => setOpenPerspective(isOpen ? null : i)}
                    className="w-full flex items-center justify-between px-4 py-3 text-left"
                  >
                    <span
                      className="text-xs font-mono font-medium uppercase tracking-wider"
                      style={{ color: c.accent }}
                    >
                      {p.tradition}
                    </span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      className="transition-transform duration-300 flex-shrink-0"
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        color: c.accent,
                      }}
                    >
                      <path d="M2 5l5 5 5-5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 animate-fade-in">
                      <p className="text-text-muted text-sm leading-relaxed">{p.text}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Micro-practice */}
      {node.micro_practice && (
        <div
          className="rounded-xl p-4 mb-8 border"
          style={{
            background: 'rgba(200,169,110,0.06)',
            borderColor: 'rgba(200,169,110,0.2)',
          }}
        >
          <p className="text-[10px] font-mono uppercase tracking-widest text-accent-gold mb-2">
            {t(lang, 'practice')}
          </p>
          <p className="text-text-muted text-sm leading-relaxed">{node.micro_practice}</p>
        </div>
      )}

      {/* Continue */}
      <button onClick={onContinue} className="btn-ghost w-full">
        {t(lang, 'continue')} →
      </button>
    </div>
  )
}
