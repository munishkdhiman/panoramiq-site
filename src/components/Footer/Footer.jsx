import styles from './Footer.module.css'

const explore = [
  { label: 'Services',     href: '#services-bridge' },
  { label: 'Industries',   href: '#domain-showcase' },
  { label: 'Live Demo',    href: '#tour-demo' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Process',      href: '#process' },
  { label: 'Get a Quote',  href: '#contact' },
]

const services = [
  '360° Virtual Tours',
  '3D Spatial Scanning',
  'Digital Twins',
  'VR Metaverse Collaboration',
  'Hotspot & CTA Integration',
  'LiDAR Point Cloud Export',
]

const industries = [
  'Healthcare',
  'Manufacturing',
  'Real Estate',
  'Public Sector',
  'Showrooms',
]

export default function Footer() {
  const year = new Date().getFullYear()
  const go = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className={styles.footer}>
      <div className="container">

        {/* ── Top grid ── */}
        <div className={styles.top}>

          {/* Brand column */}
          <div className={styles.brand}>
            <img
              src="/images/panoramiq_logo_light.png"
              alt="Panoramiq by Gesture Research"
              className={styles.logoMark}
            />
            <p className={styles.tagline}>
              Spatial capture technology for healthcare, industry, and the built world.
            </p>
            {/* Industry pills */}
            <div className={styles.industryPills}>
              {industries.map(i => (
                <span key={i} className={styles.pill}>{i}</span>
              ))}
            </div>
            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank" rel="noopener noreferrer"
              className={styles.linkedin}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </a>
          </div>

          {/* Explore column */}
          <nav aria-label="Footer navigation">
            <p className={styles.colHead}>Explore</p>
            <ul className={styles.linkList}>
              {explore.map(l => (
                <li key={l.href}>
                  <a href={l.href} className={styles.link} onClick={e => go(e, l.href)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services column */}
          <div>
            <p className={styles.colHead}>Services</p>
            <ul className={styles.linkList}>
              {services.map(s => (
                <li key={s} className={styles.serviceItem}>{s}</li>
              ))}
            </ul>
          </div>

        </div>

        {/* ── Bottom bar ── */}
        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {year} Panoramiq · Gesture Research Pvt. Ltd. All rights reserved.
          </p>
          <p className={styles.note}>
            India · UAE · International
          </p>
        </div>

      </div>
    </footer>
  )
}
