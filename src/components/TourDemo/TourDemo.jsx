import { useEffect, useRef, useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Stethoscope, Factory, Building2, Landmark, ShoppingBag,
  Maximize2, RotateCcw, MousePointer2, ChevronLeft, ChevronRight
} from 'lucide-react'
import styles from './TourDemo.module.css'

const domains = [
  {
    id: 'healthcare',
    icon: Stethoscope,
    label: 'Healthcare',
    desc: 'Hospital ward · ICU · Consultation',
    pano: '/images/img360_1.png',
    color: '#00B4D8',
    hotspots: [
      { pitch: 2,  yaw: -20,  type: 'info', text: 'Reception & Lobby — embed appointment booking or WhatsApp CTAs', cssClass: 'pnlm-custom-hotspot' },
      { pitch: -3, yaw: 80,   type: 'info', text: 'Patient ward — add equipment specs & floor plans', cssClass: 'pnlm-custom-hotspot' },
      { pitch: 8,  yaw: 160,  type: 'info', text: 'Surgical suite — live OT streaming available', cssClass: 'pnlm-custom-hotspot' },
    ],
  },
  {
    id: 'manufacturing',
    icon: Factory,
    label: 'Manufacturing',
    desc: 'Factory floor · Production line · Warehouses',
    pano: '/images/pano_manufacturing.png',
    color: '#F97316',
    hotspots: [
      { pitch: 2,  yaw: 0,    type: 'info', text: 'Assembly line — embed machinery specs & maintenance records', cssClass: 'pnlm-custom-hotspot' },
      { pitch: -5, yaw: 100,  type: 'info', text: 'Quality control station — link inspection reports', cssClass: 'pnlm-custom-hotspot' },
      { pitch: 6,  yaw: -120, type: 'info', text: 'Storage bay — real-time inventory integration', cssClass: 'pnlm-custom-hotspot' },
    ],
  },
  {
    id: 'realestate',
    icon: Building2,
    label: 'Real Estate',
    desc: 'Penthouse · Villa · Off-plan property',
    pano: '/images/pano_realestate.png',
    color: '#8B5CF6',
    hotspots: [
      { pitch: 3,  yaw: -30,  type: 'info', text: 'Living area — click to view floor plan & pricing', cssClass: 'pnlm-custom-hotspot' },
      { pitch: -4, yaw: 90,   type: 'info', text: 'Master suite — embed video walkthrough & enquiry form', cssClass: 'pnlm-custom-hotspot' },
      { pitch: 5,  yaw: 170,  type: 'info', text: 'City view — link to WhatsApp for instant enquiry', cssClass: 'pnlm-custom-hotspot' },
    ],
  },
  {
    id: 'public',
    icon: Landmark,
    label: 'Public Sector',
    desc: 'Smart city · Government buildings',
    pano: '/images/pano_publicsector.png',
    color: '#059669',
    hotspots: [
      { pitch: 4,  yaw: -10,  type: 'info', text: 'Main hall — AI trip planner hotspot integration', cssClass: 'pnlm-custom-hotspot' },
      { pitch: -2, yaw: 110,  type: 'info', text: 'Exhibition zone — embed real-time city data feeds', cssClass: 'pnlm-custom-hotspot' },
      { pitch: 7,  yaw: 150,  type: 'info', text: 'Freezone showcase — avatar collaboration rooms available', cssClass: 'pnlm-custom-hotspot' },
    ],
  },
  {
    id: 'showrooms',
    icon: ShoppingBag,
    label: 'Showrooms',
    desc: 'Retail · Kitchen · Luxury appliances',
    pano: '/images/pano_showrooms.png',
    color: '#FFAD00',
    hotspots: [
      { pitch: 0,  yaw: 20,   type: 'info', text: 'Product display — click for specs, pricing & purchase link', cssClass: 'pnlm-custom-hotspot' },
      { pitch: -6, yaw: -60,  type: 'info', text: 'Feature zone — embed demo video & comparison tool', cssClass: 'pnlm-custom-hotspot' },
      { pitch: 5,  yaw: 140,  type: 'info', text: 'Consultation area — book a visit or start a chat', cssClass: 'pnlm-custom-hotspot' },
    ],
  },
]

