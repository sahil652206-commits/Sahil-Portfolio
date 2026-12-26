
import { User, GraduationCap, Code, Brain } from 'lucide-react'

function About() {
  return (
    <section className="about" id="about">
      <div className="section-heading">
        <p>GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h3>Hello! I'm Sahil Deshmukh</h3>

          <p>
            I am a third-year B.Tech student specializing in
            Artificial Intelligence and Data Science.
          </p>

          <p>
            I am passionate about building intelligent applications,
            exploring Machine Learning, and developing modern
            web technologies.
          </p>

          <p>
            My goal is to use technology to solve real-world
            problems while continuously learning and growing
            as a developer.
          </p>
        </div>

        <div className="about-cards">
          <div className="about-card">
            <User />
            <h3>Student</h3>
            <p>B.Tech</p>
          </div>

          <div className="about-card">
            <GraduationCap />
            <h3>Specialization</h3>
            <p>AI & Data Science</p>
          </div>

          <div className="about-card">
            <Code />
            <h3>Development</h3>
            <p>Web & Software</p>
          </div>

          <div className="about-card">
            <Brain />
            <h3>Interests</h3>
            <p>AI & Machine Learning</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
