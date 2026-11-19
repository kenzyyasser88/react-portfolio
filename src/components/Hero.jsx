
function Hero() {
  return (
    <section className="hero-section" id="home">

      <div className="hero-content">

        <p className="hero-label">
          COMPUTER SCIENCE & AI STUDENT
        </p>

        <h1>
          Turning ideas into
          <span> meaningful digital experiences.</span>
        </h1>

        <p className="hero-description">
          I'm Kenzy, a student interested in software
          development and artificial intelligence.
          I enjoy learning, building projects, and
          solving problems through technology.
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
