import { useEffect, useState } from 'react'
import About from './components/About.jsx'
import Certifications from './components/Certifications.jsx'
import Contact from './components/Contact.jsx'
import Chatbot from './components/Chatbot/Chatbot.jsx'
import Education from './components/Education.jsx'
import Experience from './components/Experience.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Navbar from './components/Navbar.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import './styles/sections.css'
import './styles/portfolio-sections.css'
import './styles/chatbot.css'

function App() {
  const [theme, setTheme] = useState(
    () => window.localStorage.getItem('portfolio-theme') ?? 'dark',
  )

  useEffect(() => {
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="portfolio-shell" data-theme={theme}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </div>
  )
}

export default App
