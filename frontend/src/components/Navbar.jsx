import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_LINKS } from '../constants'

function Logo({ onClick }) {
  return (
    <div className="flex items-center gap-3 cursor-none" onClick={onClick}>
      {/* Orbital logo mark */}
      <div className="relative w-9 h-9">
        {/* Core */}
        <div
          className="w-9 h-9 rounded-full border-2 border-neon-blue flex items-center justify-center animate-orbit-pulse"
          style={{ borderColor: '#00d4ff' }}
        >
          <div
            className="w-3.5 h-3.5 rounded-full"
            style={{ background: '#00d4ff', boxShadow: '0 0 10px #00d4ff' }}
          />
        </div>
        {/* Orbit ring */}
        <div
          className="absolute -inset-1 rounded-full border border-dashed border-neon-blue/30 animate-rotate-slow"
        >
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
            style={{ background: '#06ffd4' }}
          />
        </div>
      </div>

      {/* Wordmark */}
      <div>
        <div className="font-orbitron text-sm font-bold text-slate-100 tracking-wider leading-none">
          NEWSRADAR<span className="text-neon-glow">.AI</span>
        </div>
        <div className="font-mono text-[9px] text-slate-600 tracking-[0.2em] mt-0.5">
          NEWS RADAR
        </div>
      </div>
    </div>
  )
}

export default function Navbar({ activeSection, scrollTo }) {
  const [scrolled,    setScrolled]    = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = id => {
    scrollTo(id)
    setMobileOpen(false)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
          bg-void/85 backdrop-blur-xl border-b
          ${scrolled
            ? 'border-neon-blue/20 shadow-[0_4px_40px_rgba(0,212,255,0.06)]'
            : 'border-white/5'
          }`}
      >
        <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Logo onClick={() => handleNav('home')} />

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => handleNav(id)}
                className={`nav-link ${activeSection === id ? 'active' : ''}`}
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => handleNav('detector')}
              className="btn-primary px-5 py-2.5 text-[11px] tracking-widest"
            >
              LAUNCH TOOL
            </button>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map(i => (
              <span
                key={i}
                className="block h-0.5 bg-neon-blue transition-all duration-200 rounded-full"
                style={{
                  width: 24,
                  opacity: i === 1 && mobileOpen ? 0 : 1,
                  transform:
                    i === 0 && mobileOpen ? 'rotate(45deg) translate(4px, 4px)' :
                    i === 2 && mobileOpen ? 'rotate(-45deg) translate(4px, -4px)' :
                    'none',
                }}
              />
            ))}
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-10
                       bg-void/97 backdrop-blur-2xl md:hidden"
          >
            {NAV_LINKS.map(({ id, label }, idx) => (
              <motion.button
                key={id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.07 }}
                onClick={() => handleNav(id)}
                className="font-orbitron text-2xl text-slate-400 hover:text-neon-blue transition-colors duration-200"
              >
                {label}
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              onClick={() => handleNav('detector')}
              className="btn-primary px-9 py-3.5 text-sm tracking-widest mt-4"
            >
              LAUNCH TOOL
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
