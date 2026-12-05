import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowUpRight,
  Check,
  CodeXml,
  Mail,
  MessageSquareText,
  Send,
  BriefcaseBusiness,
} from 'lucide-react'
import { contactEmail, profileLinks } from '../data/profile.js'

const sectionReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
  },
}

function Contact() {
  const [formMessage, setFormMessage] = useState('')
  const [mailDraft, setMailDraft] = useState('')
  const prefersReducedMotion = useReducedMotion()
  const initial = prefersReducedMotion ? false : 'hidden'

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const sender = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${sender})`)
    setMailDraft(`mailto:${contactEmail}?subject=${subject}&body=${body}`)
    setFormMessage('Email draft ready. Open it in your mail app and send when you are ready.')
  }

  return (
    <section className="content-section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="section-container">
        <motion.div
          className="section-heading-row"
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionReveal}
        >
          <div>
            <p className="section-eyebrow"><span>07</span> Contact</p>
            <h2 className="section-title" id="contact-title">
              Have something
              <br />
              <span>interesting in mind?</span>
            </h2>
          </div>
          <p className="section-intro">
            Open to conversations about Python development, applied AI, and automation.
          </p>
        </motion.div>

        <div className="contact-layout">
          <motion.div
            className="contact-info panel-surface"
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionReveal}
          >
            <span className="contact-sparkle"><MessageSquareText size={19} aria-hidden="true" /></span>
            <p className="contact-kicker">START A CONVERSATION</p>
            <h3>Good work starts with a good question.</h3>
            <p className="contact-info-copy">
              Reach out about a project, an opportunity, or an idea you&apos;re
              exploring.
            </p>
            <div className="contact-detail-row">
              <span className="contact-detail-icon"><Mail size={15} aria-hidden="true" /></span>
              <span>
                <span className="contact-detail-label">EMAIL</span>
                <a className="contact-email" href={`mailto:${contactEmail}`}>
                  {contactEmail}
                </a>
              </span>
            </div>
            <div className="contact-social-links" aria-label="Social profiles">
              <a href={profileLinks.linkedin} target="_blank" rel="noreferrer">
                <BriefcaseBusiness size={14} aria-hidden="true" />
                LinkedIn
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
              <a href={profileLinks.github} target="_blank" rel="noreferrer">
                <CodeXml size={14} aria-hidden="true" />
                GitHub
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
            <a
              className="contact-credly-link"
              href={profileLinks.credly}
              target="_blank"
              rel="noreferrer"
            >
              Verify credentials on Credly <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.form
            className="contact-form panel-surface"
            onSubmit={handleSubmit}
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.1 }}
            variants={sectionReveal}
          >
            <div className="contact-form-heading">
              <div>
                <p className="panel-overline">SEND A NOTE</p>
                <h3>Tell me what you&apos;re building.</h3>
              </div>
              <span className="contact-form-icon"><Send size={16} aria-hidden="true" /></span>
            </div>
            <label>
              <span>Your name</span>
              <input name="name" type="text" placeholder="How should I address you?" required />
            </label>
            <label>
              <span>Your email</span>
              <input name="email" type="email" placeholder="you@example.com" required />
            </label>
            <label>
              <span>Message</span>
              <textarea name="message" rows="3" placeholder="A little about what you have in mind..." required />
            </label>
            <button className="contact-submit" type="submit">
              Send message <ArrowUpRight size={15} aria-hidden="true" />
            </button>
            <p className="contact-form-note">
              Submitting prepares a draft in your email app; you still need to send it.
            </p>
            {formMessage && (
              <p className="contact-form-status" role="status">
                <Check size={14} aria-hidden="true" />
                {formMessage}
              </p>
            )}
            {mailDraft && (
              <a className="contact-email-draft" href={mailDraft}>
                Open email draft <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact
