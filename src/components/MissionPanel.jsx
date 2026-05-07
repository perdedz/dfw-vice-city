import { motion, AnimatePresence } from 'framer-motion'
import { CHARACTERS } from '../data/characters'
import { ACT_LABELS } from '../data/events'

const ACT_COLORS = { 1: '#00f5ff', 2: '#f5c400', 3: '#ff2d78', 4: '#9b30ff' }

const TYPE_LABEL = {
  wedding: 'WEDDING', milestone: 'MILESTONE', trip: 'ROAD TRIP',
  drama: 'INCIDENT', hangout: 'HANGOUT', celebration: 'CELEBRATION',
  moment: 'MOMENT', crisis: 'CRISIS', mystery: 'CLASSIFIED',
}

export default function MissionPanel({ event, onClose }) {
  if (!event) return null

  const act = ACT_LABELS[event.act]
  const color = ACT_COLORS[event.act]
  const central = CHARACTERS[event.centralChar]
  const allChars = (event.allChars || []).map(id => CHARACTERS[id]).filter(Boolean)

  return (
    <AnimatePresence>
      <motion.div
        key={event.id}
        initial={{ x: '100%', opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 28, stiffness: 260 }}
        style={{
          position: 'absolute', top: 0, right: 0, bottom: 90,
          width: 380, background: '#0a0a16',
          borderLeft: `1px solid ${color}40`,
          display: 'flex', flexDirection: 'column',
          fontFamily: 'var(--font-body)', overflow: 'hidden',
          zIndex: 100,
        }}
      >
        {/* Header bar */}
        <div style={{
          padding: '14px 20px 12px',
          borderBottom: `1px solid ${color}30`,
          background: `linear-gradient(135deg, ${color}15, transparent)`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: 9,
                color: color, letterSpacing: 3,
                padding: '2px 8px', border: `1px solid ${color}50`,
                borderRadius: 2,
              }}>
                {TYPE_LABEL[event.type] || 'MISSION'}
              </span>
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: 9,
                color: '#6666aa', letterSpacing: 2,
              }}>
                {event.subtitle}
              </span>
            </div>
            <button
              onClick={onClose}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: '#6666aa', fontSize: 16, lineHeight: 1,
                padding: '2px 6px',
              }}
            >
              ✕
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 22 }}>{event.icon}</span>
            <div>
              <div style={{
                fontFamily: 'var(--font-title)', fontWeight: 700,
                fontSize: 18, color: '#e8e8f0', letterSpacing: 2,
                lineHeight: 1.2, textTransform: 'uppercase',
              }}>
                {event.title}
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 9,
                color: `${color}90`, letterSpacing: 2, marginTop: 3,
              }}>
                {new Date(event.date).toLocaleDateString('en-US', {
                  month: 'long', day: 'numeric', year: 'numeric'
                }).toUpperCase()} · {act?.title}: {act?.subtitle?.toUpperCase()}
              </div>
            </div>
          </div>
        </div>

        {/* Scrollable content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>

          {/* Mission brief */}
          <div style={{ marginBottom: 18 }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 9,
              color: color, letterSpacing: 3, marginBottom: 8,
            }}>
              MISSION BRIEF
            </div>
            <p style={{
              fontSize: 14, lineHeight: 1.65, color: '#c0c0d8',
              fontFamily: 'var(--font-body)',
            }}>
              {event.brief}
            </p>
          </div>

          {/* Objective */}
          {event.objective && (
            <div style={{ marginBottom: 18 }}>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 9,
                color: '#f5c400', letterSpacing: 3, marginBottom: 8,
              }}>
                OBJECTIVE
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.6, color: '#a0a0c0' }}>
                {event.objective}
              </p>
            </div>
          )}

          {/* Real quote */}
          {event.realQuote && (
            <div style={{ marginBottom: 18 }}>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 9,
                color: '#9b30ff', letterSpacing: 3, marginBottom: 8,
              }}>
                FROM THE CHAT
              </div>
              <div style={{
                padding: '10px 14px',
                background: '#ffffff06',
                border: `1px solid #9b30ff30`,
                borderLeft: `3px solid #9b30ff`,
                borderRadius: 4,
              }}>
                <div style={{ fontSize: 13, color: '#d0d0e8', lineHeight: 1.5, fontStyle: 'italic' }}>
                  "{event.realQuote}"
                </div>
                {event.quotedBy && event.quotedBy !== 'system' && CHARACTERS[event.quotedBy] && (
                  <div style={{
                    marginTop: 6, fontSize: 10, color: '#9b30ff',
                    fontFamily: 'var(--font-mono)', letterSpacing: 2,
                  }}>
                    — {CHARACTERS[event.quotedBy].name.toUpperCase()}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Fail condition */}
          {event.failCondition && (
            <div style={{ marginBottom: 18 }}>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 9,
                color: '#ff2d78', letterSpacing: 3, marginBottom: 8,
              }}>
                FAIL CONDITION
              </div>
              <p style={{ fontSize: 12, color: '#ff2d7890', lineHeight: 1.5 }}>
                {event.failCondition}
              </p>
            </div>
          )}

          {/* Reward */}
          {event.reward && (
            <div style={{ marginBottom: 18 }}>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 9,
                color: '#39ff14', letterSpacing: 3, marginBottom: 8,
              }}>
                REWARD
              </div>
              <p style={{ fontSize: 12, color: '#39ff1490', lineHeight: 1.5 }}>
                {event.reward}
              </p>
            </div>
          )}

          {/* Character roster */}
          <div>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 9,
              color: '#6666aa', letterSpacing: 3, marginBottom: 10,
            }}>
              CREW INVOLVED
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {allChars.map(ch => (
                <div
                  key={ch.id}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 5,
                    padding: '4px 10px',
                    background: `${ch.color}12`,
                    border: `1px solid ${ch.color}35`,
                    borderRadius: 3,
                  }}
                >
                  <div style={{
                    width: 6, height: 6, borderRadius: '50%',
                    background: ch.color,
                    boxShadow: `0 0 6px ${ch.color}`,
                  }} />
                  <span style={{
                    fontFamily: 'var(--font-mono)', fontSize: 9,
                    color: ch.color, letterSpacing: 1,
                  }}>
                    {ch.nickname || ch.name.split(' ')[0]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        {event.isFinal && (
          <div style={{
            padding: '12px 20px',
            borderTop: `1px solid ${color}30`,
            background: `${color}10`,
            textAlign: 'center',
          }}>
            <div style={{
              fontFamily: 'var(--font-title)', fontSize: 11,
              color: color, letterSpacing: 4,
            }}>
              ALL 7 HOUSEHOLDS LIT · THE CREW IS COMPLETE
            </div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  )
}
