import { motion } from 'framer-motion'
import { HOUSEHOLDS, VENUES, HIGHWAYS } from '../data/locations'
import { CHARACTERS } from '../data/characters'

const W = 1000
const H = 620

// Pixel-art player sprite (pure SVG rects, race-neutral, 16x16 ish)
function Player({ pos, facing, moving }) {
  const skin = '#d4a574'
  const shirt = '#ff2d78'   // Vice City pink
  const pants = '#2a3a8a'   // Jeans blue
  const hair = '#1a1a2e'

  // 4-direction sprite — we cheat with same body, flip-x for left/right
  const flipX = facing === 'left' ? -1 : 1
  const lookOffset = facing === 'up' ? -1 : facing === 'down' ? 1 : 0

  return (
    <g
      transform={`translate(${pos.x}, ${pos.y}) scale(${flipX}, 1)`}
      style={{ pointerEvents: 'none' }}
    >
      {/* Shadow */}
      <ellipse cx="0" cy="9" rx="6" ry="1.5" fill="#000" opacity="0.4" />

      {/* Walking bob */}
      <g transform={`translate(0, ${moving ? Math.sin(Date.now() / 80) * 0.6 : 0})`}>
        {/* Hair (top) */}
        <rect x="-4" y="-12" width="8" height="3" fill={hair} />
        {/* Head */}
        <rect x="-3" y="-10" width="6" height="5" fill={skin} />
        {/* Eyes */}
        <rect x={-1 + lookOffset} y="-8" width="1" height="1" fill="#000" />
        <rect x={1 + lookOffset} y="-8" width="1" height="1" fill="#000" />
        {/* T-shirt body */}
        <rect x="-4" y="-5" width="8" height="6" fill={shirt} />
        {/* Arms */}
        <rect x="-5" y="-5" width="1" height="5" fill={shirt} />
        <rect x="4" y="-5" width="1" height="5" fill={shirt} />
        {/* Hands */}
        <rect x="-5" y="0" width="1" height="1" fill={skin} />
        <rect x="4" y="0" width="1" height="1" fill={skin} />
        {/* Pants */}
        <rect x="-3" y="1" width="6" height="5" fill={pants} />
        {/* Legs (alternating for walk anim) */}
        {moving && Math.floor(Date.now() / 120) % 2 === 0 ? (
          <>
            <rect x="-3" y="6" width="2" height="2" fill={pants} />
            <rect x="2"  y="6" width="2" height="2" fill={pants} />
            <rect x="-3" y="6" width="2" height="1" fill="#000" opacity="0.3" />
          </>
        ) : (
          <>
            <rect x="-3" y="6" width="2" height="2" fill={pants} />
            <rect x="2"  y="6" width="2" height="2" fill={pants} />
            <rect x="2"  y="6" width="2" height="1" fill="#000" opacity="0.3" />
          </>
        )}
      </g>

      {/* Glow ring under player */}
      <circle cx="0" cy="2" r="14" fill="none"
        stroke="#ff2d78" strokeWidth="0.5" opacity="0.3" />
    </g>
  )
}

