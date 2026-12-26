
import { Download, Mail, ArrowDown } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <p className="hero-tag">
          <span className="status-dot"></span>
          Welcome to my portfolio
        </p>

        <h1>
          Hi, I'm <span>Sahil Deshmukh</span>
        </h1>

        <h2>
          AI & Data Science Student
        </h2>

        <p className="hero-description">
          I'm a third-year B.Tech student passionate about
          Artificial Intelligence, Machine Learning and
          Web Development. I enjoy building innovative
          solutions and turning ideas into reality through
          technology.
        </p>

        <div className="hero-buttons">

          <a
            href="/Sahil_Deshmukh_Resume.pdf"
            download
            className="primary-btn"
          >
            <Download size={18} />
            Download CV
          </a>

          <a
            href="mailto:sahil652206@gmail.com"
            className="secondary-btn"
          >
            <Mail size={18} />
            Contact Me
          </a>

        </div>

        <div className="hero-socials">

          <a
            href="https://github.com/sahil652206-commits"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub size={23} />
          </a>

          <a
            href="https://www.linkedin.com/in/sahil-deshmukh-a8aaa9325/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={23} />
          </a>

        </div>

        <a href="#about" className="scroll-down">
          Explore More
          <ArrowDown size={18} />
        </a>

      </div>

      <div className="hero-decoration">
        <div className="hero-circle">
          <span>AI</span>
          <span>&</span>
          <span>DS</span>
        </div>
      </div>

    </section>
  )
}

export default Hero
