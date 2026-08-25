import './App.css'

function App() {
  return (
    <>
      <nav className="navbar">
        <div className="logo">
          Rakshitha<span>.</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk
        </a>
      </nav>

      <main>
        {/* HERO SECTION */}
        <section className="hero-section" id="home">
          <div className="hero-content">
            <p className="intro">HELLO, I'M</p>

            <h1>
              Rakshitha C<span>.</span>
            </h1>

            <h2>Software Developer & UI/UX Designer</h2>

            <p className="hero-description">
              I build user-friendly web applications and create simple,
              meaningful digital experiences.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                View My Work
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-circle"></div>

            <div className="hero-card card-one">
              <span>⚛</span>
              <p>React</p>
            </div>

            <div className="hero-card card-two">
              <span>🎨</span>
              <p>UI/UX</p>
            </div>

            <div className="hero-card card-three">
              <span>💻</span>
              <p>Developer</p>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="about-section" id="about">
          <p className="section-tag">ABOUT ME</p>

          <h2>Turning ideas into useful digital experiences.</h2>

          <p>
            I am a passionate developer with experience in building web
            applications using modern technologies. I enjoy creating clean,
            user-friendly interfaces and solving real-world problems through
            technology.
          </p>
        </section>

        {/* SKILLS SECTION */}
        <section className="skills-section" id="skills">
          <p className="section-tag">MY SKILLS</p>

          <h2>Technologies I work with</h2>

          <div className="skills-grid">
            <div className="skill-card">HTML</div>
            <div className="skill-card">CSS</div>
            <div className="skill-card">JavaScript</div>
            <div className="skill-card">React.js</div>
            <div className="skill-card">Java</div>
            <div className="skill-card">Python</div>
            <div className="skill-card">Node.js</div>
            <div className="skill-card">MySQL</div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="projects-section" id="projects">
          <p className="section-tag">FEATURED WORK</p>

          <h2>Projects I've worked on</h2>

          <div className="projects-grid">

            {/* MEDICARE PROJECT */}
            <div className="project-card">
              <div className="project-image">
                🏥
              </div>

              <p className="project-type">UI/UX CASE STUDY</p>

              <h3>MediCare</h3>

              <p>
                A doctor appointment booking application designed to make
                discovering doctors and booking appointments simple and
                intuitive.
              </p>

              <div className="project-tags">
                <span>UI/UX</span>
                <span>Figma</span>
                <span>Prototype</span>
              </div>

              <a
                href="https://www.figma.com/design/8jewBjGusrAwJek8QcZeSu/Doctor-Appointment-Booking-App?node-id=82-23&t=BiyD48a1sheJutcO-1"
                target="_blank"
                rel="noopener noreferrer"
                className="project-button"
              >
                View Case Study →
              </a>
            </div>

            {/* GITHUB PROJECTS */}
            <div className="project-card">
              <div className="project-image">
                💻
              </div>

              <p className="project-type">WEB DEVELOPMENT</p>

              <h3>More Projects</h3>

              <p>
                Explore my other academic, internship, and development
                projects.
              </p>

              <div className="project-tags">
                <span>React</span>
                <span>JavaScript</span>
              </div>

              <a
                href="https://github.com/Rakshithac06"
                target="_blank"
                rel="noopener noreferrer"
                className="project-button"
              >
                View Projects →
              </a>
            </div>

          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section" id="contact">
          <p className="section-tag">GET IN TOUCH</p>

          <h2>Let's work together.</h2>

          <p>
            I'm currently open to new opportunities and would love to connect.
          </p>

          <a
            href="mailto:rakshithac0624@gmail.com"
            className="primary-button"
          >
            Send Me an Email
          </a>
        </section>
      </main>

      <footer>
        <p>© 2026 Rakshitha C. All rights reserved.</p>
      </footer>
    </>
  )
}

export default App