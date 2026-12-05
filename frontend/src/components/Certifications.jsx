import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Award, BadgeCheck, Sparkles } from 'lucide-react'

const certifications = [
  {
    icon: Sparkles,
    provider: 'Google Cloud',
    title: 'Accelerate Development with Antigravity',
    category: 'DEVELOPMENT',
  },
  {
    icon: BadgeCheck,
    provider: 'Gemini Enterprise',
    title: 'Certified Partner Specialist — Agent Development',
    category: 'AI AGENTS',
  },
]

const sectionReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
  },
}

function Certifications() {
  const prefersReducedMotion = useReducedMotion()
  const initial = prefersReducedMotion ? false : 'hidden'

  return (
    <section
      className="content-section credentials-section"
      id="certifications"
      aria-labelledby="certifications-title"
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
            <p className="section-eyebrow"><span>05</span> Certifications</p>
            <h2 className="section-title" id="certifications-title">
              Learning in
              <br />
              <span>public and practice.</span>
            </h2>
          </div>
          <p className="section-intro">
            Selected credentials. Visit Credly for verification and the profile’s
            current badge list.
          </p>
        </motion.div>

        <div className="credentials-layout">
          <div className="credential-grid">
            {certifications.map(({ icon: Icon, provider, title, category }, index) => (
              <motion.article
                className="credential-card panel-surface"
                key={title}
                initial={initial}
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.1 }}
                variants={sectionReveal}
              >
                <div className="credential-card-top">
                  <span className="credential-icon">
                    <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="credential-category">{category}</span>
                </div>
                <p className="credential-provider">{provider}</p>
                <h3>{title}</h3>
                <span className="credential-verified">
                  <Award size={13} aria-hidden="true" />
                  CREDENTIAL
                </span>
              </motion.article>
            ))}
          </div>

          <motion.a
            className="credly-card"
            href="https://www.credly.com/users/jeya-prakash.f54e4839"
            target="_blank"
            rel="noreferrer"
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={sectionReveal}
          >
            <span className="credly-orbit credly-orbit-outer" aria-hidden="true" />
            <span className="credly-orbit credly-orbit-inner" aria-hidden="true" />
            <span className="credly-mark"><Award size={21} aria-hidden="true" /></span>
            <span className="credly-card-copy">
              <span className="credly-kicker">CREDENTIALS, VERIFIED</span>
              <strong>View Credly profile</strong>
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </motion.a>
        </div>
      </div>
    </section>
  )
}

export default Certifications
