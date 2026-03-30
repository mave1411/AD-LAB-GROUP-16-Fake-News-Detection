import { Github, Twitter, Linkedin } from 'lucide-react'

const SOCIALS = [{ Icon: Github }, { Icon: Twitter }, { Icon: Linkedin }]

export default function Footer() {
  return (
    <footer className="relative pt-14 pb-8 px-6"
            style={{ borderTop: '1px solid var(--border-footer)' }}>

      {/* Top accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px pointer-events-none"
           style={{ background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.25), transparent)' }} />

      <div className="max-w-7xl mx-auto">

        {/* Brand + status row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-10">

          <div>
            <div className="font-orbitron text-base font-bold mb-2 tracking-wider"
                 style={{ color: '#00d4ff', textShadow: '0 0 10px #00d4ff' }}>
              NEWSRADAR
            </div>
            <p className="text-sm font-rajdhani leading-relaxed font-light max-w-sm"
               style={{ color: 'var(--text-muted)' }}>
              The world's most advanced AI-powered misinformation detection platform.
              Powered by next-generation neural architectures.
            </p>
          </div>

          {/* Status pill */}
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 shrink-0"
               style={{ background: 'rgba(57,255,154,0.06)', border: '1px solid rgba(57,255,154,0.2)' }}>
            <span className="online-dot" />
            <span className="font-mono text-[10px] tracking-widest"
                  style={{ color: 'rgba(57,255,154,0.85)' }}>
              ALL SYSTEMS OPERATIONAL
            </span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
             style={{ borderTop: '1px solid var(--border-footer)' }}>
          <p className="font-mono text-[11px] text-center sm:text-left"
             style={{ color: 'var(--text-dim)' }}>
            © 2026 NewsRadar · Powered by AI Fake News Detection System
          </p>

          <div className="flex items-center gap-3">
            {SOCIALS.map(({ Icon }, i) => (
              <a key={i} href="#"
                 className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
                 style={{ border: '1px solid var(--border-ghost)', color: 'var(--text-muted)' }}
                 onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,212,255,0.4)'; e.currentTarget.style.color = '#00d4ff'; }}
                 onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-ghost)'; e.currentTarget.style.color = 'var(--text-muted)'; }}>
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  )
}
