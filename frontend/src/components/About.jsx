import { motion } from 'framer-motion'
import { ABOUT_CARDS } from '../constants'

const cardVariants = {
  hidden:  { opacity: 0, y: 30 },
  visible: i => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut', delay: i * 0.08 },
  }),
}

export default function About() {
  return (
    <section id="about" className="relative py-24 px-6">
      {/* Ambient */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] pointer-events-none rounded-full opacity-30"
        style={{ background: 'radial-gradient(ellipse, rgba(168,85,247,0.08) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label text-neon-cyan justify-center mb-4">
            <div className="w-6 h-px bg-neon-cyan" />
            HOW IT WORKS
            <div className="w-6 h-px bg-neon-cyan" />
          </div>
          <h2 className="font-orbitron font-bold text-[clamp(22px,4vw,38px)] text-slate-100">
            TECHNOLOGY{' '}
            <span className="text-cyan-glow">STACK</span>
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ABOUT_CARDS.map(({ icon, title, desc }, i) => (
            <motion.div
              key={title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={cardVariants}
              className="glass-card p-7 group"
            >
              <div className="icon-wrapper">
                <span>{icon}</span>
              </div>
              <h3 className="font-orbitron text-xs font-semibold text-neon-blue
                             tracking-wider mb-3 group-hover:text-neon-cyan
                             transition-colors duration-300">
                {title}
              </h3>
              <p className="text-slate-500 text-sm font-rajdhani leading-relaxed font-light">
                {desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 glass-card p-8 flex flex-col sm:flex-row items-center
                     justify-between gap-6 border-neon-blue/20"
        >
          <div>
            <h3 className="font-orbitron text-base font-bold text-slate-100 mb-1">
              Ready to detect misinformation?
            </h3>
            <p className="text-slate-500 text-sm font-rajdhani">
              Free to use · No account required · Results in under a second
            </p>
          </div>
          <a
            href="#detector"
            onClick={e => { e.preventDefault(); document.getElementById('detector')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="btn-primary px-8 py-3.5 text-xs tracking-widest shrink-0"
          >
            START ANALYZING
          </a>
        </motion.div>
      </div>
    </section>
  )
}
