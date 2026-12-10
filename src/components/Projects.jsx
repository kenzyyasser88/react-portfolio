
import { useState } from 'react';

function Projects() {
  const [projects] = useState([
    {
      id: 1,
      title: 'Unstuck',
      description:
        'Designed and developed a decision-making web app that helps users organize their thoughts, explore their options, and work through everyday choices.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      category: 'Web Development',
    },
    {
      id: 2,
      title: 'Aura Beauty Center',
      description:
        'Designed and developed an AI-powered chatbot for a beauty center, allowing users to explore available services and get assistance through a conversational experience.',
      technologies: ['React', 'Next.js', 'AI SDK'],
      category: 'AI & Web Development',
      github: 'https://github.com/kenzyyasser88/beauty-center',
      liveDemo: 'https://beauty-center-v8zl.vercel.app/',
    },
    {
      id: 3,
      title: 'NEFER',
      description:
        'Designed and developed a jewelry landing page inspired by the visual elegance of Ancient Egypt and French design, creating a distinctive brand experience.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      category: 'Frontend Development',
      github: 'https://github.com/kenzyyasser88/landing-page-project',
      liveDemo: 'https://kenzyyasser88.github.io/landing-page-project/',
    },
  ]);

  return (
    <section className="projects-section" id="projects">
      <div className="section-heading">
        <p className="section-label">MY SELECTED WORK</p>
        <h2>Projects I've <span>Built</span></h2>
        <p className="section-description">
          A selection of projects that reflect my exploration
          of web development, AI, and creative problem-solving.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-number">
              0{project.id}
            </div>

            <p className="project-category">
              {project.category}
            </p>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-technologies">
              {project.technologies.map((technology) => (
                <span key={technology}>
                  {technology}
                </span>
              ))}
            </div>

            <div className="project-links">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              )}

              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
