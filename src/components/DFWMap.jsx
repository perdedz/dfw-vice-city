import { motion, AnimatePresence } from 'framer-motion'
import { HOUSEHOLDS, VENUES, HIGHWAYS } from '../data/locations'
import { CHARACTERS } from '../data/characters'

const W = 1000
const H = 620

function pulse(color) {
  return `drop-shadow(0 0 8px ${color}) drop-shadow(0 0 20px ${color}60)`
}

export default function DFWMap({ events, activeEvent, onEventClick, activeAct }) {
  const visibleEvents = events.filter(e => !e.isHidden || e.id === 'nishali_removed')

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: '#080810' }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        style={{ width: '100%', height: '100%' }}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Background grid */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff06" strokeWidth="0.5" />
          </pattern>
          <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0d0d2a" />
            <stop offset="100%" stopColor="#080810" />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#mapGlow)" />
        <rect width={W} height={H} fill="url(#grid)" />

        {/* Austin connector line (dashed, going south off-map) */}
        <line
          x1="420" y1="575" x2="420" y2={H}
          stroke="#9b30ff40" strokeWidth="1.5" strokeDasharray="6 4"
        />
        <text x="425" y="608" fill="#9b30ff80" fontSize="9"
          fontFamily="var(--font-mono)" letterSpacing="2">
          ↓ AUSTIN (195 mi)
        </text>

        {/* Highway paths */}
        {HIGHWAYS.map(hw => (
          <path
            key={hw.id}
            d={hw.path}
            fill="none"
            stroke="#ffffff0a"
            strokeWidth={hw.id.startsWith('i') ? 2 : 1.2}
            strokeLinecap="round"
          />
        ))}

        {/* Highway labels */}
        <text x="404" y="26" fill="#ffffff15" fontSize="8" fontFamily="var(--font-mono)">I-35E</text>
        <text x="800" y="315" fill="#ffffff15" fontSize="8" fontFamily="var(--font-mono)">I-635</text>
        <text x="800" y="375" fill="#ffffff15" fontSize="8" fontFamily="var(--font-mono)">I-30</text>

        {/* Act boundary labels */}
        <text x="16" y="20" fill="#ffffff20" fontSize="9" fontFamily="var(--font-title)" letterSpacing="3">
          NORTH TEXAS METRO
        </text>

        {/* Event markers */}
        {visibleEvents.map(ev => {
          const loc = HOUSEHOLDS[ev.location] || VENUES[ev.location]
          if (!loc) return null
          const isActive = activeEvent?.id === ev.id
          const isMystery = ev.type === 'mystery'
          const isWedding = ev.type === 'wedding'

          return (
            <motion.g
              key={ev.id}
              style={{ cursor: 'pointer' }}
              onClick={() => onEventClick(ev)}
              whileHover={{ scale: 1.3 }}
            >
              {isActive && (
                <motion.circle
                  cx={loc.x} cy={loc.y} r={22}
                  fill="none"
                  stroke={isMystery ? '#888888' : '#ff2d78'}
                  strokeWidth="1"
                  strokeOpacity="0.4"
                  animate={{ r: [22, 34, 22], opacity: [0.4, 0, 0.4] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
              )}
              <circle
                cx={loc.x} cy={loc.y} r={isWedding ? 9 : 7}
                fill={isMystery ? '#222' : '#0d0d1a'}
                stroke={isMystery ? '#555' : (isWedding ? '#f5c400' : '#ff2d78')}
                strokeWidth={isWedding ? 2 : 1.5}
                style={{ filter: isActive ? `drop-shadow(0 0 6px #ff2d78)` : 'none' }}
              />
              <text
                x={loc.x} y={loc.y + 5}
                textAnchor="middle"
                fontSize={isWedding ? "8" : "7"}
                style={{ pointerEvents: 'none', userSelect: 'none' }}
              >
                {ev.icon}
              </text>
            </motion.g>
          )
        })}

        {/* Household pins */}
        {Object.values(HOUSEHOLDS).map(h => {
          const members = (h.members || []).map(id => CHARACTERS[id]).filter(Boolean)
          const isAustin = h.offMap
          const isActive = activeEvent && (
            activeEvent.location === h.id ||
            activeEvent.allChars?.some(c => h.members?.includes(c))
          )

          return (
            <g key={h.id}>
              {/* Glow ring for active household */}
              {isActive && !isAustin && (
                <motion.circle
                  cx={h.x} cy={h.y} r={28}
                  fill="none"
                  stroke={h.color}
                  strokeWidth="1"
                  animate={{ r: [28, 42, 28], opacity: [0.5, 0, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2.5 }}
                />
              )}

              {/* Pin base */}
              {!isAustin && (
                <>
                  <circle
                    cx={h.x} cy={h.y} r={14}
                    fill="#0d0d1a"
                    stroke={h.color}
                    strokeWidth="2"
                    style={{ filter: `drop-shadow(0 0 8px ${h.color}80)` }}
                  />
                  {/* Member initials */}
                  <text
                    x={h.x} y={h.y + 4}
                    textAnchor="middle"
                    fontSize="8"
                    fill={h.color}
                    fontFamily="var(--font-title)"
                    fontWeight="700"
                    style={{ pointerEvents: 'none' }}
                  >
                    {members.slice(0, 2).map(m => m.name[0]).join('')}
                  </text>

                  {/* Label */}
                  <text
                    x={h.x} y={h.y + 28}
                    textAnchor="middle"
                    fontSize="9"
                    fill={h.color}
                    fontFamily="var(--font-title)"
                    fontWeight="600"
                    letterSpacing="1"
                    style={{ filter: `drop-shadow(0 0 4px ${h.color})` }}
                  >
                    {h.label.toUpperCase()}
                  </text>
                  <text
                    x={h.x} y={h.y + 39}
                    textAnchor="middle"
                    fontSize="7.5"
                    fill={`${h.color}90`}
                    fontFamily="var(--font-body)"
                  >
                    {h.sublabel}
                  </text>
                </>
              )}
            </g>
          )
        })}
      </svg>

      {/* Scanlines overlay */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.04) 3px, rgba(0,0,0,0.04) 4px)',
      }} />

      {/* Corner branding */}
      <div style={{
        position: 'absolute', top: 16, right: 16,
        fontFamily: 'var(--font-mono)', fontSize: 10,
        color: '#ff2d78', letterSpacing: 3, opacity: 0.6,
      }}>
        DFW VICE CITY
      </div>
      <div style={{
        position: 'absolute', bottom: 80, right: 16,
        fontFamily: 'var(--font-mono)', fontSize: 9,
        color: '#6666aa', letterSpacing: 2,
      }}>
        {visibleEvents.length} MISSIONS · 7 HOUSEHOLDS · 5 YEARS
      </div>
    </div>
  )
}
