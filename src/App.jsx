import { useState, useCallback, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import './index.css'

import LoadingScreen from './components/LoadingScreen'
import DFWMap from './components/DFWMap'
import Timeline from './components/Timeline'
import MissionPanel from './components/MissionPanel'
import RadioPlayer from './components/RadioPlayer'

import { EVENTS, ACT_LABELS } from './data/events'

const ACT_COLORS = { 1: '#00f5ff', 2: '#f5c400', 3: '#ff2d78', 4: '#9b30ff' }

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [activeEvent, setActiveEvent] = useState(null)
  const [showMission, setShowMission] = useState(false)
  const [missionPassed, setMissionPassed] = useState(null)
  const [visitedIds, setVisitedIds] = useState(new Set())

  // Keyboard: close panel on Escape
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') { setShowMission(false); setActiveEvent(null) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleEventClick = useCallback((ev) => {
    setActiveEvent(ev)
    setShowMission(true)
    if (!visitedIds.has(ev.id)) {
      setVisitedIds(prev => new Set([...prev, ev.id]))
      if (ev.isFinal) {
        setTimeout(() => setMissionPassed(ev), 600)
      }
    }
  }, [visitedIds])

  const handleClose = useCallback(() => {
    setShowMission(false)
    setActiveEvent(null)
  }, [])

  // Stats
  const visited = visitedIds.size
  const total = EVENTS.filter(e => !e.isHidden).length
  const pct = Math.round((visited / total) * 100)

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', background: '#080810' }}>

      {/* Loading screen */}
      <AnimatePresence>
        {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      {loaded && (
        <>
          {/* Top HUD bar */}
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

            {/* Progress */}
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

          {/* Instruction hint */}
          <AnimatePresence>
            {visited === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 1 }}
                style={{
                  position: 'absolute', bottom: 110, left: '50%',
                  transform: 'translateX(-50%)',
                  fontFamily: 'var(--font-mono)', fontSize: 10,
                  color: '#ff2d78', letterSpacing: 3,
                  padding: '6px 16px',
                  background: 'rgba(255,45,120,0.08)',
                  border: '1px solid rgba(255,45,120,0.25)',
                  borderRadius: 4, zIndex: 50, whiteSpace: 'nowrap',
                }}
              >
                CLICK ANY MISSION MARKER TO BEGIN
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main map */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 90,
            overflow: 'hidden',
          }}>
            <DFWMap
              events={EVENTS}
              activeEvent={activeEvent}
              onEventClick={handleEventClick}
              activeAct={activeEvent?.act}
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
            <Timeline
              activeEvent={activeEvent}
              onEventClick={handleEventClick}
            />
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
                  7 HOUSEHOLDS · 32 MISSIONS · 5 YEARS · 1 CREW
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  )
}
