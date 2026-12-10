


function Certificates() {
  const certificates = [
    {
      id: 1,
      title: 'Introduction to AI',
      provider: 'IBM',
    },
    {
      id: 2,
      title: 'Introduction to Python',
      provider: 'SoloLearn',
    },
    {
      id: 3,
      title: 'SQL',
      provider: 'SoloLearn',
    },
    {
      id: 4,
      title: 'Claude 101',
      provider: 'Anthropic',
    },
    {
      id: 5,
      title: 'Introduction to Claude Code',
      provider: 'Anthropic',
    },
    {
      id: 6,
      title: 'AI Fluency',
      provider: 'Anthropic',
    },
    {
      id: 7,
      title: 'Appro8 Training',
      provider: 'Appro8',
    },
  {
  id: 8,
  title: 'Generative AI',
  provider: 'CIB Bank',
 },
  ];

  return (
    <section className="certificates-section" id="certificates">
      <div className="section-heading">
        <p className="section-label">LEARNING & DEVELOPMENT</p>

        <h2>
          My <span>Certificates</span>
        </h2>

        <p className="section-description">
          Courses and training programs that reflect my
          continuous learning and professional development.
        </p>
      </div>

      <div className="certificates-grid">
        {certificates.map((certificate) => (
          <article className="certificate-card" key={certificate.id}>
            <span className="certificate-number">
              0{certificate.id}
            </span>

            <div className="certificate-info">
              <h3>{certificate.title}</h3>
              <p>{certificate.provider}</p>
            </div>

            <span className="certificate-status">
              Completed
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Certificates;
