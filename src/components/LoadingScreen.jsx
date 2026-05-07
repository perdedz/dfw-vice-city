import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const TIPS = [
  'Tip: Biryani promises made by Olf are the only ones guaranteed to be kept.',
  'Tip: Always confirm the mutton is cooking before leaving Irving.',
  'Tip: Check your bed for scorpions before sleeping in Fredericksburg.',
  'Tip: Royal screenshots everything. Everything.',
  'Tip: If Bunty says he\'ll bring it next time, he means the time after that.',
  'Tip: Craig\'s deployment schedule is classified. Plan accordingly.',
  'Tip: The wardrobe PDF is 5 pages. Read all 5 pages.',
  'Tip: Nishali coined "Mutton-Gate 2021." She earned that.',
  'Tip: "Not our problem." — Denzil, multiple occasions.',
  'Tip: Anna says "Don\'t worry about it." Worry about it.',
  'Tip: The DFW map spans Fort Worth to Mesquite. Austin is a 3-hour commitment.',
]

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [tip] = useState(() => TIPS[Math.floor(Math.random() * TIPS.length)])
  const [phase, setPhase] = useState('loading') // 'loading' | 'title' | 'done'

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval)
          setPhase('title')
          return 100
        }
        return p + Math.random() * 4 + 1
      })
    }, 60)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (phase === 'title') {
      const t = setTimeout(() => setPhase('done'), 2800)
      return () => clearTimeout(t)
    }
  }, [phase])

  useEffect(() => {
    if (phase === 'done') onComplete()
  }, [phase, onComplete])

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="loading"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            position: 'fixed', inset: 0, background: '#080810',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            zIndex: 9999, fontFamily: 'var(--font-body)',
          }}
        >
          {phase === 'loading' && (
            <>
              {/* City silhouette placeholder */}
              <div style={{
                width: '100%', maxWidth: 600, height: 180,
                background: 'linear-gradient(to top, #0d0d1a 60%, transparent)',
                marginBottom: 40, position: 'relative', overflow: 'hidden',
              }}>
                <svg width="100%" height="180" viewBox="0 0 600 180" preserveAspectRatio="none">
                  {/* DFW skyline silhouette */}
                  <g fill="#1a1a3a">
                    <rect x="40" y="80" width="18" height="100" />
                    <rect x="65" y="60" width="22" height="120" />
                    <rect x="93" y="40" width="30" height="140" />
                    <rect x="130" y="55" width="16" height="125" />
                    <rect x="155" y="30" width="35" height="150" />
                    <rect x="198" y="50" width="20" height="130" />
                    <rect x="225" y="20" width="28" height="160" />
                    <rect x="260" y="45" width="22" height="135" />
                    <rect x="290" y="35" width="40" height="145" />
                    <rect x="340" y="55" width="18" height="125" />
                    <rect x="366" y="38" width="25" height="142" />
                    <rect x="400" y="60" width="30" height="120" />
                    <rect x="438" y="42" width="20" height="138" />
                    <rect x="466" y="25" width="32" height="155" />
                    <rect x="506" y="50" width="18" height="130" />
                    <rect x="532" y="65" width="24" height="115" />
                    <rect x="564" y="45" width="20" height="135" />
                  </g>
                </svg>
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0, height: 3,
                  background: 'linear-gradient(90deg, transparent, #ff2d78, #00f5ff, transparent)',
                }} />
              </div>

              <div style={{ textAlign: 'center', marginBottom: 48 }}>
                <div style={{
                  fontFamily: 'var(--font-title)', fontSize: 11,
                  color: '#6666aa', letterSpacing: 8, marginBottom: 12,
                }}>
                  ROCKSTAR NORTH PRESENTS
                </div>
                <div style={{
                  fontFamily: 'var(--font-title)', fontWeight: 700,
                  fontSize: 52, letterSpacing: 6,
                  background: 'linear-gradient(135deg, #ff2d78, #ff6ec7, #00f5ff)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  textTransform: 'uppercase',
                }}>
                  DFW Vice City
                </div>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 12,
                  color: '#6666aa', marginTop: 8, letterSpacing: 4,
                }}>
                  DECEMBER 2020 — APRIL 2026
                </div>
              </div>

              <div style={{ width: '100%', maxWidth: 480, padding: '0 32px' }}>
                <div style={{
                  height: 3, background: '#1a1a3a', borderRadius: 2,
                  overflow: 'hidden', marginBottom: 16,
                }}>
                  <motion.div
                    style={{
                      height: '100%',
                      background: 'linear-gradient(90deg, #ff2d78, #00f5ff)',
                      borderRadius: 2,
                    }}
                    animate={{ width: `${Math.min(progress, 100)}%` }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 11,
                  color: '#6666aa', lineHeight: 1.6,
                }}>
                  {tip}
                </div>
              </div>
            </>
          )}

          {phase === 'title' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ textAlign: 'center' }}
            >
              <motion.div
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ repeat: Infinity, duration: 1.4 }}
                style={{
                  fontFamily: 'var(--font-title)', fontWeight: 700,
                  fontSize: 68, letterSpacing: 8,
                  background: 'linear-gradient(135deg, #ff2d78, #ff6ec7, #00f5ff)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  textTransform: 'uppercase',
                }}
              >
                DFW Vice City
              </motion.div>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 13,
                color: '#ff2d78', marginTop: 16, letterSpacing: 6,
              }}>
                A STORY ABOUT A CREW
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 11,
                color: '#444466', marginTop: 32, letterSpacing: 3,
              }}>
                Press any key to continue
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
