import { useState, useMemo } from 'react'
import { t } from '../utils/language.js'

function polarToXY(cx, cy, r, angleDeg) {
  const rad = (angleDeg - 90) * (Math.PI / 180)
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

export default function ConceptMap({ node, onSelect }) {
  const [hovered, setHovered] = useState(null)

  const W = 340
  const H = 300
  const cx = W / 2
  const cy = H / 2
  const orbitR = 110

  const satellites = useMemo(() => {
    return (node.nodes || []).map((n, i) => {
      const angle = (i / (node.nodes.length || 1)) * 360
      const pos = polarToXY(cx, cy, orbitR, angle)
      return { ...n, ...pos, angle }
    })
  }, [node.nodes, cx, cy, orbitR])

  function getConnectionPoints(satNode) {
    const dx = satNode.x - cx
    const dy = satNode.y - cy
    const dist = Math.sqrt(dx * dx + dy * dy)
    const norm = { x: dx / dist, y: dy / dist }
    return {
      x1: cx + norm.x * 20,
      y1: cy + norm.y * 20,
      x2: satNode.x - norm.x * 24,
      y2: satNode.y - norm.y * 24,
    }
  }

  return (
    <div className="animate-slide-up w-full max-w-xl mx-auto">
      <h2 className="text-xl font-light text-text-primary mb-2 tracking-wide">
        {node.center}
      </h2>

      <div className="relative flex justify-center mb-4">
        <svg
          width={W}
          height={H}
          viewBox={`0 0 ${W} ${H}`}
          className="overflow-visible"
        >
          {/* Orbit ring */}
          <circle
            cx={cx}
            cy={cy}
            r={orbitR}
            fill="none"
            stroke="rgba(139,124,248,0.08)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />

          {/* Connection lines */}
          {satellites.map((sat) => {
            const pts = getConnectionPoints(sat)
            const isHovered = hovered === sat.id
            return (
              <line
                key={`line-${sat.id}`}
                x1={pts.x1}
                y1={pts.y1}
                x2={pts.x2}
                y2={pts.y2}
                stroke={isHovered ? 'rgba(139,124,248,0.6)' : 'rgba(139,124,248,0.2)'}
                strokeWidth={isHovered ? 1.5 : 1}
                strokeDasharray={isHovered ? 'none' : '3 4'}
                className="transition-all duration-300"
              />
            )
          })}

          {/* Center node */}
          <circle cx={cx} cy={cy} r={22} fill="rgba(139,124,248,0.15)" stroke="rgba(139,124,248,0.5)" strokeWidth="1.5" />
          <circle cx={cx} cy={cy} r={5} fill="#8b7cf8" />
          <text
            x={cx}
            y={cy + 36}
            textAnchor="middle"
            fill="rgba(139,124,248,0.8)"
            fontSize="9"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="1"
          >
            {node.center?.toUpperCase()}
          </text>

          {/* Satellite nodes */}
          {satellites.map((sat) => {
            const isHovered = hovered === sat.id
            const labelOffset = sat.y < cy ? -30 : sat.y > cy + 20 ? 30 : sat.x < cx ? 0 : 0

            return (
              <g
                key={sat.id}
                onMouseEnter={() => setHovered(sat.id)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => onSelect(sat)}
                className="cursor-pointer"
              >
                <circle
                  cx={sat.x}
                  cy={sat.y}
                  r={isHovered ? 20 : 16}
                  fill={isHovered ? 'rgba(139,124,248,0.15)' : 'rgba(30,30,46,0.9)'}
                  stroke={isHovered ? 'rgba(139,124,248,0.7)' : 'rgba(139,124,248,0.25)'}
                  strokeWidth="1"
                  className="transition-all duration-200"
                />
                <circle
                  cx={sat.x}
                  cy={sat.y}
                  r={3}
                  fill={isHovered ? '#c8a96e' : '#6b6880'}
                  className="transition-colors duration-200"
                />
                <text
                  x={sat.x}
                  y={sat.y + (sat.y > cy + 20 ? 34 : sat.y < cy - 20 ? -26 : sat.x < cx ? 0 : 0)}
                  textAnchor={sat.x < cx - 30 ? 'end' : sat.x > cx + 30 ? 'start' : 'middle'}
                  fill={isHovered ? 'rgba(226,221,216,0.9)' : 'rgba(107,104,128,0.8)'}
                  fontSize="10"
                  fontFamily="Inter, sans-serif"
                  fontWeight="400"
                  className="transition-all duration-200 select-none"
                  dy={sat.y > cy + 20 ? '0' : sat.y < cy - 20 ? '0' : sat.x < cx ? '4' : '4'}
                  dx={sat.x < cx - 30 ? '-8' : sat.x > cx + 30 ? '8' : '0'}
                >
                  {sat.label}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      <p className="text-text-muted text-sm text-center mb-4">{node.prompt || t('en', 'which_explore')}</p>

      {/* Mobile-friendly node list */}
      <div className="sm:hidden flex flex-wrap gap-2 justify-center">
        {satellites.map((sat) => (
          <button
            key={sat.id}
            onClick={() => onSelect(sat)}
            className="card-hover px-3 py-2 text-xs text-text-muted hover:text-text-primary"
          >
            {sat.label}
          </button>
        ))}
      </div>
    </div>
  )
}
