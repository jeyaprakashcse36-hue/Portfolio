import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CodeXml,
  Sparkles,
} from 'lucide-react'
import { profileLinks } from '../data/profile.js'

const statistics = [
  { value: '2.3+', label: 'Years experience' },
  { value: '02', label: 'IEEE publications' },
  { value: '08+', label: 'Certifications' },
  { value: '8.39', label: 'CGPA' },
]

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const entrance = prefersReducedMotion ? false : 'hidden'
  const pointerFrame = useRef(0)

  function updatePointerGlow(event) {
    if (event.pointerType !== 'mouse' || prefersReducedMotion) return

    const target = event.currentTarget
    const clientX = event.clientX
    const clientY = event.clientY

    cancelAnimationFrame(pointerFrame.current)
    pointerFrame.current = requestAnimationFrame(() => {
      const bounds = target.getBoundingClientRect()
      target.style.setProperty('--pointer-x', `${clientX - bounds.left}px`)
      target.style.setProperty('--pointer-y', `${clientY - bounds.top}px`)
    })
  }

  useEffect(() => () => cancelAnimationFrame(pointerFrame.current), [])

  return (
    <section
      className="hero-section"
      id="top"
      aria-labelledby="hero-title"
      onPointerMove={updatePointerGlow}
    >
        <div className="hero-backdrop" aria-hidden="true">
          <div className="hero-grid-pattern" />
          <div className="hero-glow hero-glow-blue" />
          <div className="hero-glow hero-glow-violet" />
          <span className="hero-star hero-star-one" />
          <span className="hero-star hero-star-two" />
          <span className="hero-star hero-star-three" />
        </div>

        <div className="hero-content page-container">
          <div className="hero-copy">
            <motion.div
              className="eyebrow"
              initial={entrance}
              animate="visible"
              variants={reveal}
            >
              <span className="status-dot" />
              Building at the intersection of Python & AI
            </motion.div>

            <motion.h1
              id="hero-title"
              className="hero-title"
              initial={entrance}
              animate="visible"
              transition={{ delay: 0.08 }}
              variants={reveal}
            >
              JEYA
              <br />
              PRAKASH <span className="hero-title-accent">B.</span>
            </motion.h1>

            <motion.p
              className="hero-subtitle"
              initial={entrance}
              animate="visible"
              transition={{ delay: 0.16 }}
              variants={reveal}
            >
              Python Developer <span>/</span> AI/ML Engineer <span>/</span> AI Automation Enthusiast
            </motion.p>

            <motion.p
              className="hero-description"
              initial={entrance}
              animate="visible"
              transition={{ delay: 0.24 }}
              variants={reveal}
            >
              Building intelligent applications, AI-powered automation systems, and scalable
              backend solutions.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={entrance}
              animate="visible"
              transition={{ delay: 0.32 }}
              variants={reveal}
            >
              <a className="button button-primary" href="#projects">
                View projects <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a className="button button-secondary" href="#contact">
                Contact me <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                className="button button-resume"
                href="/resume/Jeya_Prakash_Resume.pdf"
                download="Jeya_Prakash_Resume.pdf"
              >
                Download resume <ArrowDown size={16} aria-hidden="true" />
              </a>
            </motion.div>

            <motion.div
              className="hero-socials"
              initial={entrance}
              animate="visible"
              transition={{ delay: 0.4 }}
              variants={reveal}
              aria-label="Social profiles"
            >
              <a className="social-link" href={profileLinks.credly} target="_blank" rel="noreferrer">
                <Sparkles size={15} aria-hidden="true" />
                Credly <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a className="social-link" href={profileLinks.github} target="_blank" rel="noreferrer">
                <CodeXml size={15} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a className="social-link" href={profileLinks.linkedin} target="_blank" rel="noreferrer">
                <BriefcaseBusiness size={15} aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          <motion.div
            className="hero-art"
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="orbit orbit-outer">
              <span className="orbit-node orbit-node-cyan" />
              <span className="orbit-node orbit-node-violet" />
            </div>
            <div className="orbit orbit-inner">
              <span className="orbit-node orbit-node-blue" />
            </div>
            <div className="hero-portrait-frame">
              <img
                src={`${import.meta.env.BASE_URL}images/jeya-prakash.jpg`}
                alt=""
                width="960"
                height="640"
                fetchPriority="high"
                decoding="async"
              />
              <span>JEYA PRAKASH B</span>
            </div>
            <div className="orbit-label orbit-label-top">
              <span className="label-indicator" />
              <span>INTELLIGENCE, ENGINEERED</span>
            </div>
            <div className="orbit-label orbit-label-bottom">
              <ArrowDownRight size={14} />
              <span>PYTHON&nbsp; · &nbsp;RAG&nbsp; · &nbsp;AUTOMATION</span>
            </div>
            <div className="art-coordinate">13°00&apos;N&nbsp; 80°13&apos;E</div>
          </motion.div>
        </div>

        <motion.div
          className="hero-footer page-container"
          initial={entrance}
          animate="visible"
          transition={{ delay: 0.48 }}
          variants={reveal}
        >
          <div className="hero-statistics" aria-label="Career highlights">
            {statistics.map((statistic) => (
              <div className="statistic" key={statistic.label}>
                <span className="statistic-value">{statistic.value}</span>
                <span className="statistic-label">{statistic.label}</span>
              </div>
            ))}
          </div>
          <a className="scroll-cue" href="#about">
            <span>Scroll to explore</span>
            <span className="scroll-cue-icon">
              <ArrowDown size={14} aria-hidden="true" />
            </span>
          </a>
        </motion.div>
    </section>
  )
}

export default Hero
