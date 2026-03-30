import { useState, useEffect } from 'react'

export default function Cursor() {
  const [pos,  setPos]  = useState({ x: -100, y: -100 })
  const [ring, setRing] = useState({ x: -100, y: -100 })

  useEffect(() => {
    const onMove = e => {
      setPos({ x: e.clientX, y: e.clientY })
      setTimeout(() => setRing({ x: e.clientX, y: e.clientY }), 80)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <>
      {/* Dot */}
      <div
        className="fixed z-[9999] pointer-events-none -translate-x-1/2 -translate-y-1/2
                   w-3 h-3 rounded-full mix-blend-screen
                   transition-[width,height,opacity] duration-200"
        style={{
          left: pos.x,
          top:  pos.y,
          background: '#00d4ff',
          boxShadow: '0 0 10px #00d4ff, 0 0 20px #00d4ff',
        }}
      />
      {/* Ring */}
      <div
        className="fixed z-[9998] pointer-events-none -translate-x-1/2 -translate-y-1/2
                   w-9 h-9 rounded-full border border-neon-blue/40
                   transition-all duration-[150ms] ease-out"
        style={{ left: ring.x, top: ring.y }}
      />
    </>
  )
}
