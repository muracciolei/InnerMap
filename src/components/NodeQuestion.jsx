import { useState } from 'react'

const EMOTION_CONFIG = {
  calm: { color: 'text-accent-sage', bg: 'bg-accent-sage/10', border: 'border-accent-sage/20', dot: 'bg-accent-sage' },
  neutral: { color: 'text-text-muted', bg: 'bg-text-muted/10', border: 'border-text-muted/20', dot: 'bg-text-muted' },
  reflective: { color: 'text-accent-violet', bg: 'bg-accent-violet/10', border: 'border-accent-violet/20', dot: 'bg-accent-violet' },
  tense: { color: 'text-accent-rose', bg: 'bg-accent-rose/10', border: 'border-accent-rose/20', dot: 'bg-accent-rose' },
  expansive: { color: 'text-accent-gold', bg: 'bg-accent-gold/10', border: 'border-accent-gold/20', dot: 'bg-accent-gold' },
}

export default function NodeQuestion({ node, onSelect }) {
  const [selected, setSelected] = useState(null)
  const ec = EMOTION_CONFIG[node.emotion_tag] || EMOTION_CONFIG.neutral

  function handleSelect(option) {
    if (selected) return
    setSelected(option.id)
    setTimeout(() => onSelect(option), 400)
  }

  return (
    <div className="animate-slide-up w-full max-w-xl mx-auto">
      {/* Emotion tag */}
      {node.emotion_tag && (
        <div className="flex items-center gap-2 mb-6">
          <div className={`w-1.5 h-1.5 rounded-full ${ec.dot}`} />
          <span className={`text-[10px] font-mono uppercase tracking-widest ${ec.color}`}>
            {node.emotion_tag}
          </span>
        </div>
      )}

      {/* Title */}
      <h2 className="text-xl font-light text-text-primary mb-3 tracking-wide">
        {node.title}
      </h2>

      {/* Question */}
      <p className="text-text-muted text-base leading-relaxed mb-8 text-balance">
        {node.question}
      </p>

      {/* Options */}
      <div className="flex flex-col gap-3">
        {node.options?.map((option) => (
          <button
            key={option.id}
            onClick={() => handleSelect(option)}
            disabled={!!selected}
            className={`group text-left px-5 py-4 rounded-xl border transition-all duration-300
              ${
                selected === option.id
                  ? `${ec.bg} ${ec.border} ${ec.color}`
                  : selected
                  ? 'border-border text-text-faint opacity-40 cursor-not-allowed'
                  : 'border-border text-text-primary hover:border-border-2 hover:bg-surface-2 cursor-pointer'
              }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-all duration-300 ${
                  selected === option.id ? ec.dot : 'bg-text-faint group-hover:bg-text-muted'
                }`}
              />
              <span className="text-sm font-light leading-relaxed">{option.label}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
