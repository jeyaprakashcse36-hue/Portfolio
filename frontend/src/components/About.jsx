import { motion, useReducedMotion } from 'motion/react'
import { BrainCircuit, Code2, Workflow } from 'lucide-react'

const focusAreas = [
  {
    icon: Code2,
    title: 'Backend foundations',
    description:
      'Python-led development, APIs, and reliable services built around practical needs.',
  },
  {
    icon: Workflow,
    title: 'Thoughtful automation',
    description:
      'Reducing repetitive work with Python scripts and workflow automation.',
  },
  {
    icon: BrainCircuit,
    title: 'Applied AI',
    description:
      'Exploring retrieval-augmented generation and agent-based AI applications.',
  },
]

const sectionReveal = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

function About() {
  const prefersReducedMotion = useReducedMotion()
  const initial = prefersReducedMotion ? false : 'hidden'

  return (
    <section className="content-section about-section" id="about" aria-labelledby="about-title">
      <div className="section-container">
        <motion.div
          className="section-heading-row"
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionReveal}
        >
          <div>
            <p className="section-eyebrow"><span>01</span> About</p>
            <h2 className="section-title" id="about-title">
              Grounded in software.
              <br />
              <span>Curious about what&apos;s next.</span>
            </h2>
          </div>
          <p className="section-intro">
            A software engineer focused on dependable systems today and intelligent
            applications for tomorrow.
          </p>
        </motion.div>

        <div className="about-layout">
          <motion.div
            className="about-story panel-surface"
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={sectionReveal}
          >
            <div className="panel-overline">
              <span className="panel-overline-mark" />
              THE THROUGH-LINE
            </div>
            <p className="about-lead">
              I&apos;m Jeya, a Python developer at Tata Consultancy Services, working in
              application support, maintenance, and automation.
            </p>
            <p className="about-body">
              Alongside my day-to-day engineering work, I&apos;m growing into AI/ML and AI
              automation engineering—building my understanding of backend development,
              RAG applications, and agent-based systems.
            </p>
            <div className="about-signoff">
              <span className="signoff-rule" />
              <span>Reliable by design. Curious by default.</span>
            </div>
          </motion.div>

          <div className="about-focus-grid">
            {focusAreas.map(({ icon: Icon, title, description }, index) => (
              <motion.article
                className="focus-card panel-surface"
                key={title}
                initial={initial}
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.08 }}
                variants={sectionReveal}
              >
                <span className="focus-icon">
                  <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <span className="focus-index">0{index + 1}</span>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
