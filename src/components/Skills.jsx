
function Skills() {
  const skillGroups = [
    {
      title: 'Programming',
      skills: ['JavaScript', 'Python', 'C++'],
    },
    {
      title: 'Frontend Development',
      skills: ['HTML', 'CSS', 'React'],
    },
    {
        title:'AI & Data',
        skills:['Machine Learning Fundamentals', 'Generative AI', 'NumPy', 'Pandas']
    },
    {
      title: 'Tools & Technologies',
      skills: ['Git', 'GitHub', 'VS Code'],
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
          Technologies and tools I'm learning and using
          to build my skills as a developer.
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
