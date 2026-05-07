import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const SHOWS = [
  {
    id: 'morning_mutton',
    name: 'The Morning Mutton Report',
    host: 'Big Bunty',
    tagline: 'Your daily dose of promises.',
    color: '#f5c400',
    scripts: [
      "Good morning DFW, it's Big Bunty here on 91.9. I promised mutton last night. I am going to deliver. This time is different. I have the spices. I have the time. I have... actually hold on, something came up.",
      "Breaking news from the DFW metro: Bunty has confirmed mutton for Saturday. The group has seen this before. Tejal is already composing her response. Royal has the screenshot ready.",
      "Today's food report: Biryani confirmed at Olf's. Zero percent evaporation rate on that promise. Mutton from Bunty: still pending since 2021. We believe.",
    ],
  },
  {
    id: 'soups_corner',
    name: "Soup's Corner",
    host: 'Craig (Soup)',
    tagline: 'Three sentences. Then music.',
    color: '#ff6ec7',
    scripts: [
      "I has deployment. Will miss Saturday. Cake is in the fridge.",
      "NYE was good. Ring was ready. She said yes.",
      "Christmas cake done. Pickup at my place. Merry Christmas.",
    ],
  },
  {
    id: 'roast_freq',
    name: 'The Roast Frequency',
    host: 'Tejal',
    tagline: 'Evidence-based. Affectionate. Lethal.',
    color: '#9b30ff',
    scripts: [
      "Caller says Bunty sold his Genesis for a wedding. The evidence: car gone, flight to India, same day as Aswini, both wearing Nike. Tejal's verdict: case closed. Lagna sathi gaadi vikli.",
      "Today's roast: Bunty promised mutton at 7 PM. It is now 11 PM. He has texted 'almost there' four times. Ramoji Film City is at capacity. As always.",
      "Live from the DFW crew: Denzil said 'not our problem' three times today. To three completely unrelated problems. All of them were, in fact, not his problem. Respect.",
    ],
  },
  {
    id: 'enchant_dark',
    name: 'Enchant After Dark',
    host: 'The Narrator',
    tagline: 'DFW at midnight.',
    color: '#00f5ff',
    scripts: [
      "It is 12:54 AM in Fredericksburg. Denzil is outside. The sky has more stars than the DFW light grid. The group is asleep. He posts the photo. The group will wake up to it.",
      "Somewhere in Roanoke, Kate is asleep. Gianna arrived in May. The house that Jesmith booked — campsite, VRBO, church, everything — is full. December 17 is their anniversary.",
      "Seven households. One group chat. Fort Worth, Roanoke, Irving, Frisco, Plano, Mesquite. Austin, three hours south. They all showed up. Every time.",
    ],
  },
]

