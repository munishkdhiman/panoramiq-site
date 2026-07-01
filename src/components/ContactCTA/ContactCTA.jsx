import { motion } from 'framer-motion'
import { Mail, ArrowRight } from 'lucide-react'
import styles from './ContactCTA.module.css'

const nextSteps = [
  { num: '01', label: 'We reply within 24 hours' },
  { num: '02', label: 'Fixed-price quote sent' },
  { num: '03', label: 'Project starts on agreed date' },
]

export default function ContactCTA() {
  return (
    <section className={styles.section} id="contact">
      {/* Ambient orbs */}
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />
      <div className={styles.gridLines} aria-hidden="true" />

      <div className="container">
        <div className={styles.layout}>

          {/* ── LEFT: Headline + steps ── */}
          <motion.div
            className={styles.left}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <div className={styles.headlineWrap}>
              <p className={styles.eyebrow}>Start a Project</p>
              <h2 className={styles.headline}>
                Your space.<br />
                The world.<br />
                <em className={styles.headlineItalic}>One conversation.</em>
              </h2>
            </div>

            <p className={styles.sub}>
              Tell us what you're working on. We'll tell you exactly
              what's possible — and what it costs — within 24 hours.
            </p>

            {/* What happens next */}
            <div className={styles.steps}>
              {nextSteps.map((s, i) => (
                <motion.div
                  key={s.num}
                  className={styles.step}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                >
                  <span className={styles.stepNum}>{s.num}</span>
                  <span className={styles.stepLabel}>{s.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT: Contact info only ── */}
          <motion.div
            className={styles.contactsWrap}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className={styles.contactsTitle}>Reach us directly</p>

            {/* Email */}
            <a href="mailto:Info@gestureresearch.com" className={styles.contactCard}>
              <div className={styles.contactIcon}>
                <Mail size={18} strokeWidth={1.5} />
              </div>
              <div>
                <p className={styles.contactType}>Email</p>
                <p className={styles.contactVal}>Info@gestureresearch.com</p>
              </div>
              <ArrowRight size={14} strokeWidth={1.5} className={styles.contactArrow} />
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919990322337"
              target="_blank" rel="noopener noreferrer"
              className={styles.contactCard}
            >
              <div className={styles.contactIcon} style={{ borderColor: '#25D36640', color: '#25D366' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#25D366">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <div>
                <p className={styles.contactType}>WhatsApp</p>
                <p className={styles.contactVal}>+91 99903 22337</p>
              </div>
              <ArrowRight size={14} strokeWidth={1.5} className={styles.contactArrow} />
            </a>

            {/* Phone */}
            <a href="tel:+919990322337" className={styles.contactCard}>
              <div className={styles.contactIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
                </svg>
              </div>
              <div>
                <p className={styles.contactType}>Phone</p>
                <p className={styles.contactVal}>+91 99903 22337</p>
              </div>
              <ArrowRight size={14} strokeWidth={1.5} className={styles.contactArrow} />
            </a>

            {/* Office */}
            <div className={styles.contactCard} style={{ cursor: 'default' }}>
              <div className={styles.contactIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div>
                <p className={styles.contactType}>Offices</p>
                <p className={styles.contactVal}>Gurgaon, India · Dubai, UAE</p>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  )
}
