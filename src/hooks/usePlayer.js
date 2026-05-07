import { useEffect, useRef, useState } from 'react'

const SPEED = 220       // SVG units / second
const PROXIMITY = 38    // SVG units — how close before "ENTER MISSION" appears
const W = 1000, H = 620

// Player spawn: Mercer House courtyard (just south of Irving pin at 430,340)
const SPAWN = { x: 430, y: 360 }

export default function usePlayer({ events, enabled }) {
  const [pos, setPos] = useState(SPAWN)
  const [nearbyEvent, setNearbyEvent] = useState(null)
  const [facing, setFacing] = useState('down')  // up | down | left | right
  const [moving, setMoving] = useState(false)
  const keysRef = useRef({})
  const rafRef = useRef(null)
  const lastTRef = useRef(performance.now())

  useEffect(() => {
    if (!enabled) return

    function onKeyDown(e) {
      const k = e.key.toLowerCase()
      if (['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)) {
        keysRef.current[k] = true
        e.preventDefault()
      }
    }
    function onKeyUp(e) {
      const k = e.key.toLowerCase()
      keysRef.current[k] = false
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)

    function loop(t) {
      const dt = Math.min(0.05, (t - lastTRef.current) / 1000)
      lastTRef.current = t

      let dx = 0, dy = 0
      const k = keysRef.current
      if (k['w'] || k['arrowup']) dy -= 1
      if (k['s'] || k['arrowdown']) dy += 1
      if (k['a'] || k['arrowleft']) dx -= 1
      if (k['d'] || k['arrowright']) dx += 1

      const isMoving = dx !== 0 || dy !== 0
      setMoving(isMoving)

      if (isMoving) {
        // Normalize diagonal
        const len = Math.hypot(dx, dy) || 1
        dx /= len; dy /= len

        // Update facing (prefer horizontal when both)
        if (Math.abs(dx) >= Math.abs(dy)) {
          setFacing(dx > 0 ? 'right' : 'left')
        } else {
          setFacing(dy > 0 ? 'down' : 'up')
        }

        setPos(prev => {
          const nx = Math.max(20, Math.min(W - 20, prev.x + dx * SPEED * dt))
          const ny = Math.max(20, Math.min(H - 20, prev.y + dy * SPEED * dt))
          return { x: nx, y: ny }
        })
      }

      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      cancelAnimationFrame(rafRef.current)
    }
  }, [enabled])

  // Proximity check (separate effect so it runs whenever pos changes)
  useEffect(() => {
    if (!enabled || !events) {
      setNearbyEvent(null)
      return
    }
    let closest = null
    let closestDist = Infinity
    for (const ev of events) {
      if (ev.isHidden) continue
      const evX = ev.x ?? null, evY = ev.y ?? null
      // Events store location keys, not coords directly. Resolve via nearby household.
      // Skip if no resolved coords; DFWMap handles position lookup itself.
    }
    // We get coords from the parent via a separate proximity check; simpler
    // approach: parent passes events-with-coords already resolved.
    for (const ev of events) {
      if (ev.isHidden) continue
      if (typeof ev._x !== 'number' || typeof ev._y !== 'number') continue
      const d = Math.hypot(ev._x - pos.x, ev._y - pos.y)
      if (d < PROXIMITY && d < closestDist) {
        closestDist = d
        closest = ev
      }
    }
    setNearbyEvent(closest)
  }, [pos, events, enabled])

  return { pos, facing, moving, nearbyEvent, spawn: SPAWN }
}
