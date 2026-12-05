import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowUpRight,
  AudioLines,
  BellRing,
  CreditCard,
  FileText,
  Layers3,
} from 'lucide-react'

const projectsUrl = 'https://github.com/jeyaprakashcse36-hue?tab=repositories'

const projects = [
  {
    number: '01',
    title: 'AI Resume Assistant',
    type: 'DOCUMENT INTELLIGENCE',
    description:
      'A Python-based resume workflow exploring PDF processing, document extraction, and Gemini-powered analysis.',
    technologies: ['Python', 'Gemini API', 'PDF processing', 'Document extraction'],
    icon: FileText,
    visual: 'resume',
    status: 'PROJECT OVERVIEW',
  },
  {
    number: '02',
    title: 'SubLedger',
    type: 'BACKEND SYSTEMS',
    description:
      'A subscription and payment management system built around a structured API and relational data model.',
    technologies: ['FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Alembic'],
    icon: CreditCard,
    visual: 'ledger',
    status: 'PROJECT OVERVIEW',
  },
  {
    number: '03',
    title: 'PulseNotify',
    type: 'EVENT-DRIVEN SYSTEMS',
    description:
      'A notification system combining a Django REST API with Redis and PostgreSQL.',
    technologies: ['Django', 'Django REST Framework', 'Redis', 'PostgreSQL'],
    icon: BellRing,
    visual: 'pulse',
    status: 'PROJECT OVERVIEW',
  },
  {
    number: '04',
    title: 'AI Voice Portfolio Assistant',
    type: 'RETRIEVAL-AUGMENTED GENERATION',
    description:
      'A portfolio knowledge assistant backed by a FastAPI RAG service. The frontend is being developed; ElevenLabs voice integration is planned.',
    technologies: ['FastAPI', 'Gemini API', 'LangChain', 'PostgreSQL', 'pgvector'],
    icon: AudioLines,
    visual: 'voice',
    status: 'BACKEND IMPLEMENTED',
    planned: 'ElevenLabs integration planned',
  },
]

const waveHeights = [20, 34, 48, 28, 57, 35, 18, 42, 59, 26, 47, 33, 55, 22, 38, 60, 29, 46, 19]

const sectionReveal = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

function ProjectVisual({ icon: Icon, type }) {
  return (
    <div className={`project-visual project-visual-${type}`} aria-hidden="true">
      <div className="project-visual-grid" />
      {type === 'resume' && (
        <div className="visual-resume-sheet">
          <span className="visual-sheet-avatar" />
          <span className="visual-sheet-line visual-sheet-line-long" />
          <span className="visual-sheet-line" />
          <span className="visual-sheet-rule" />
          <span className="visual-sheet-line visual-sheet-line-short" />
          <span className="visual-sheet-line visual-sheet-line-long" />
          <span className="visual-sheet-line" />
        </div>
      )}
      {type === 'ledger' && (
        <div className="visual-ledger">
          <span className="visual-ledger-dot" />
          <span className="visual-ledger-row" />
          <span className="visual-ledger-row visual-ledger-row-mid" />
          <span className="visual-ledger-row" />
          <span className="visual-ledger-total" />
        </div>
      )}
      {type === 'pulse' && (
        <div className="visual-pulse">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      )}
      {type === 'voice' && (
        <div className="visual-wave">
          {Array.from({ length: 19 }, (_, index) => (
            <span
              key={index}
              style={{ '--wave-height': `${waveHeights[index]}px` }}
            />
          ))}
        </div>
      )}
      <div className="project-visual-icon">
        <Icon size={20} strokeWidth={1.6} />
      </div>
      <div className="project-visual-caption">
        <Layers3 size={12} />
        <span>PROJECT / {type.toUpperCase()}</span>
      </div>
    </div>
  )
}

function Projects() {
  const prefersReducedMotion = useReducedMotion()
  const initial = prefersReducedMotion ? false : 'hidden'

  return (
    <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="section-container">
        <motion.div
          className="section-heading-row"
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionReveal}
        >
          <div>
            <p className="section-eyebrow"><span>04</span> Selected projects</p>
            <h2 className="section-title" id="projects-title">
              Ideas, shaped
              <br />
              <span>into systems.</span>
            </h2>
          </div>
          <p className="section-intro">
            A selection of project work and concepts across backend development,
            automation, and applied AI. Links are shown only when provided.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map(({ icon, ...project }, index) => {
            const Icon = icon
            return (
              <motion.article
                className={`project-card panel-surface${project.visual === 'voice' ? ' project-card-featured' : ''}`}
                key={project.title}
                initial={initial}
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.07 }}
                variants={sectionReveal}
              >
                <ProjectVisual icon={Icon} type={project.visual} />
                <div className="project-card-content">
                  <div className="project-card-meta">
                    <span>{project.type}</span>
                    <span className={`project-status${project.status === 'BACKEND IMPLEMENTED' ? ' is-active' : ''}`}>
                      <span />
                      {project.status}
                    </span>
                  </div>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <ul className="project-tags" aria-label={`${project.title} technologies`}>
                    {project.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                  {project.planned && (
                    <p className="project-planned">{project.planned}</p>
                  )}
                  <div className="project-card-links">
                    <a
                      className="project-link"
                      href={projectsUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} on GitHub`}
                    >
                      GitHub <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                    <a
                      className="project-link"
                      href={projectsUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub repositories`}
                      title="Opens the GitHub repositories page"
                    >
                      Live demo <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects
