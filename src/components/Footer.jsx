
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { ArrowUp } from 'lucide-react'

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="footer-logo">
        Sahil<span>.dev</span>
      </a>

      <p>
        Building intelligent solutions with technology.
      </p>

      <div className="footer-socials">
        <a
          href="https://github.com/sahil652206-commits"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/sahil-deshmukh-a8aaa9325/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>
      </div>

      <a href="#home" className="back-to-top">
        Back to top <ArrowUp size={16} />
      </a>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Sahil Deshmukh. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
