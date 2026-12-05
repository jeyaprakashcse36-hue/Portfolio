import { motion, useReducedMotion } from 'motion/react'
import { BrainCircuit, Code2, Database, Server, Workflow } from 'lucide-react'

const skillGroups = [
  {
    title: 'Programming',
    icon: Code2,
    skills: ['Python', 'SQL', 'JavaScript'],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: ['Django', 'Django REST Framework', 'FastAPI'],
  },
  {
    title: 'AI / ML',
    icon: BrainCircuit,
    skills: ['LangChain', 'Gemini API', 'RAG', 'Google ADK', 'Pandas', 'NumPy', 'Scikit-learn'],
  },
  {
    title: 'Automation',
    icon: Workflow,
    skills: ['Power Automate', 'Python Automation', 'AI Agents'],
  },
  {
    title: 'Data & Tools',
    icon: Database,
    skills: ['PostgreSQL', 'pgvector', 'Redis', 'Git', 'Docker'],
  },
]

const sectionReveal = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

function Skills() {
  const prefersReducedMotion = useReducedMotion()
  const initial = prefersReducedMotion ? false : 'hidden'

  return (
    <section className="content-section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="section-container">
        <motion.div
          className="section-heading-row"
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionReveal}
        >
          <div>
            <p className="section-eyebrow"><span>02</span> Technical toolkit</p>
            <h2 className="section-title" id="skills-title">
              Tools for building
              <br />
              <span>useful things.</span>
            </h2>
          </div>
          <p className="section-intro">
            A growing toolkit across software engineering, applied AI, and automation.
            Grouped by where each tool fits—not by an invented score.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillGroups.map(({ title, icon: Icon, skills }, index) => (
            <motion.article
              className={`skill-card panel-surface${title === 'AI / ML' ? ' skill-card-featured' : ''}`}
              key={title}
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.07 }}
              variants={sectionReveal}
            >
              <div className="skill-card-topline">
                <span className="skill-icon">
                  <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="skill-index">0{index + 1} / 05</span>
              </div>
              <h3>{title}</h3>
              <ul className="skill-tags" aria-label={`${title} skills`}>
                {skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
