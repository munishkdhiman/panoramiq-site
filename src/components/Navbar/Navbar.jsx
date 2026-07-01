import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import styles from './Navbar.module.css'

const links = [
  { label: 'Services',   href: '#services-bridge' },
  { label: 'Industries', href: '#domain-showcase'  },
  { label: 'Work',       href: '#case-studies'     },
  { label: 'Process',    href: '#process'           },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* ── Left: Logo — icon + text ── */}
        <a href="#hero" className={styles.logo} onClick={e => go(e, '#hero')}>
          <img
            src="/images/panoramiq_icon.svg"
            alt=""
            className={styles.logoIcon}
          />
          <span className={styles.logoText}>
            <span className={styles.logoLight}>panora</span><span className={styles.logoBold}>miq</span>
          </span>
        </a>

        {/* ── Centre: Dark glass pill — links only, absolutely centred ── */}
        <div className={styles.linksPill}>
          <ul className={styles.links}>
            {links.map(l => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={styles.link}
                  onClick={e => go(e, l.href)}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Right: Ghost CTA + mobile burger ── */}
        <div className={styles.right}>
          <a
            href="#contact"
            className={styles.cta}
            onClick={e => go(e, '#contact')}
          >
            Start a Project →
          </a>
          <button
            className={styles.burger}
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.drawer}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                className={styles.drawerLink}
                onClick={e => go(e, l.href)}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                {l.label}
              </motion.a>
            ))}
            <a
              href="#contact"
              className={styles.drawerCta}
              onClick={e => go(e, '#contact')}
            >
              Start a Project →
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
