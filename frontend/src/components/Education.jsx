import { motion, useReducedMotion } from 'motion/react'
import { BookOpen, GraduationCap, ScrollText } from 'lucide-react'

const sectionReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
  },
}

function Education() {
  const prefersReducedMotion = useReducedMotion()
  const initial = prefersReducedMotion ? false : 'hidden'

  return (
    <section
      className="content-section education-section"
      id="education"
      aria-labelledby="education-title"
    >
      <div className="section-container">
        <motion.div
          className="section-heading-row"
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionReveal}
        >
          <div>
            <p className="section-eyebrow"><span>06</span> Education & research</p>
            <h2 className="section-title" id="education-title">
              A strong foundation.
              <br />
              <span>Room to explore.</span>
            </h2>
          </div>
          <p className="section-intro">
            Computer science foundations, paired with a continuing interest in
            intelligent systems and practical engineering.
          </p>
        </motion.div>

        <div className="education-grid">
          <motion.article
            className="education-card panel-surface"
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionReveal}
          >
            <div className="education-card-top">
              <span className="education-icon"><GraduationCap size={20} aria-hidden="true" /></span>
              <span className="education-date">CLASS OF 2024</span>
            </div>
            <p className="education-kicker">UNDERGRADUATE</p>
            <h3>B.E. / B.Tech</h3>
            <p className="education-degree">Computer Science and Engineering</p>
            <p className="education-institution">Sri Sairam Engineering College</p>
            <div className="education-score">
              <span>CGPA</span>
              <strong>8.39</strong>
              <span className="score-out-of">/ 10</span>
            </div>
          </motion.article>

          <motion.article
            className="publication-card panel-surface"
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.1 }}
            variants={sectionReveal}
          >
            <div className="education-card-top">
              <span className="education-icon publication-icon"><ScrollText size={19} aria-hidden="true" /></span>
              <span className="publication-count">02</span>
            </div>
            <p className="education-kicker">RESEARCH & PUBLICATIONS</p>
            <h3>IEEE publications</h3>
            <p className="publication-copy">
              Two publications. Citation details will be added once titles, authors,
              and publication links have been verified.
            </p>
            <div className="publication-placeholder">
              <BookOpen size={15} aria-hidden="true" />
              <span>CITATION DETAILS TO BE VERIFIED</span>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}

export default Education
