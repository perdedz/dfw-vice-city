import { useState, useCallback, useEffect, useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import './index.css'

import ColdOpen from './components/ColdOpen'
import DFWMap from './components/DFWMap'
import Timeline from './components/Timeline'
import MissionPanel from './components/MissionPanel'
import RadioPlayer from './components/RadioPlayer'

import { EVENTS, ACT_LABELS } from './data/events'
import { HOUSEHOLDS, VENUES } from './data/locations'
import usePlayer from './hooks/usePlayer'

const ACT_COLORS = { 1: '#00f5ff', 2: '#f5c400', 3: '#ff2d78', 4: '#9b30ff' }

// Resolve event location to {_x, _y} once at module load
function resolveEvents(events) {
  return events.map(ev => {
    const loc = HOUSEHOLDS[ev.location] || VENUES[ev.location]
    if (!loc) return { ...ev, _x: null, _y: null }
    return { ...ev, _x: loc.x, _y: loc.y }
  })
}

const RESOLVED_EVENTS = resolveEvents(EVENTS)

export default function App() {
  // 'cold-open' | 'playing'
  const [stage, setStage] = useState('cold-open')
  const [activeEvent, setActiveEvent] = useState(null)
  const [showMission, setShowMission] = useState(false)
  const [missionPassed, setMissionPassed] = useState(null)
  const [visitedIds, setVisitedIds] = useState(new Set())

  const playing = stage === 'playing'

  const { pos, facing, moving, nearbyEvent } = usePlayer({
    events: RESOLVED_EVENTS,
    enabled: playing && !showMission,
  })

  // E to enter mission, Escape to close
  useEffect(() => {
    function onKey(e) {
      const k = e.key.toLowerCase()
      if (k === 'escape') {
        setShowMission(false)
        setActiveEvent(null)
      }
      if (k === 'e' && nearbyEvent && !showMission && playing) {
        setActiveEvent(nearbyEvent)
        setShowMission(true)
        if (!visitedIds.has(nearbyEvent.id)) {
          setVisitedIds(prev => new Set([...prev, nearbyEvent.id]))
          if (nearbyEvent.isFinal) {
            setTimeout(() => setMissionPassed(nearbyEvent), 600)
          }
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [nearbyEvent, showMission, playing, visitedIds])

  const handleClose = useCallback(() => {
    setShowMission(false)
    setActiveEvent(null)
  }, [])

  // Stats
  const visited = visitedIds.size
  const total = RESOLVED_EVENTS.filter(e => !e.isHidden).length
  const pct = Math.round((visited / total) * 100)

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', background: '#080810' }}>

      <AnimatePresence>
        {stage === 'cold-open' && (
          <ColdOpen onComplete={() => setStage('playing')} />
        )}
      </AnimatePresence>

      {playing && (
        <>
          {/* Top HUD */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 44,
            background: 'linear-gradient(to bottom, rgba(8,8,16,0.95), transparent)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '0 20px', zIndex: 200, pointerEvents: 'none',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{
                fontFamily: 'var(--font-title)', fontWeight: 700, fontSize: 18,
                letterSpacing: 4, textTransform: 'uppercase',
                background: 'linear-gradient(135deg, #ff2d78, #00f5ff)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>
                DFW Vice City
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 9,
                color: '#6666aa', letterSpacing: 2,
              }}>
                A STORY ABOUT A CREW
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: '#6666aa', letterSpacing: 2 }}>
                {visited}/{total} MISSIONS
              </div>
              <div style={{
                width: 80, height: 3, background: '#1a1a3a',
                borderRadius: 2, overflow: 'hidden',
              }}>
                <motion.div
                  style={{ height: '100%', background: 'linear-gradient(90deg, #ff2d78, #00f5ff)', borderRadius: 2 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: '#ff2d78', letterSpacing: 2 }}>
                {pct}%
              </div>
            </div>
          </div>

          {/* Act legend */}
          <div style={{
            position: 'absolute', top: 48, left: 16, zIndex: 50,
            display: 'flex', flexDirection: 'column', gap: 5,
          }}>
            {Object.entries(ACT_LABELS).map(([act, info]) => (
              <div key={act} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: ACT_COLORS[act],
                  boxShadow: `0 0 6px ${ACT_COLORS[act]}`,
                }} />
                <span style={{
                  fontFamily: 'var(--font-mono)', fontSize: 8,
                  color: `${ACT_COLORS[act]}90`, letterSpacing: 1,
                }}>
                  {info.title}: {info.subtitle} ({info.years})
                </span>
              </div>
            ))}
          </div>

          {/* Map area */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 90,
            overflow: 'hidden',
          }}>
            <DFWMap
              events={RESOLVED_EVENTS}
              activeEvent={activeEvent}
              visitedIds={visitedIds}
              playerPos={pos}
              playerFacing={facing}
              playerMoving={moving}
              nearbyEvent={nearbyEvent}
            />
          </div>

          {/* Mission panel */}
          <AnimatePresence>
            {showMission && activeEvent && (
              <MissionPanel
                event={activeEvent}
                onClose={handleClose}
              />
            )}
          </AnimatePresence>

          {/* Radio */}
          <RadioPlayer />

          {/* Timeline */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 90, zIndex: 100 }}>
            <Timeline activeEvent={activeEvent} onEventClick={() => {}} />
          </div>

          {/* MISSION PASSED overlay */}
          <AnimatePresence>
            {missionPassed && (
              <motion.div
                key="passed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onAnimationComplete={() => setTimeout(() => setMissionPassed(null), 3000)}
                style={{
                  position: 'fixed', inset: 0, zIndex: 1000,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(8,8,16,0.85)',
                  flexDirection: 'column', gap: 16,
                }}
              >
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', damping: 15 }}
                  style={{
                    fontFamily: 'var(--font-title)', fontWeight: 700,
                    fontSize: 64, letterSpacing: 8,
                    background: 'linear-gradient(135deg, #f5c400, #ff2d78)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                    textTransform: 'uppercase',
                  }}
                >
                  MISSION PASSED
                </motion.div>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 13,
                  color: '#9b30ff', letterSpacing: 4,
                }}>
                  THE CREW IS COMPLETE
                </div>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 10,
                  color: '#6666aa', letterSpacing: 3,
                  marginTop: 8,
                }}>
                  7 HOUSEHOLDS · 33 MISSIONS · 5 YEARS · 1 CREW
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  )
}
