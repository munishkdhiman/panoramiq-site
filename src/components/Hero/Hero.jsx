import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Box, Globe2, Video, Glasses, Users } from 'lucide-react'
import styles from './Hero.module.css'

/* ── Shared service cards data (same as Services.jsx) ── */
export const services = [
  {
    Icon: Box,
    num: '01',
    shortTitle: '3D Scanning',
    title: '3D Spatial Scanning',
    sub: 'Measured · Accurate · Exportable',
    body: 'Every corner of your space, captured with pinpoint precision. We create a complete walkable 3D model your clients can explore — or your team can measure — from anywhere in the world.',
    details: ['Any space, any scale', 'Accurate to under 2mm', 'Works on any device'],
    color: '#F97316',
    gradient: 'linear-gradient(135deg, #F97316, #FBBF24)',
  },
  {
    Icon: Globe2,
    num: '02',
    shortTitle: '360° Tours',
    title: '360° Virtual Tours',
    sub: 'Navigable · Interactive · Any Device',
    body: 'A fully navigable tour of your space — not a video, not a slideshow. Clients drag, explore and zoom in real time. One link opens on any phone, laptop or VR headset.',
    details: ['Crystal-clear quality', 'Interactive hotspots', 'Works on any device'],
    color: '#00B4D8',
    gradient: 'linear-gradient(135deg, #00B4D8, #0EA5E9)',
  },
  {
    Icon: Video,
    num: '03',
    shortTitle: 'VR Videos',
    title: 'VR Videos',
    sub: 'Immersive · Cinematic · Spatial',
    body: 'Cinematic video that puts viewers inside the space — with depth and directional audio. Ideal for patient orientation, property walkthroughs and immersive brand experiences.',
    details: ['Feels like being there', 'Directional audio', 'Phone or headset ready'],
    color: '#8B5CF6',
    gradient: 'linear-gradient(135deg, #8B5CF6, #A78BFA)',
  },
  {
    Icon: Glasses,
    num: '04',
    shortTitle: 'AR / VR Apps',
    title: 'AR / VR App Development',
    sub: 'Apple · Meta · Any Headset',
    body: 'Custom immersive apps for phones, tablets and all major headsets — no download required. Includes interactive hotspots, shared virtual rooms and live usage insights.',
    details: ['No download needed', 'Shared virtual rooms', 'Live usage insights'],
    color: '#059669',
    gradient: 'linear-gradient(135deg, #059669, #34D399)',
  },
  {
    Icon: Users,
    num: '05',
    shortTitle: 'Metaverse',
    title: 'Metaverse Development',
    sub: 'Always Live · AI-Powered · Web & VR',
    body: 'A living, always-on replica of your real-world space. Teams meet, explore and collaborate inside it as avatars — from any city, on any device, at any hour.',
    details: ['Always up to date', 'AI-guided tours', 'Web & headset'],
    color: '#EC4899',
    gradient: 'linear-gradient(135deg, #EC4899, #F97316)',
  },
]

/* ── Canvas mesh scanner — holographic grid, left-to-right trail ── */
const COLS  = 28
const ROWS  = 15
const TRAIL = 13   // columns of visible trail

// Holographic palette — defined once outside draw() for performance
const HOLO_PALETTE = [
  [0,   220, 255],   // teal    #00DCff
  [139,  92, 246],   // violet  #8B5CF6
  [236,  72, 153],   // pink    #EC4899
  [255, 120,  20],   // orange  #FF7814
  [0,   220, 255],   // loop back
]
function holoRGB(t, rowShift = 0) {
  const shifted = ((t + rowShift) % 1 + 1) % 1
  const seg  = shifted * (HOLO_PALETTE.length - 1)
  const idx  = Math.floor(seg)
  const frac = seg - idx
  const A    = HOLO_PALETTE[Math.min(idx,     HOLO_PALETTE.length - 1)]
  const B    = HOLO_PALETTE[Math.min(idx + 1, HOLO_PALETTE.length - 1)]
  return [
    Math.round(A[0] + (B[0] - A[0]) * frac),
    Math.round(A[1] + (B[1] - A[1]) * frac),
    Math.round(A[2] + (B[2] - A[2]) * frac),
  ]
}

