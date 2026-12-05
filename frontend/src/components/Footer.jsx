import { ArrowUpRight, Sparkles } from 'lucide-react'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <a className="footer-brand" href="#top">
          <span className="footer-mark"><Sparkles size={15} aria-hidden="true" /></span>
          <span>JEYA PRAKASH B</span>
        </a>
        <span className="footer-note">Built with curiosity &amp; a little Python.</span>
        <a className="footer-top-link" href="#top">
          Back to top <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}

export default Footer
