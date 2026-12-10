
function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <p className="hero-label">
          COMPUTER SCIENCE & AI STUDENT
        </p>

        <h1>
          Exploring technology.
          <span> Building ideas into reality.</span>
        </h1>

        <p className="hero-description">
          I'm Kenzy, a Computer Science and AI student
          curious about how technology works and what
          can be created with it. I'm particularly
          interested in software development and AI,
          and I enjoy exploring ideas, experimenting
          with different approaches, and turning what
          I learn into projects.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="primary-btn">
            Explore My Work
          </a>

          <a href="#contact" className="secondary-btn">
            Get in Touch
          </a>
        </div>
      </div>

      <div className="hero-decoration">
        <span>01</span>
        <p>Learning · Building · Growing</p>
      </div>
    </section>
  );
}

export default Hero;
