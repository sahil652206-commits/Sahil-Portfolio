
import { ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

function Projects() {
  const projects = [
    {
      title: 'AI Study Notes Generator',
      category: 'Artificial Intelligence',
      description:
        'An intelligent application that generates organized study notes from uploaded documents using AI and NLP.',
      tech: ['Python', 'AI', 'NLP'],
      github: 'https://github.com/sahil652206-commits'
    },
    {
      title: 'Library Management System',
      category: 'Web Development',
      description:
        'A database-driven application to manage books, student records, issuing and returning books.',
      tech: ['Python', 'Flask', 'MySQL'],
      github: 'https://github.com/sahil652206-commits'
    },
    {
      title: 'Personal Portfolio Website',
      category: 'Frontend Development',
      description:
        'A responsive personal portfolio website to showcase my skills, projects and professional profile.',
      tech: ['React', 'JavaScript', 'CSS'],
      github: 'https://github.com/sahil652206-commits'
    }
  ]

  return (
    <section className="projects" id="projects">
      <div className="section-heading">
        <p>MY RECENT WORK</p>
        <h2>My <span>Projects</span></h2>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <p className="project-category">
              {project.category}
            </p>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-tech">
              {project.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              <FaGithub size={18} />
              GitHub
              <ExternalLink size={16} />
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
