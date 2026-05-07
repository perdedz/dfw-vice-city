import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CHARACTERS } from '../data/characters'

// In the chat scene we want REAL first names (how they call each other),
// not the in-game personas (Primus, Pops, etc.)
const CHAT_NAME_OVERRIDE = {
  royal: 'royal', rachna: 'rachna', bunty: 'bunty', tejal: 'tejal',
  jesmith: 'jesmith', denzil: 'denzil', olfeeo: 'olfeeo', craig: 'craig',
  shivani: 'shivani', anna: 'anna', oriestee: 'oriestee', kate: 'kate',
  stewyn: 'stewyn', lora: 'lora', nishali: 'nishali',
}
const displayName = (who) => CHAT_NAME_OVERRIDE[who] || who

// Color lookup from characters.js. Fallback to a neutral if missing.
const C = id => (CHARACTERS[id]?.color || '#888')

// === Phase 1: chat-cold-cold-open (Tejal already mid-roast) ===
const PHASE_1_CHAT = [
  { who: 'tejal', text: 'naalayak' },
  { who: 'tejal', text: 'saap khota' },
  { who: 'tejal', text: 'tu mutton thodi aanshil' },
  { who: 'tejal', text: '😂😂😂😂😂' },
  { who: 'bunty', text: 'guys mutton gheon ale maim' },
  { who: 'bunty', text: 'this time pakka' },
  { who: 'royal', text: 'just called' },
  { who: 'royal', text: 'they have mutton in stock' },
  { who: 'royal', text: '(goat)' },
  { who: 'rachna', text: 'bro.. don\'t cook..' },
  { who: 'rachna', text: 'order karu folks 😎' },
  { who: 'olfeeo', text: 'mala mutton paye' },
  { who: 'craig',  text: 'i has deployment 🌞' },
]

// === Phase 3: welcome chain (post-title-slam) ===
const PHASE_3_WELCOME = [
  { who: 'rachna',  text: 'who is this guy?' },
  { who: 'denzil',  text: 'new guy' },
  { who: 'royal',   text: 'welcome to the dfw group ✌🏻' },
  { who: 'rachna',  text: 'welcome to dfw k&k ❤️❤️' },
  { who: 'jesmith', text: 'welcome 🙌' },
  { who: 'tejal',   text: 'welcome!!' },
  { who: 'bunty',   text: 'welcome!!!' },
  { who: 'olfeeo',  text: 'welcome home!!' },
]

// === Phase 4: Tejal's setup line + Royal's "lets roll" ===
const PHASE_4_HANDOFF = [
  { who: 'tejal', text: 'ok new guy' },
  { who: 'tejal', text: 'sit down' },
  { who: 'tejal', text: 'you missed it' },
  { who: 'tejal', text: 'bunty was supposed to bring mutton' },
  { who: 'royal', text: 'lets roll' },
]

const MSG_DELAY = 700  // ms between messages
const TITLE_DURATION = 2200
const SILENT_BEAT = 1500

function ChatBubble({ msg, index }) {
  if (!msg) return null
  const ch = CHARACTERS[msg.who]
  const color = C(msg.who)
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
        marginBottom: 6, maxWidth: '75%',
      }}
    >
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: 9,
        color: color, letterSpacing: 2, marginBottom: 2, paddingLeft: 12,
        textTransform: 'uppercase', fontWeight: 700,
      }}>
        {displayName(msg.who)}
      </div>
      <div style={{
        padding: '7px 14px',
        background: `${color}18`,
        border: `1px solid ${color}55`,
        borderRadius: 14,
        borderTopLeftRadius: 2,
        fontFamily: 'var(--font-body)', fontSize: 14,
        color: '#e8e8f0', lineHeight: 1.4,
        boxShadow: `0 0 20px ${color}15`,
      }}>
        {msg.text}
      </div>
    </motion.div>
  )
}

