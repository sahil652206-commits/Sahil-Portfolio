
import {
  Code2,
  Globe,
  Database,
  Brain,
  Terminal,
  GitBranch
} from 'lucide-react'

function Skills() {
  const skillGroups = [
    {
      icon: <Code2 />,
      title: 'Programming Languages',
      skills: ['C', 'C++', 'Java', 'Python']
    },
    {
      icon: <Globe />,
      title: 'Web Development',
      skills: ['HTML', 'CSS', 'JavaScript', 'React']
    },
    {
      icon: <Database />,
      title: 'Database',
      skills: ['MySQL', 'SQL']
    },
    {
      icon: <Brain />,
      title: 'AI & Data Science',
      skills: ['Artificial Intelligence', 'Machine Learning', 'Data Science']
    },
    {
      icon: <Terminal />,
      title: 'Core Concepts',
      skills: ['DSA', 'OOP', 'DBMS']
    },
    {
      icon: <GitBranch />,
      title: 'Tools & Technologies',
      skills: ['Git', 'GitHub', 'VS Code']
    }
  ]

  return (
    <section className="skills" id="skills">
      <div className="section-heading">
        <p>MY TECHNICAL EXPERTISE</p>
        <h2>My <span>Skills</span></h2>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <div className="skill-card" key={index}>
            <div className="skill-icon">{group.icon}</div>
            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