export default function DFWMap({
  events,
  activeEvent,
  visitedIds,
  playerPos,
  playerFacing,
  playerMoving,
  nearbyEvent,
}) {
  const visibleEvents = events.filter(e => !e.isHidden || e.id === 'nishali_removed')

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: '#080810' }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        style={{ width: '100%', height: '100%' }}
        preserveAspectRatio="xMidYMid meet"
      >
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

        {/* Austin connector */}
        <line x1="420" y1="575" x2="420" y2={H}
          stroke="#9b30ff40" strokeWidth="1.5" strokeDasharray="6 4" />
        <text x="425" y="608" fill="#9b30ff80" fontSize="9"
          fontFamily="var(--font-mono)" letterSpacing="2">
          ↓ AUSTIN (195 mi)
        </text>

        {/* Highways */}
        {HIGHWAYS.map(hw => (
          <path key={hw.id} d={hw.path} fill="none"
            stroke="#ffffff0a"
            strokeWidth={hw.id.startsWith('i') ? 2 : 1.2}
            strokeLinecap="round" />
        ))}

        <text x="404" y="26" fill="#ffffff15" fontSize="8" fontFamily="var(--font-mono)">I-35E</text>
        <text x="800" y="315" fill="#ffffff15" fontSize="8" fontFamily="var(--font-mono)">I-635</text>
        <text x="800" y="375" fill="#ffffff15" fontSize="8" fontFamily="var(--font-mono)">I-30</text>
        <text x="16" y="20" fill="#ffffff20" fontSize="9" fontFamily="var(--font-title)" letterSpacing="3">
          NORTH TEXAS METRO
        </text>

        {/* Event markers */}
        {visibleEvents.map(ev => {
          const loc = HOUSEHOLDS[ev.location] || VENUES[ev.location]
          if (!loc) return null
          const isActive = activeEvent?.id === ev.id
          const isNearby = nearbyEvent?.id === ev.id
          const isVisited = visitedIds?.has?.(ev.id)
          const isMystery = ev.type === 'mystery'
          const isWedding = ev.type === 'wedding'
          const ringColor = isMystery ? '#888' : (isWedding ? '#f5c400' : '#ff2d78')

          return (
            <g key={ev.id}>
              {/* Proximity ring — pulses when player is near */}
              {isNearby && (
                <motion.circle
                  cx={loc.x} cy={loc.y} r={20}
                  fill="none"
                  stroke="#00f5ff"
                  strokeWidth="1.5"
                  animate={{ r: [20, 38, 20], opacity: [0.8, 0, 0.8] }}
                  transition={{ repeat: Infinity, duration: 1.2 }}
                />
              )}
              {(isActive || isVisited) && (
                <circle
                  cx={loc.x} cy={loc.y} r={isVisited ? 14 : 22}
                  fill="none"
                  stroke={ringColor}
                  strokeWidth="0.8"
                  strokeOpacity={isVisited ? 0.3 : 0.5}
                />
              )}
              <circle
                cx={loc.x} cy={loc.y} r={isWedding ? 9 : 7}
                fill={isVisited ? `${ringColor}33` : (isMystery ? '#222' : '#0d0d1a')}
                stroke={ringColor}
                strokeWidth={isWedding ? 2 : 1.5}
                style={{ filter: isNearby ? `drop-shadow(0 0 8px #00f5ff)` : 'none' }}
              />
              <text x={loc.x} y={loc.y + 5} textAnchor="middle"
                fontSize={isWedding ? "8" : "7"}
                style={{ pointerEvents: 'none', userSelect: 'none' }}>
                {ev.icon}
              </text>
              {isVisited && (
                <text x={loc.x + 8} y={loc.y - 6} fontSize="6"
                  fill="#39ff14" fontFamily="var(--font-mono)">✓</text>
              )}
            </g>
          )
        })}

        {/* Household pins */}
        {Object.values(HOUSEHOLDS).map(h => {
          const members = (h.members || []).map(id => CHARACTERS[id]).filter(Boolean)
          const isAustin = h.offMap

          return (
            <g key={h.id}>
              {!isAustin && (
                <>
                  <circle cx={h.x} cy={h.y} r={14}
                    fill="#0d0d1a" stroke={h.color} strokeWidth="2"
                    style={{ filter: `drop-shadow(0 0 8px ${h.color}80)` }} />
                  <text x={h.x} y={h.y + 4} textAnchor="middle"
                    fontSize="8" fill={h.color}
                    fontFamily="var(--font-title)" fontWeight="700"
                    style={{ pointerEvents: 'none' }}>
                    {members.slice(0, 2).map(m => m.name[0]).join('')}
                  </text>
                  <text x={h.x} y={h.y + 28} textAnchor="middle"
                    fontSize="9" fill={h.color}
                    fontFamily="var(--font-title)" fontWeight="600"
                    letterSpacing="1"
                    style={{ filter: `drop-shadow(0 0 4px ${h.color})` }}>
                    {h.label.toUpperCase()}
                  </text>
                  <text x={h.x} y={h.y + 39} textAnchor="middle"
                    fontSize="7.5" fill={`${h.color}90`}
                    fontFamily="var(--font-body)">
                    {h.sublabel}
                  </text>
                </>
              )}
            </g>
          )
        })}

        {/* PLAYER — drawn last so always on top */}
        {playerPos && (
          <Player pos={playerPos} facing={playerFacing} moving={playerMoving} />
        )}

        {/* Proximity hint above player */}
        {nearbyEvent && playerPos && (
          <g transform={`translate(${playerPos.x}, ${playerPos.y - 28})`}>
            <motion.g
              animate={{ y: [-2, 1, -2] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <rect x="-32" y="-9" width="64" height="14" rx="3"
                fill="#0a0a16" stroke="#00f5ff" strokeWidth="0.6" />
              <text x="0" y="1" textAnchor="middle"
                fontFamily="var(--font-mono)" fontSize="7"
                fill="#00f5ff" letterSpacing="1.5">
                [E] ENTER
              </text>
            </motion.g>
          </g>
        )}
      </svg>

      {/* Scanlines */}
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

      {/* Movement legend */}
      <div style={{
        position: 'absolute', bottom: 100, right: 16,
        fontFamily: 'var(--font-mono)', fontSize: 9,
        color: '#6666aa', letterSpacing: 2, lineHeight: 1.6,
        textAlign: 'right',
      }}>
        <div>WASD / ARROWS — WALK</div>
        <div>[E] — ENTER MISSION</div>
        <div>{visibleEvents.length} MISSIONS · 7 HOUSEHOLDS · 5 YEARS</div>
      </div>
    </div>
  )
}
