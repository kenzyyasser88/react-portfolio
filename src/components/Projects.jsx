
import { useState } from 'react';

function Projects() {
  const [projects] = useState([
    {
      id: 1,
      title: 'Unstuck',
      description:
        'A simple decision-making app that helps users organize their thoughts and make everyday decisions.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      category: 'Web Development',
    },
    {
      id: 2,
      title: 'Aura Beauty Center',
      description:
        'An AI-powered beauty center assistant that helps users explore and discover suitable services.',
      technologies: ['React', 'Next.js', 'AI SDK'],
      category: 'AI & Web Development',
    },
    {
      id: 3,
      title: 'NEFER',
      description:
        'A jewelry landing page inspired by the elegance of Ancient Egypt and French design.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      category: 'Frontend Development',
    },
  ]);

  return (
    <section className="projects-section" id="projects">
      <div className="section-heading">
        <p className="section-label">MY SELECTED WORK</p>
        <h2>Projects I've <span>Built</span></h2>
        <p className="section-description">
          A collection of projects where I explore ideas,
          learn new technologies, and turn concepts into reality.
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
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
