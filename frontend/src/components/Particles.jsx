import { useEffect, useRef } from 'react'

export default function Particles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId, time = 0

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
      initNebula()
    }

    // ── Nebula cloud offscreen buffer ─────────────────────
    let nebulaCanvas, nebulaCtx
    const initNebula = () => {
      nebulaCanvas = document.createElement('canvas')
      nebulaCanvas.width  = canvas.width
      nebulaCanvas.height = canvas.height
      nebulaCtx = nebulaCanvas.getContext('2d')
      drawNebula()
    }

    const drawNebula = () => {
      nebulaCtx.clearRect(0, 0, nebulaCanvas.width, nebulaCanvas.height)
      const clouds = [
        { x: 0.15, y: 0.25, r: 0.35, c1: 'rgba(88,0,180,0.18)',   c2: 'rgba(0,50,120,0)' },
        { x: 0.75, y: 0.60, r: 0.40, c1: 'rgba(0,180,200,0.13)',   c2: 'rgba(0,0,80,0)' },
        { x: 0.50, y: 0.80, r: 0.30, c1: 'rgba(200,0,120,0.12)',   c2: 'rgba(0,0,0,0)' },
        { x: 0.85, y: 0.15, r: 0.28, c1: 'rgba(0,100,255,0.14)',   c2: 'rgba(0,0,0,0)' },
        { x: 0.30, y: 0.70, r: 0.25, c1: 'rgba(120,0,200,0.10)',   c2: 'rgba(0,0,0,0)' },
        { x: 0.60, y: 0.30, r: 0.20, c1: 'rgba(0,220,180,0.08)',   c2: 'rgba(0,0,0,0)' },
      ]
      clouds.forEach(({ x, y, r, c1, c2 }) => {
        const cx = x * nebulaCanvas.width
        const cy = y * nebulaCanvas.height
        const rx = r * Math.max(nebulaCanvas.width, nebulaCanvas.height)
        const grad = nebulaCtx.createRadialGradient(cx, cy, 0, cx, cy, rx)
        grad.addColorStop(0, c1)
        grad.addColorStop(1, c2)
        nebulaCtx.fillStyle = grad
        nebulaCtx.fillRect(0, 0, nebulaCanvas.width, nebulaCanvas.height)
      })
    }

    // ── Stars (3 layers for parallax depth) ───────────────
    const makeStar = (layer) => {
      const speed = layer === 0 ? 0.015 : layer === 1 ? 0.04 : 0.09
      const size  = layer === 0
        ? Math.random() * 0.8 + 0.2
        : layer === 1
          ? Math.random() * 1.2 + 0.4
          : Math.random() * 1.8 + 0.6
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size,
        speed,
        layer,
        twinkleOffset: Math.random() * Math.PI * 2,
        twinkleSpeed:  Math.random() * 0.02 + 0.005,
        color: Math.random() > 0.92
          ? (Math.random() > 0.5 ? '#a0d8ff' : '#ffd6a0')  // blue/orange giants
          : Math.random() > 0.85
            ? '#ff9ef0'                                       // pink stars
            : '#ffffff',
        baseOpacity: Math.random() * 0.6 + 0.3,
      }
    }

    const stars = [
      ...Array.from({ length: 280 }, () => makeStar(0)),
      ...Array.from({ length: 120 }, () => makeStar(1)),
      ...Array.from({ length: 50  }, () => makeStar(2)),
    ]

    // ── Shooting stars ─────────────────────────────────────
    const shootingStars = []
    let nextShoot = 120

    const spawnShootingStar = () => {
      const startX = Math.random() * canvas.width * 0.7
      const startY = Math.random() * canvas.height * 0.4
      shootingStars.push({
        x: startX, y: startY,
        vx: (Math.random() * 8 + 6),
        vy: (Math.random() * 4 + 2),
        len: Math.random() * 140 + 80,
        life: 1.0,
        decay: Math.random() * 0.025 + 0.018,
        width: Math.random() * 1.5 + 0.5,
      })
    }

    // ── Galaxy core spiral ─────────────────────────────────
    const galaxyParticles = Array.from({ length: 300 }, (_, i) => {
      const arm    = Math.floor(Math.random() * 3)
      const t      = Math.random()
      const spread = (Math.random() - 0.5) * 0.5
      const baseAngle = (arm / 3) * Math.PI * 2
      return {
        t,
        arm,
        spread,
        baseAngle,
        orbitSpeed: (0.00008 + Math.random() * 0.00004) * (Math.random() > 0.5 ? 1 : -1),
        size: Math.random() * 1.5 + 0.3,
        color: arm === 0
          ? `hsl(${190 + Math.random() * 30}, 100%, ${60 + Math.random() * 30}%)`
          : arm === 1
            ? `hsl(${270 + Math.random() * 30}, 90%, ${55 + Math.random() * 30}%)`
            : `hsl(${330 + Math.random() * 30}, 80%, ${60 + Math.random() * 30}%)`,
        opacity: Math.random() * 0.7 + 0.2,
        angle: 0,
      }
    })

    // ── Galaxy position (bottom-right corner) ─────────────
    const getGalaxyPos = () => ({
      cx: canvas.width  * 0.82,
      cy: canvas.height * 0.75,
      radius: Math.min(canvas.width, canvas.height) * 0.22,
    })

    // ── Draw loop ──────────────────────────────────────────
    const draw = () => {
      time++

      // Deep space background
      ctx.fillStyle = 'rgba(1, 2, 12, 1)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Nebula layer
      if (nebulaCanvas) {
        ctx.save()
        ctx.globalAlpha = 0.6 + Math.sin(time * 0.003) * 0.08
        ctx.drawImage(nebulaCanvas, 0, 0)
        ctx.restore()
      }

      // ── Galaxy spiral ──
      const { cx, cy, radius } = getGalaxyPos()

      // Glow core
      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 0.35)
      coreGrad.addColorStop(0, 'rgba(255,240,200,0.55)')
      coreGrad.addColorStop(0.3, 'rgba(180,120,255,0.25)')
      coreGrad.addColorStop(0.7, 'rgba(0,150,255,0.10)')
      coreGrad.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = coreGrad
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2)

      // Spiral arms
      galaxyParticles.forEach(p => {
        p.angle += p.orbitSpeed
        const spiralAngle = p.baseAngle + p.t * Math.PI * 3.5 + p.angle + p.spread
        const r = p.t * radius * 0.95 + Math.sin(time * 0.01 + p.t * 10) * 2
        const px = cx + Math.cos(spiralAngle) * r
        const py = cy + Math.sin(spiralAngle) * r * 0.42  // flatten into disc

        ctx.beginPath()
        ctx.arc(px, py, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.opacity * (0.5 + p.t * 0.5) * (0.8 + Math.sin(time * 0.02 + p.t * 5) * 0.2)
        ctx.fill()
        ctx.globalAlpha = 1
      })

      // ── Stars ──
      stars.forEach(s => {
        // Gentle drift downward (parallax)
        s.y += s.speed
        if (s.y > canvas.height + 2) {
          s.y = -2
          s.x = Math.random() * canvas.width
        }

        const twinkle = s.baseOpacity + Math.sin(time * s.twinkleSpeed + s.twinkleOffset) * 0.25
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2)

        // Star glow for bigger stars
        if (s.size > 1.2) {
          const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.size * 3.5)
          glow.addColorStop(0, s.color + 'cc')
          glow.addColorStop(1, s.color + '00')
          ctx.fillStyle = glow
          ctx.globalAlpha = twinkle * 0.7
          ctx.beginPath()
          ctx.arc(s.x, s.y, s.size * 3.5, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2)
        ctx.fillStyle = s.color
        ctx.globalAlpha = twinkle
        ctx.fill()
        ctx.globalAlpha = 1
      })

      // ── Shooting stars ──
      nextShoot--
      if (nextShoot <= 0) {
        spawnShootingStar()
        nextShoot = Math.floor(Math.random() * 180 + 90)
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i]
        s.x += s.vx
        s.y += s.vy
        s.life -= s.decay

        if (s.life <= 0) { shootingStars.splice(i, 1); continue }

        const tailX = s.x - (s.vx / Math.sqrt(s.vx * s.vx + s.vy * s.vy)) * s.len
        const tailY = s.y - (s.vy / Math.sqrt(s.vx * s.vx + s.vy * s.vy)) * s.len

        const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y)
        grad.addColorStop(0, `rgba(255,255,255,0)`)
        grad.addColorStop(0.6, `rgba(180,220,255,${s.life * 0.4})`)
        grad.addColorStop(1, `rgba(255,255,255,${s.life})`)

        ctx.beginPath()
        ctx.moveTo(tailX, tailY)
        ctx.lineTo(s.x, s.y)
        ctx.strokeStyle = grad
        ctx.lineWidth = s.width * s.life
        ctx.stroke()

        // Bright head
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.width * 1.5 * s.life, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${s.life})`
        ctx.fill()
      }

      // ── Distant galaxies (small smudges) ──
      const smudges = [
        { x: 0.12, y: 0.18, rx: 18, ry: 6,  angle: 0.6,  c: 'rgba(180,140,255,0.18)' },
        { x: 0.88, y: 0.35, rx: 14, ry: 5,  angle: -0.3, c: 'rgba(100,200,255,0.15)' },
        { x: 0.45, y: 0.12, rx: 10, ry: 3,  angle: 1.1,  c: 'rgba(255,160,200,0.12)' },
        { x: 0.07, y: 0.65, rx: 12, ry: 4,  angle: 0.2,  c: 'rgba(140,180,255,0.13)' },
      ]
      smudges.forEach(({ x, y, rx, ry, angle, c }) => {
        const sx = x * canvas.width
        const sy = y * canvas.height
        ctx.save()
        ctx.translate(sx, sy)
        ctx.rotate(angle)
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx)
        g.addColorStop(0, c)
        g.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = g
        ctx.scale(1, ry / rx)
        ctx.beginPath()
        ctx.arc(0, 0, rx, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })

      animId = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="particles-canvas fixed inset-0 z-0 pointer-events-none"
    />
  )
}
