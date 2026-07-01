import { motion } from 'framer-motion'
import styles from './WhyUs.module.css'

const paragraphs = [
  {
    id: 'who',
    text: 'Panoramiq is a spatial capture studio by Gesture Research, India\'s leading 360° documentation company. We create navigable digital environments from physical spaces — hospital wards, factory floors, heritage monuments, and luxury showrooms — and deliver them as a single link that works on any device, anywhere in the world.',
  },
  {
    id: 'what',
    text: 'We combine professional-grade 360° camera rigs with precision 3D scanning to produce output that is both visually immersive and technically accurate. Our environments are used for patient orientation in healthcare, remote procurement in manufacturing, international property sales, government heritage preservation, and product discovery in retail — all delivered within 14 days of your survey date.',
  },
  {
    id: 'where',
    text: 'With on-ground teams across India and the UAE, we serve clients in two of the world\'s fastest-growing markets for spatial technology. From our studios in Gurgaon to our operations hub in Dubai, every project is managed directly — no agency hand-off, no outsourcing, no compromise on quality.',
  },
  {
    id: 'how',
    text: 'Every engagement begins with a fixed price, a fixed scope, and a fixed delivery date. You receive an itemised quote within 24 hours of your enquiry, a dedicated project contact from survey to go-live, and 30 days of post-launch support — included in every project, at no extra cost.',
  },
]

export default function WhyUs() {
  return (
    <section className={`section ${styles.section}`} id="about">
      <div className="container">
        <div className={styles.layout}>

          {/* ── LEFT: Heading ── */}
          <motion.div
            className={styles.left}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="t-label section-label">About Us</p>
            <h2 className={`t-lg ${styles.title}`}>
              About<br />
              <em className={styles.titleItalic}>Panoramiq.</em>
            </h2>
            <p className={`t-body-sm ${styles.tagline}`}>
              Spatial capture for the world's most ambitious spaces.
            </p>

            {/* Decorative teal rule */}
            <div className={styles.rule} />


            {/* Stats grid — replace Est. 2019 with real proof */}
            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statNum}>120<span className={styles.statPlus}>+</span></span>
                <span className={styles.statLabel}>Projects Delivered</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>5M<span className={styles.statPlus}>+</span></span>
                <span className={styles.statLabel}>Sq Ft Scanned</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>5</span>
                <span className={styles.statLabel}>Industries Served</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNum}>2</span>
                <span className={styles.statLabel}>Markets — India & UAE</span>
              </div>
            </div>

            <p className={styles.entity}>Gesture Research Pvt. Ltd.</p>

          </motion.div>

          {/* ── RIGHT: Paragraphs ── */}
          <div className={styles.body}>
            {paragraphs.map((p, i) => (
              <motion.p
                key={p.id}
                className={`t-body ${styles.para}`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {p.text}
              </motion.p>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
