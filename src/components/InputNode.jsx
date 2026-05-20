import { useState } from 'react'
import { detectCrisis } from '../utils/crisis.js'

export default function InputNode({ node, onSubmit, onCrisis }) {
  const [text, setText] = useState('')
  const [sending, setSending] = useState(false)

  async function handleSubmit() {
    const trimmed = text.trim()
    if (!trimmed || sending) return

    if (detectCrisis(trimmed)) {
      onCrisis()
      return
    }

    setSending(true)
    onSubmit(trimmed)
  }

  return (
    <div className="animate-slide-up w-full max-w-xl mx-auto">
      <p className="text-text-primary text-base leading-relaxed mb-6 text-balance">
        {node.prompt}
      </p>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleSubmit()
        }}
        placeholder={node.placeholder}
        rows={4}
        className="input-field mb-3"
        autoFocus
        disabled={sending}
      />

      <div className="flex items-center justify-between">
        <span className="text-text-faint text-[10px] font-mono">⌘↵ to submit</span>
        <button
          onClick={handleSubmit}
          disabled={!text.trim() || sending}
          className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:scale-100 text-sm"
        >
          {sending ? '...' : '→'}
        </button>
      </div>
    </div>
  )
}