function ScannerBg() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let col = 0
    let last = 0

    function resize() {
      const dpr = window.devicePixelRatio || 1
      canvas.width  = canvas.offsetWidth  * dpr
      canvas.height = canvas.offsetHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    function draw() {
      const W = canvas.offsetWidth
      const H = canvas.offsetHeight
      ctx.clearRect(0, 0, W, H)

      col = (col + 1) % COLS
      const cellW = W / (COLS - 1)
      const cellH = H / (ROWS - 1)

      // Alpha per column — smoother falloff
      const alphas = Array.from({ length: COLS }, (_, c) => {
        const dist = (col - c + COLS) % COLS
        if (dist === 0)    return 1
        if (dist <= TRAIL) return Math.pow(1 - dist / TRAIL, 2.0) * 0.8
        return 0
      })

      // ── Horizontal grid lines — white, thin ──────────────────────────
      for (let r = 0; r < ROWS; r++) {
        const y = r * cellH
        for (let c = 0; c < COLS - 1; c++) {
          const a = Math.min(alphas[c], alphas[c + 1])
          if (a < 0.02) continue
          ctx.beginPath()
          ctx.moveTo(c * cellW, y)
          ctx.lineTo((c + 1) * cellW, y)
          ctx.strokeStyle = `rgba(4,8,60,${(a * 0.07).toFixed(3)})`
          ctx.lineWidth = 0.5
          ctx.stroke()
        }
      }

      // ── Vertical grid lines — white, thin ────────────────────────────
      for (let c = 0; c < COLS; c++) {
        const a = alphas[c]
        if (a < 0.02) continue
        const x = c * cellW
        for (let r = 0; r < ROWS - 1; r++) {
          ctx.beginPath()
          ctx.moveTo(x, r * cellH)
          ctx.lineTo(x, (r + 1) * cellH)
          ctx.strokeStyle = `rgba(4,8,60,${(a * 0.05).toFixed(3)})`
          ctx.lineWidth = 0.5
          ctx.stroke()
        }
      }

      // ── Intersection dots — small white circles ───────────────────────
      for (let c = 0; c < COLS; c++) {
        const a = alphas[c]
        if (a < 0.02) continue
        const x = c * cellW
        for (let r = 0; r < ROWS; r++) {
          const y      = r * cellH
          const radius = 0.8 + a * 1.4   // max ~2.2px — tiny and precise
          ctx.beginPath()
          ctx.arc(x, y, radius, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(0,140,200,${(a * 0.30).toFixed(3)})`
          ctx.fill()
        }
      }

      // ── Scan beam — white, 1px, subtle ───────────────────────────────
      const scanX = col * cellW
      const grad  = ctx.createLinearGradient(0, 0, 0, H)
      grad.addColorStop(0,    'rgba(0,180,216,0)')
      grad.addColorStop(0.12, 'rgba(0,180,216,0.20)')
      grad.addColorStop(0.5,  'rgba(0,180,216,0.16)')
      grad.addColorStop(0.88, 'rgba(0,180,216,0.12)')
      grad.addColorStop(1,    'rgba(0,180,216,0)')
      ctx.save()
      ctx.shadowBlur  = 6
      ctx.shadowColor = 'rgba(0,180,216,0.25)'
      ctx.beginPath()
      ctx.moveTo(scanX, 0)
      ctx.lineTo(scanX, H)
      ctx.strokeStyle = grad
      ctx.lineWidth   = 2
      ctx.stroke()
      ctx.restore()
    }

    function loop(ts) {
      if (ts - last > 40) {  // ~25 fps
        draw()
        last = ts
      }
      animId = requestAnimationFrame(loop)
    }
    animId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className={styles.scannerBg} />
}


export default function Hero() {
  return (
    <section className={styles.hero} id="hero">

      {/* ── LAYER 1: Background image ── */}
      <div className={styles.bgImage} aria-hidden="true" />

      {/* ── LAYER 2: Animated white dot scanner ── */}
      <ScannerBg />

      {/* ── LAYER 3: HoloLens-style triangle mesh ── */}
      <div className={styles.meshLayer} aria-hidden="true">
        <svg
          className={styles.meshSvg}
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="triMesh" x="0" y="0" width="80" height="70" patternUnits="userSpaceOnUse">
              {/* Triangular mesh like HoloLens spatial mapping */}
              <path d="M0 70 L40 0 L80 70 Z"          stroke="rgba(0,220,255,0.07)" strokeWidth="0.8" fill="none"/>
              <path d="M-40 0 L0 70 L40 0 Z"          stroke="rgba(0,220,255,0.04)" strokeWidth="0.8" fill="none"/>
              <path d="M40 0 L80 70 L120 0 Z"         stroke="rgba(0,220,255,0.04)" strokeWidth="0.8" fill="none"/>
              <path d="M0 70 L80 70"                   stroke="rgba(0,220,255,0.03)" strokeWidth="0.5" fill="none"/>
              <path d="M40 0 L40 70"                   stroke="rgba(0,220,255,0.03)" strokeWidth="0.5" fill="none"/>
              {/* Accent dots at vertices */}
              <circle cx="40" cy="0"  r="1.5" fill="rgba(0,245,255,0.12)"/>
              <circle cx="0"  cy="70" r="1.2" fill="rgba(0,245,255,0.09)"/>
              <circle cx="80" cy="70" r="1.2" fill="rgba(0,245,255,0.09)"/>
            </pattern>
            {/* Radial fade mask — mesh stronger at edges, fades at centre */}
            <radialGradient id="meshFade" cx="50%" cy="45%" r="55%">
              <stop offset="0%"   stopColor="black" stopOpacity="0.85"/>
              <stop offset="60%"  stopColor="black" stopOpacity="0.2"/>
              <stop offset="100%" stopColor="black" stopOpacity="0"/>
            </radialGradient>
            <mask id="centreFade">
              <rect width="100%" height="100%" fill="white"/>
              <rect width="100%" height="100%" fill="url(#meshFade)"/>
            </mask>
          </defs>
          <rect width="100%" height="100%" fill="url(#triMesh)" mask="url(#centreFade)"/>
        </svg>
      </div>

      {/* ── LAYER 2b: Dark gradient overlay ── */}
      <div className={styles.darkOverlay} aria-hidden="true" />


      {/* ── LAYER 4: Text content ── */}
      <div className={styles.inner}>

        <motion.h1
          className={styles.headline}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          Welcome to{' '}
          <em className={styles.headlineItalic}>Panoramiq</em>
          <br />
          Experience your space, virtually.
        </motion.h1>

        {/* Tech tagline */}
        <motion.p
          className={styles.tagline}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
        >
          India's leading 360° spatial capture studio.
        </motion.p>

        {/* ── Service cards — replace CTA position ── */}
        <motion.div
          className={styles.pillStrip}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.7 }}
        >
          {services.map((s) => (
            <div
              key={s.num}
              className={styles.pillItem}
              style={{ '--s-color': s.color }}
            >
              <span
                className={styles.pillAccent}
                style={{ background: 'rgba(255,255,255,0.70)' }}
              />
              {/* Icon container */}
              <span className={styles.pillIcon}>
                <s.Icon size={20} strokeWidth={1.6} style={{ color: '#ffffff' }} />
              </span>
              <span className={styles.pillName}>{s.shortTitle}</span>
            </div>
          ))}
        </motion.div>

      </div>

    </section>
  )
}