export default function ColdOpen({ onComplete }) {
  // phase: 'chat' | 'silent-beat' | 'title-slam' | 'welcome' | 'handoff' | 'done'
  const [phase, setPhase] = useState('chat')
  const [chatVisible, setChatVisible] = useState([])
  const [welcomeVisible, setWelcomeVisible] = useState([])
  const [handoffVisible, setHandoffVisible] = useState([])
  const [skipped, setSkipped] = useState(false)
  const audioRef = useRef(null)

  // Allow skip via spacebar / click
  useEffect(() => {
    function onKey(e) {
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') {
        setSkipped(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (skipped) {
      onComplete()
    }
  }, [skipped, onComplete])

  // Phase 1: stream chat messages (Strict-Mode-safe: setInterval + prev.length)
  useEffect(() => {
    if (phase !== 'chat') return
    const interval = setInterval(() => {
      setChatVisible(prev => {
        if (prev.length >= PHASE_1_CHAT.length) {
          clearInterval(interval)
          setTimeout(() => setPhase('silent-beat'), 800)
          return prev
        }
        // Synth ping (best-effort; silent before user gesture)
        try {
          const ctx = new (window.AudioContext || window.webkitAudioContext)()
          const osc = ctx.createOscillator()
          const gain = ctx.createGain()
          osc.frequency.value = 880 + (prev.length % 3) * 120
          gain.gain.setValueAtTime(0.04, ctx.currentTime)
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15)
          osc.connect(gain); gain.connect(ctx.destination)
          osc.start(); osc.stop(ctx.currentTime + 0.15)
        } catch (e) {}
        return [...prev, PHASE_1_CHAT[prev.length]]
      })
    }, MSG_DELAY)
    return () => clearInterval(interval)
  }, [phase])

  // Phase 2: silent beat -> title slam
  useEffect(() => {
    if (phase !== 'silent-beat') return
    const t = setTimeout(() => setPhase('title-slam'), SILENT_BEAT)
    return () => clearTimeout(t)
  }, [phase])

  // Phase 2.5: title slam -> welcome
  useEffect(() => {
    if (phase !== 'title-slam') return
    // Bass hit on title slam
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sawtooth'
      osc.frequency.setValueAtTime(80, ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.5)
      gain.gain.setValueAtTime(0.15, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8)
      osc.connect(gain); gain.connect(ctx.destination)
      osc.start(); osc.stop(ctx.currentTime + 0.8)
    } catch (e) {}
    const t = setTimeout(() => setPhase('welcome'), TITLE_DURATION)
    return () => clearTimeout(t)
  }, [phase])

  // Phase 3: welcome chain
  useEffect(() => {
    if (phase !== 'welcome') return
    const interval = setInterval(() => {
      setWelcomeVisible(prev => {
        if (prev.length >= PHASE_3_WELCOME.length) {
          clearInterval(interval)
          setTimeout(() => setPhase('handoff'), 600)
          return prev
        }
        return [...prev, PHASE_3_WELCOME[prev.length]]
      })
    }, 380)
    return () => clearInterval(interval)
  }, [phase])

  // Phase 4: handoff
  useEffect(() => {
    if (phase !== 'handoff') return
    const interval = setInterval(() => {
      setHandoffVisible(prev => {
        if (prev.length >= PHASE_4_HANDOFF.length) {
          clearInterval(interval)
          setTimeout(() => onComplete(), 1100)
          return prev
        }
        return [...prev, PHASE_4_HANDOFF[prev.length]]
      })
    }, 750)
    return () => clearInterval(interval)
  }, [phase, onComplete])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed', inset: 0, zIndex: 2000,
        background: '#050508',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden', fontFamily: 'var(--font-body)',
      }}
    >
      {/* Phase 1 + 3 + 4: chat bubbles container */}
      <AnimatePresence mode="wait">
        {(phase === 'chat' || phase === 'silent-beat') && (
          <motion.div
            key="chat-phase"
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            style={{
              width: 460, maxHeight: '80vh',
              padding: '20px 16px',
              background: 'linear-gradient(180deg, #0a0a16 0%, #050508 100%)',
              borderRadius: 8,
              border: '1px solid rgba(255,45,120,0.12)',
              display: 'flex', flexDirection: 'column',
              overflowY: 'auto',
            }}
          >
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 9,
              color: '#6666aa', letterSpacing: 3,
              marginBottom: 14, textAlign: 'center',
            }}>
              DFW KOPAT KUMARI · GROUP CHAT
            </div>
            {chatVisible.map((msg, i) => (
              <ChatBubble key={i} msg={msg} index={i} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Phase 2: title slam over Mercer House silhouette */}
      <AnimatePresence>
        {phase === 'title-slam' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: '#050508',
            }}
          >
            {/* Mercer House silhouette — the moment of arrival */}
            <svg viewBox="0 0 800 500" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.35 }}>
              <defs>
                <radialGradient id="houseGlow">
                  <stop offset="0%" stopColor="#ff2d78" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#ff2d78" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="800" height="500" fill="url(#houseGlow)" />
              {/* Couch silhouette */}
              <rect x="200" y="320" width="400" height="60" fill="#1a1a2e" />
              <rect x="200" y="280" width="400" height="50" fill="#222238" />
              {/* TV in corner */}
              <rect x="640" y="240" width="100" height="60" fill="#0a0a16" stroke="#ff2d78" strokeWidth="1" />
              {/* Crew silhouettes (simplified) */}
              {[260, 330, 400, 470, 540].map((x, i) => (
                <circle key={i} cx={x} cy={295} r={15} fill="#0a0a16" stroke="#ff2d7840" strokeWidth="1" />
              ))}
              {/* Floor line */}
              <line x1="0" y1="380" x2="800" y2="380" stroke="#ff2d7820" strokeWidth="1" />
            </svg>

            <motion.div
              initial={{ scale: 0.6, opacity: 0, letterSpacing: 20 }}
              animate={{ scale: 1, opacity: 1, letterSpacing: 8 }}
              transition={{ type: 'spring', damping: 12, stiffness: 100 }}
              style={{
                fontFamily: 'var(--font-title)', fontWeight: 700,
                fontSize: 88,
                background: 'linear-gradient(135deg, #ff2d78, #ff6ec7, #00f5ff)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                textTransform: 'uppercase',
                textShadow: '0 0 40px rgba(255,45,120,0.5)',
                position: 'relative', zIndex: 10,
              }}
            >
              DFW VICE CITY
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              style={{
                position: 'absolute', bottom: '32%',
                fontFamily: 'var(--font-mono)', fontSize: 12,
                color: '#00f5ff', letterSpacing: 6,
              }}
            >
              A STORY ABOUT A CREW
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Phase 3: welcome chain — bubbles overlay on dim Mercer House background */}
      <AnimatePresence>
        {(phase === 'welcome' || phase === 'handoff') && (
          <motion.div
            key="welcome-phase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0,
              background: 'linear-gradient(180deg, #0a0a16 0%, #050508 100%)',
              display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
              padding: '40px 16px',
            }}
          >
            {/* Faint Mercer House silhouette in background */}
            <svg viewBox="0 0 800 500" style={{
              position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.18,
            }}>
              <rect x="200" y="320" width="400" height="60" fill="#1a1a2e" />
              <rect x="200" y="280" width="400" height="50" fill="#222238" />
              <rect x="640" y="240" width="100" height="60" fill="#0a0a16" stroke="#ff2d78" strokeWidth="1" />
              {[260, 330, 400, 470, 540].map((x, i) => (
                <circle key={i} cx={x} cy={295} r={15} fill="#0a0a16" stroke="#ff2d7840" strokeWidth="1" />
              ))}
            </svg>

            {/* HUD */}
            {phase === 'handoff' && (
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                style={{
                  position: 'absolute', top: 30, left: 30,
                  padding: '8px 16px',
                  background: 'rgba(0,245,255,0.08)',
                  border: '1px solid rgba(0,245,255,0.4)',
                  borderRadius: 4,
                  fontFamily: 'var(--font-mono)', fontSize: 11,
                  color: '#00f5ff', letterSpacing: 3,
                }}
              >
                ACT I — THE CLUSTER · DEC 19, 2020
              </motion.div>
            )}

            <div style={{
              width: 520, maxHeight: '70vh',
              display: 'flex', flexDirection: 'column',
              gap: 4,
              overflowY: 'auto',
              position: 'relative', zIndex: 5,
            }}>
              {welcomeVisible.map((msg, i) => (
                <ChatBubble key={`w${i}`} msg={msg} index={i} />
              ))}
              {handoffVisible.map((msg, i) => (
                <ChatBubble key={`h${i}`} msg={msg} index={i} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 4 }}
        style={{
          position: 'fixed', bottom: 16, right: 20,
          fontFamily: 'var(--font-mono)', fontSize: 9,
          color: '#6666aa', letterSpacing: 2,
        }}
      >
        SPACE / ESC TO SKIP
      </motion.div>
    </motion.div>
  )
}
