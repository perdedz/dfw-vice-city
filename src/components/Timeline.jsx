import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { EVENTS, ACT_LABELS } from '../data/events'

const ACT_COLORS = {
  1: '#00f5ff', 2: '#f5c400', 3: '#ff2d78', 4: '#9b30ff',
}

const TYPE_ICONS = {
  wedding: '💒', milestone: '⭐', trip: '🗺️', drama: '🔥',
  hangout: '🎉', celebration: '🥂', moment: '💬', crisis: '🚨', mystery: '👻',
}

function dateToX(dateStr, minMs, rangeMs, totalWidth) {
  const ms = new Date(dateStr).getTime()
  return ((ms - minMs) / rangeMs) * totalWidth
}

export default function Timeline({ activeEvent, onEventClick }) {
  const [hoveredId, setHoveredId] = useState(null)
  const trackRef = useRef(null)

  const sortedEvents = [...EVENTS].sort((a, b) => new Date(a.date) - new Date(b.date))
  const minMs = new Date('2020-12-01').getTime()
  const maxMs = new Date('2026-05-01').getTime()
  const rangeMs = maxMs - minMs
  const W = 1000

  // Year tick marks
  const years = [2021, 2022, 2023, 2024, 2025, 2026]

  return (
    <div style={{
      position: 'relative', height: 90,
      background: 'linear-gradient(to top, #080810, #0d0d1a)',
      borderTop: '1px solid rgba(255,45,120,0.2)',
      overflow: 'visible',
    }}>
      <svg
        ref={trackRef}
        viewBox={`0 0 ${W} 90`}
        style={{ width: '100%', height: '100%', overflow: 'visible' }}
        preserveAspectRatio="none"
      >
        {/* Act bands */}
        {Object.entries(ACT_LABELS).map(([act, info]) => {
          const eventsInAct = EVENTS.filter(e => e.act === parseInt(act))
          if (!eventsInAct.length) return null
          const sorted = [...eventsInAct].sort((a, b) => new Date(a.date) - new Date(b.date))
          const x1 = dateToX(sorted[0].date, minMs, rangeMs, W) - 10
          const x2 = dateToX(sorted[sorted.length - 1].date, minMs, rangeMs, W) + 10
          return (
            <rect
              key={act}
              x={x1} y={0} width={x2 - x1} height={90}
              fill={`${ACT_COLORS[act]}08`}
            />
          )
        })}

        {/* Center baseline */}
        <line x1={0} y1={52} x2={W} y2={52} stroke="#ffffff10" strokeWidth="1" />

        {/* Year ticks */}
        {years.map(yr => {
          const x = dateToX(`${yr}-01-01`, minMs, rangeMs, W)
          return (
            <g key={yr}>
              <line x1={x} y1={46} x2={x} y2={58} stroke="#ffffff25" strokeWidth="1" />
              <text x={x} y={72} textAnchor="middle" fontSize="9"
                fontFamily="var(--font-mono)" fill="#6666aa" letterSpacing="1">
                {yr}
              </text>
            </g>
          )
        })}

        {/* Act labels */}
        {Object.entries(ACT_LABELS).map(([act, info]) => {
          const eventsInAct = EVENTS.filter(e => e.act === parseInt(act))
          if (!eventsInAct.length) return null
          const sorted = [...eventsInAct].sort((a, b) => new Date(a.date) - new Date(b.date))
          const midX = (
            dateToX(sorted[0].date, minMs, rangeMs, W) +
            dateToX(sorted[sorted.length - 1].date, minMs, rangeMs, W)
          ) / 2
          return (
            <text key={act} x={midX} y={14} textAnchor="middle"
              fontSize="8" fontFamily="var(--font-title)"
              fill={ACT_COLORS[act]} letterSpacing="2" opacity="0.7">
              {info.title}: {info.subtitle.toUpperCase()}
            </text>
          )
        })}

        {/* Event dots */}
        {sortedEvents.map(ev => {
          const x = dateToX(ev.date, minMs, rangeMs, W)
          const isActive = activeEvent?.id === ev.id
          const isHovered = hoveredId === ev.id
          const color = ACT_COLORS[ev.act]
          const isMystery = ev.type === 'mystery'
          const isWedding = ev.type === 'wedding'
          const r = isWedding ? 7 : (isMystery ? 4 : 5)

          return (
            <g
              key={ev.id}
              style={{ cursor: 'pointer' }}
              onClick={() => onEventClick(ev)}
              onMouseEnter={() => setHoveredId(ev.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {(isActive || isHovered) && (
                <circle cx={x} cy={52} r={r + 8}
                  fill="none" stroke={color} strokeWidth="1" opacity="0.4" />
              )}
              <circle
                cx={x} cy={52} r={r}
                fill={isActive ? color : (isMystery ? '#333' : `${color}60`)}
                stroke={color}
                strokeWidth={isActive ? 2 : 1}
                style={{
                  filter: isActive ? `drop-shadow(0 0 6px ${color})` : 'none',
                  transition: 'all 0.15s',
                }}
              />
              {/* Tooltip on hover */}
              {isHovered && !isActive && (
                <g>
                  <rect x={x - 70} y={20} width={140} height={22}
                    fill="#0d0d1a" rx="3"
                    stroke={`${color}50`} strokeWidth="1" />
                  <text x={x} y={35} textAnchor="middle"
                    fontSize="8" fontFamily="var(--font-mono)"
                    fill={color} letterSpacing="1">
                    {ev.title.substring(0, 22)}{ev.title.length > 22 ? '…' : ''}
                  </text>
                </g>
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}
