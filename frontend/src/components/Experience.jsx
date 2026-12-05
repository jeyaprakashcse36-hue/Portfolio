import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, BriefcaseBusiness, Check } from 'lucide-react'

const focusAreas = [
  'Application support and maintenance',
  'Legacy application domain',
  'Python automation scripts',
  'Process automation and operational improvements',
]

const sectionReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

function Experience() {
  const prefersReducedMotion = useReducedMotion()
  const initial = prefersReducedMotion ? false : 'hidden'

  return (
    <section
      className="content-section experience-section"
      id="experience"
      aria-labelledby="experience-title"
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
            <p className="section-eyebrow"><span>03</span> Experience</p>
            <h2 className="section-title" id="experience-title">
              Practical engineering.
              <br />
              <span>Continuous improvement.</span>
            </h2>
          </div>
          <p className="section-intro">
            Supporting business-critical applications while finding thoughtful ways
            to make everyday work more reliable.
          </p>
        </motion.div>

        <motion.div
          className="experience-entry"
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionReveal}
        >
          <div className="experience-rail">
            <span className="experience-rail-node" />
            <span className="experience-rail-line" />
          </div>

          <div className="experience-content panel-surface">
            <div className="experience-company">
              <span className="experience-company-icon">
                <BriefcaseBusiness size={19} aria-hidden="true" />
              </span>
              <div>
                <p className="experience-kicker">CURRENT ROLE</p>
                <h3>Tata Consultancy Services</h3>
                <p className="experience-role">Software Engineer</p>
              </div>
              <span className="experience-duration">2.3+ YEARS</span>
            </div>

            <div className="experience-detail">
              <div className="experience-summary">
                <p>
                  Working across application support and maintenance, with a focus on
                  Python scripting and process automation in a legacy application domain.
                </p>
                <span className="experience-domain">
                  APPLICATION SUPPORT <span>·</span> AUTOMATION
                </span>
              </div>
              <div className="experience-focus">
                <p className="panel-overline">AREAS OF FOCUS</p>
                <ul>
                  {focusAreas.map((area) => (
                    <li key={area}>
                      <Check size={15} aria-hidden="true" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <a className="experience-more" href="#contact">
              Interested in the work? <span>Let&apos;s connect</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
