import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { useTypewriter } from '../hooks/useTypewriter'
import {
  TYPEWRITER_PHRASES,
  FLOATING_BADGES,
} from '../constants'

const fadeUp = (delay = 0) => ({
  initial:   { opacity: 0, y: 40 },
  animate:   { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: 'easeOut', delay },
})

export default function Hero({ scrollTo }) {
  const typed = useTypewriter(TYPEWRITER_PHRASES)

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 pt-24 pb-16 overflow-hidden"
    >
      {/* Ambient blobs */}
      <div className="absolute top-1/4 left-[8%]  w-[400px] h-[400px] rounded-full pointer-events-none animate-pulse-glow"
           style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.07) 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/4 right-[8%] w-[500px] h-[500px] rounded-full pointer-events-none animate-pulse-glow animation-delay-2000"
           style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.05) 0%, transparent 70%)' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
           style={{ background: 'radial-gradient(circle, rgba(6,255,212,0.03) 0%, transparent 70%)' }} />

      {/* Floating data badges */}
      {FLOATING_BADGES.map(({ text, style, anim }) => (
        <div
          key={text}
          className={`floating-badge ${style} ${anim} hidden lg:block`}
        >
          {text}
        </div>
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-4xl w-full text-center">

        {/* Online badge */}
        <motion.div {...fadeUp(0)} className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2.5
                          bg-neon-blue/8 border border-neon-blue/20
                          rounded-full px-5 py-2">
            <span className="online-dot" />
            <span className="font-mono text-[11px] text-neon-cyan tracking-[0.12em]">
              AI SYSTEM ONLINE · v2.4.1
            </span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          {...fadeUp(0.1)}
          className="font-orbitron font-black leading-[1.05] mb-4"
        >
          <span className="block text-[clamp(36px,7vw,80px)] text-slate-100 tracking-tight">
            AI FAKE NEWS
          </span>
          <span className="block text-[clamp(36px,7vw,80px)] gradient-text tracking-tight">
            DETECTOR
          </span>
        </motion.h1>

        {/* Typewriter subtitle */}
        <motion.div {...fadeUp(0.2)} className="mb-7 text-[clamp(15px,2.5vw,20px)] text-slate-400 font-rajdhani tracking-[0.06em]">
          DETECTING{' '}
          <span className="font-mono font-semibold" style={{ color: '#00d4ff' }}>
            {typed}
            <span className="inline-block w-0.5 h-5 bg-neon-blue ml-0.5 align-middle animate-blink" />
          </span>
          {' '}IN REAL TIME
        </motion.div>

        {/* Description */}
        <motion.p
          {...fadeUp(0.3)}
          className="text-[clamp(14px,2vw,17px)] text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed font-rajdhani font-light"
        >
          Harness the power of advanced neural networks, NLP transformers, and
          cross-source verification to instantly determine if news is real or fabricated.
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeUp(0.4)}
          className="flex flex-wrap gap-4 justify-center mb-20"
        >
          <button
            onClick={() => scrollTo('detector')}
            className="btn-primary px-10 py-4 text-sm tracking-widest flex items-center gap-3"
          >
            TRY NOW
            <ArrowRight size={16} />
          </button>
          <button
            onClick={() => scrollTo('about')}
            className="btn-ghost px-10 py-4 text-sm tracking-widest"
          >
            LEARN MORE
          </button>
        </motion.div>


      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-none"
        onClick={() => scrollTo('detector')}
      >
        <span className="font-mono text-[10px] text-slate-600 tracking-[0.2em]">SCROLL</span>
        <div className="w-px h-10 bg-gradient-to-b from-neon-blue to-transparent" />
        <ChevronDown size={14} className="text-neon-blue/50" />
      </motion.div>
    </section>
  )
}
