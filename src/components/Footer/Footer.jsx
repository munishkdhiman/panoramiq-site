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
            <div className={styles.logoMark}>
              <img
                src="/images/panoramiq_icon.svg"
                alt=""
                className={styles.logoIcon}
              />
              <span className={styles.logoText}>
                <span className={styles.logoLight}>panora</span><span className={styles.logoBold}>miq</span>
              </span>
            </div>
            <p className={styles.tagline}>
              Spatial capture technology for healthcare, industry, and the built world.
            </p>
            {/* Industry pills */}
            <div className={styles.industryPills}>
              {industries.map(i => (
                <span key={i} className={styles.pill}>{i}</span>
              ))}
            </div>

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