export default function TourDemo() {
  const viewerRef    = useRef(null)
  const pannellumRef = useRef(null)
  const [active,  setActive]  = useState(0)
  const [loaded,  setLoaded]  = useState(false)
  const [loading, setLoading] = useState(false)
  const [started, setStarted] = useState(false)

  const d = domains[active]

  const buildViewer = useCallback((idx) => {
    const dom = domains[idx]
    try { pannellumRef.current?.destroy?.() } catch {}
    pannellumRef.current = null
    if (!viewerRef.current) return
    pannellumRef.current = window.pannellum.viewer(viewerRef.current, {
      type:               'equirectangular',
      panorama:           dom.pano,
      autoLoad:           true,
      autoRotate:         -1.2,
      compass:            false,
      showZoomCtrl:       false,
      showFullscreenCtrl: false,
      mouseZoom:          true,
      hfov:               100,
      pitch:              0,
      yaw:                0,
      hotSpots:           dom.hotspots,
    })
    setLoaded(true)
    setLoading(false)
    setStarted(true)
  }, [])

  const initViewer = useCallback((idx = active) => {
    if (!viewerRef.current) return
    setLoading(true)
    if (!document.querySelector('#pannellum-css')) {
      const link = document.createElement('link')
      link.id   = 'pannellum-css'
      link.rel  = 'stylesheet'
      link.href = 'https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css'
      document.head.appendChild(link)
    }
    const doInit = () => buildViewer(idx)
    const existing = document.querySelector('#pannellum-js')
    if (existing) {
      if (window.pannellum) doInit()
      else existing.addEventListener('load', doInit)
    } else {
      const script = document.createElement('script')
      script.id    = 'pannellum-js'
      script.src   = 'https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js'
      script.onload = doInit
      document.head.appendChild(script)
    }
  }, [active, buildViewer])

  const switchTo = useCallback((idx) => {
    setActive(idx)
    if (started) {
      setLoaded(false)
      setLoading(true)
      if (window.pannellum) buildViewer(idx)
    }
  }, [started, buildViewer])

  const go = useCallback((dir) => {
    switchTo((active + dir + domains.length) % domains.length)
  }, [active, switchTo])

  const resetView    = () => { pannellumRef.current?.setYaw(0); pannellumRef.current?.setPitch(0) }
  const goFullscreen = () => viewerRef.current?.requestFullscreen?.()

  useEffect(() => {
    return () => { try { pannellumRef.current?.destroy?.() } catch {} }
  }, [])

  return (
    <section className={`section ${styles.section}`} id="tour-demo">
      <div className="container">
        <div className={styles.layout}>

          {/* ── LEFT: Sticky heading + output detail ── */}
          <motion.div
            className={styles.left}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="t-label section-label">The Product</p>
            <h2 className={`t-lg ${styles.title}`}>
              What you<br />
              will
              <em className={styles.titleItalic}> receive.</em>
            </h2>
            <p className={`t-body-sm ${styles.sub}`}>
              Every Panoramiq project is delivered as a fully navigable
              digital environment — not a video, not a slideshow.
              Your clients drag, explore and zoom in real time,
              from any device, with zero friction.
            </p>

            <div className={styles.rule} />


            <p className={`t-body-sm ${styles.sub}`}>
              Inside every environment we embed clickable hotspots —
              product specs, floor plans, WhatsApp CTAs or booking
              forms — placed exactly where your client is looking.
              Delivered as one link. No app, no plugin, no login.
            </p>

          </motion.div>

          {/* ── RIGHT: viewer + HUD below ── */}
          <div className={styles.rightCol}>

          <motion.div
            className={styles.viewerCard}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className={styles.viewerWrap}>

              {/* Cover / launch screen */}
              {!started && (
                <div className={styles.cover} onClick={() => initViewer(active)}>
                  <img src={d.pano} alt={`${d.label} 360° tour`} className={styles.coverImg} />
                  <div className={styles.coverDim} />

                  {/* Domain badge */}
                  <div className={styles.coverBadge} style={{ borderColor: `${d.color}60`, color: d.color }}>
                    <d.icon size={13} strokeWidth={1.5} />
                    <span>{d.label}</span>
                    <span className={styles.coverBadgeDot} style={{ background: d.color }} />
                    <span className={styles.coverBadgeDesc}>{d.desc}</span>
                  </div>

                  {/* Counter */}
                  <div className={styles.coverCounter}>
                    <span style={{ color: d.color }}>{String(active + 1).padStart(2, '0')}</span>
                    <span className={styles.coverCounterSep}>/</span>
                    <span>{String(domains.length).padStart(2, '0')}</span>
                  </div>

                  {/* Play button */}
                  <div className={styles.coverContent}>
                    <div className={styles.playRing}>
                      <div className={styles.playRingPulse} style={{ borderColor: `${d.color}60` }} />
                      <button
                        className={styles.playBtn}
                        style={{ boxShadow: `0 0 40px ${d.color}30` }}
                        disabled={loading}
                        aria-label="Launch 360° Tour"
                      >
                        {loading
                          ? <div className={styles.spinner} />
                          : <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                              <circle cx="12" cy="12" r="10.5" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
                              <path d="M10 8l6 4-6 4V8z" fill="white" />
                            </svg>
                        }
                      </button>
                    </div>
                    <p className={styles.launchLabel}>{loading ? 'Loading…' : 'Drag to explore 360°'}</p>
                    <p className={styles.launchSub}>Click &amp; drag · Scroll to zoom · Any device</p>
                  </div>
                </div>
              )}

              {/* Loading overlay */}
              <AnimatePresence>
                {loading && started && (
                  <motion.div
                    className={styles.switchOverlay}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className={styles.spinner} />
                    <p className={styles.switchLabel} style={{ color: d.color }}>{d.label}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Pannellum container */}
              <div
                id="tour-viewer-container"
                ref={viewerRef}
                className={`${styles.viewer} ${started ? styles.viewerOn : ''}`}
              />

              {/* Nav arrows — removed from sides, moved to bottom HUD below */}


              {/* Controls bar */}
              {loaded && (
                <div className={styles.ctrlBar}>
                  <span className={styles.ctrlHint}>
                    <MousePointer2 size={11} strokeWidth={1.5} />
                    Drag to explore · Scroll to zoom
                  </span>
                  <div className={styles.ctrlBtns}>
                    <button className={styles.ctrlBtn} onClick={resetView} title="Reset view"><RotateCcw size={13} strokeWidth={1.5} /></button>
                    <button className={styles.ctrlBtn} onClick={goFullscreen} title="Fullscreen"><Maximize2 size={13} strokeWidth={1.5} /></button>
                  </div>
                </div>
              )}

            </div>{/* end viewerWrap */}

          </motion.div>{/* end viewerCard — HUD is a sibling, NOT a child */}

          {/* ── Navigation row — outside the card, below the image ── */}
          <div className={styles.bottomHud}>
            <button
              className={styles.hudArrow}
              onClick={() => go(-1)}
              aria-label="Previous domain"
            >
              <ChevronLeft size={18} strokeWidth={1.5} />
            </button>

            <div className={styles.dots}>
              {domains.map((dom, i) => (
                <button
                  key={dom.id}
                  className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
                  style={i === active ? { background: dom.color, boxShadow: `0 0 8px ${dom.color}` } : {}}
                  onClick={() => switchTo(i)}
                  aria-label={dom.label}
                />
              ))}
            </div>

            <button
              className={styles.hudArrow}
              onClick={() => go(1)}
              aria-label="Next domain"
            >
              <ChevronRight size={18} strokeWidth={1.5} />
            </button>
          </div>

          </div>{/* end rightCol */}

        </div>
      </div>
    </section>
  )
}
