
function Skills() {
  const skillGroups = [
    {
      title: 'Programming Languages',
      skills: ['JavaScript', 'Python', 'C++'],
    },
    {
      title: 'Frontend Development',
      skills: ['HTML', 'CSS', 'React', 'Next.js', 'Tailwind CSS'],
    },
    {
      title: 'AI & Data',
      skills: [
        'Machine Learning Fundamentals',
        'Generative AI',
        'RAG',
        'Agentic AI',
        'NumPy',
        'Pandas',
      ],
    },
    {
      title: 'Tools & Technologies',
      skills: ['Git', 'GitHub', 'VS Code', 'AI SDK'],
    },
  ];

  return (
    <section className="skills-section" id="skills">
      <div className="section-heading">
        <p className="section-label">WHAT I WORK WITH</p>

        <h2>
          My <span>Skills</span>
        </h2>

        <p className="section-description">
          Programming languages, technologies, and tools
          I'm learning and using through projects and practice.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <div className="skill-card" key={group.title}>
            <span className="skill-number">
              0{index + 1}
            </span>

            <h3>{group.title}</h3>

            <div className="skill-list">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