export default function RadioPlayer() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeShow, setActiveShow] = useState(0)
  const [scriptIdx, setScriptIdx] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [displayedText, setDisplayedText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const typingRef = useRef(null)

  const show = SHOWS[activeShow]
  const script = show.scripts[scriptIdx % show.scripts.length]

  useEffect(() => {
    if (!isPlaying) return
    setDisplayedText('')
    setIsTyping(true)
    let i = 0
    typingRef.current = setInterval(() => {
      setDisplayedText(script.slice(0, i + 1))
      i++
      if (i >= script.length) {
        clearInterval(typingRef.current)
        setIsTyping(false)
      }
    }, 28)
    return () => clearInterval(typingRef.current)
  }, [isPlaying, activeShow, scriptIdx])

  function nextScript() {
    setScriptIdx(s => s + 1)
    setDisplayedText('')
  }

  return (
    <>
      {/* Radio toggle button */}
      <motion.button
        onClick={() => setIsOpen(o => !o)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{
          position: 'absolute', bottom: 100, left: 16,
          background: '#0d0d1a',
          border: `1px solid ${isOpen ? '#ff2d78' : '#333'}`,
          borderRadius: 4, padding: '8px 14px',
          cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
          boxShadow: isOpen ? '0 0 12px rgba(255,45,120,0.3)' : 'none',
          transition: 'all 0.2s',
          zIndex: 50,
        }}
      >
        <motion.div
          animate={isPlaying ? { scale: [1, 1.3, 1] } : {}}
          transition={{ repeat: Infinity, duration: 0.8 }}
          style={{ fontSize: 14 }}
        >
          📻
        </motion.div>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: 9,
          color: isOpen ? '#ff2d78' : '#6666aa', letterSpacing: 2,
        }}>
          RADIO 91.9
        </span>
      </motion.button>

      {/* Radio panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            style={{
              position: 'absolute', bottom: 90, left: 16,
              width: 320, background: '#0d0d1a',
              border: `1px solid rgba(255,45,120,0.3)`,
              borderRadius: 6, overflow: 'hidden', zIndex: 50,
            }}
          >
            {/* Station header */}
            <div style={{
              padding: '10px 14px',
              background: 'linear-gradient(135deg, #ff2d7820, transparent)',
              borderBottom: '1px solid rgba(255,45,120,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div>
                <div style={{
                  fontFamily: 'var(--font-title)', fontSize: 13,
                  color: '#ff2d78', letterSpacing: 3, fontWeight: 700,
                }}>
                  RADIO DFW KOPAT
                </div>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 8,
                  color: '#6666aa', letterSpacing: 2, marginTop: 1,
                }}>
                  FM 91.9 · BROADCASTING FROM MERCER HOUSE
                </div>
              </div>
              {isPlaying && (
                <motion.div
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  style={{
                    width: 6, height: 6, borderRadius: '50%',
                    background: '#ff2d78',
                    boxShadow: '0 0 8px #ff2d78',
                  }}
                />
              )}
            </div>

            {/* Show selector */}
            <div style={{
              display: 'flex', overflowX: 'auto', gap: 0,
              borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}>
              {SHOWS.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => { setActiveShow(i); setScriptIdx(0); setDisplayedText(''); setIsPlaying(false); }}
                  style={{
                    flex: '0 0 auto', padding: '7px 12px',
                    background: activeShow === i ? `${s.color}18` : 'none',
                    border: 'none',
                    borderBottom: activeShow === i ? `2px solid ${s.color}` : '2px solid transparent',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-mono)', fontSize: 8,
                    color: activeShow === i ? s.color : '#6666aa',
                    letterSpacing: 1, whiteSpace: 'nowrap',
                    transition: 'all 0.15s',
                  }}
                >
                  {s.name.split(' ').slice(0, 2).join(' ')}
                </button>
              ))}
            </div>

            {/* Now playing */}
            <div style={{ padding: '12px 14px' }}>
              <div style={{ marginBottom: 8 }}>
                <div style={{
                  fontFamily: 'var(--font-title)', fontSize: 12,
                  color: show.color, letterSpacing: 2, fontWeight: 600,
                }}>
                  {show.name}
                </div>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 8,
                  color: '#6666aa', marginTop: 2,
                }}>
                  HOST: {show.host.toUpperCase()} · {show.tagline}
                </div>
              </div>

              {/* Script display */}
              <div style={{
                minHeight: 72, padding: '10px 12px',
                background: '#ffffff05',
                border: `1px solid ${show.color}20`,
                borderRadius: 4, marginBottom: 10,
              }}>
                {displayedText ? (
                  <p style={{
                    fontSize: 11, lineHeight: 1.6, color: '#c0c0d8',
                    fontFamily: 'var(--font-body)',
                  }}>
                    {displayedText}
                    {isTyping && (
                      <motion.span
                        animate={{ opacity: [1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.5 }}
                        style={{ color: show.color }}
                      >|</motion.span>
                    )}
                  </p>
                ) : (
                  <p style={{
                    fontSize: 11, color: '#333355',
                    fontFamily: 'var(--font-mono)', letterSpacing: 1,
                  }}>
                    Press PLAY to broadcast
                  </p>
                )}
              </div>

              {/* Controls */}
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={() => setIsPlaying(p => !p)}
                  style={{
                    flex: 1, padding: '7px',
                    background: isPlaying ? `${show.color}25` : `${show.color}15`,
                    border: `1px solid ${show.color}50`,
                    borderRadius: 3, cursor: 'pointer',
                    fontFamily: 'var(--font-mono)', fontSize: 9,
                    color: show.color, letterSpacing: 2,
                  }}
                >
                  {isPlaying ? '⏸ PAUSE' : '▶ PLAY'}
                </button>
                <button
                  onClick={nextScript}
                  style={{
                    padding: '7px 12px',
                    background: 'none',
                    border: `1px solid #333355`,
                    borderRadius: 3, cursor: 'pointer',
                    fontFamily: 'var(--font-mono)', fontSize: 9,
                    color: '#6666aa', letterSpacing: 2,
                  }}
                >
                  NEXT ⟶
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
