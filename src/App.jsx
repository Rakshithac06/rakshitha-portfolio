import './App.css'

function App() {
  const skills = {
    languages: ['Python', 'JavaScript', 'Java', 'SQL', 'HTML', 'CSS'],
    frontend: ['React.js', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript'],
    backend: ['Node.js', 'Express.js', 'Flask', 'REST APIs'],
    ai: [
      'Machine Learning',
      'Deep Learning',
      'Computer Vision',
      'NLP',
      'Speech Recognition',
      'Generative AI',
    ],
    uiux: [
      'Figma',
      'FigJam',
      'Wireframing',
      'UX Research',
      'User Flows',
      'Prototyping',
      'Usability Testing',
    ],
    tools: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Google Colab', 'Excel'],
    database: ['MySQL'],
  }

 const internships = [
  {
    year: 'Full Stack Development Intern',
    title: 'Radiant Info Systems Pvt. Ltd.',
    description:
      'Worked on an RSRTC ticket booking and management dashboard using React.js, Node.js, Express.js and MySQL. Developed responsive UI components, integrated REST APIs, worked with database connectivity and stored procedures, and contributed to modules for revenue, passenger, e-wallet, hotel transactions and booking reports. Also performed debugging, testing and application enhancements.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'REST APIs'],
  },
  {
    year: 'Web Development Intern',
    title: 'Vanillakart',
    description:
      'Gained practical experience in web development and digital marketing while working on web-based experiences. Worked with frontend technologies and contributed to improving website functionality and user experience.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Web Development'],
  },
  {
    year: 'Python / AI Intern',
    title: 'RUBIXE-AI Solutions',
    description:
      'Completed a Python-focused internship with exposure to programming concepts and AI-oriented development. Gained practical experience working with Python and exploring applications of artificial intelligence.',
    tags: ['Python', 'AI', 'Programming'],
  },
]

  const certifications = [
  {
    icon: '🤖',
    title: 'Generative AI',
    issuer: 'Microsoft',
    year: '2024',
    link: '/certificates/microsoft-generative-ai.pdf',
  },
  {
    icon: '☁️',
    title: 'AWS Academy Cloud Foundations',
    issuer: 'Amazon Web Services',
    year: '2023',
    link: '/certificates/aws-cloud-foundations.pdf',
  },
  {
    icon: '☁️',
    title: 'Google Cloud Computing Foundations',
    issuer: 'Google Cloud',
    year: '',
    link: '/certificates/google-cloud-computing.pdf',
  },
  {
    icon: '🎨',
    title: 'Figma for UX Research',
    issuer: 'Figma',
    year: '2024',
    link: '/certificates/figma-ux-research.pdf',
  },
  {
    icon: '📋',
    title: 'Agile Project Management',
    issuer: 'Professional Certification',
    year: '',
    link: '/certificates/agile-project-management.pdf',
  },
  {
    icon: '🔄',
    title: 'Scrum',
    issuer: 'Professional Certification',
    year: '',
    link: '/certificates/scrum.pdf',
  },
  {
    icon: '👁️',
    title: 'OpenCV Bootcamp',
    issuer: 'OpenCV University',
    year: '2026',
    link: '/certificates/opencv-bootcamp.pdf',
  },
]

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Rakshitha<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#certifications">Certificates</a>
          <a href="#contact">Contact</a>
        </div>

        {/* RESUME BUTTON */}
        <a
          href="/Rakshitha-Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-button"
        >
          Resume
        </a>
      </nav>

      <main>
        {/* HERO */}
        <section className="hero-section" id="home">
          <div className="hero-content">
            <div className="hero-badge">
              <span></span>
              Open to opportunities
            </div>

            <p className="intro">HELLO, I'M</p>

            <h1>
              Rakshitha C<span>.</span>
            </h1>

            <h2>
              Full-Stack Developer
              <span> · </span>
              AI/ML
              <span> · </span>
              UI/UX
            </h2>

            <p className="hero-description">
              Computer Science Engineering graduate passionate about building
              intelligent, user-focused digital experiences using full-stack
              development, artificial intelligence and thoughtful design.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                View My Work →
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me
              </a>
            </div>

            <div className="hero-tech">
              <span>React</span>
              <span>Python</span>
              <span>AI / ML</span>
              <span>Figma</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>

            <div className="main-visual-card">
              <div className="code-top">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="code-content">
                <p>
                  <span className="code-blue">const</span> developer = {'{'}
                </p>

                <p className="indent">
                  name: <span className="code-green">'Rakshitha'</span>,
                </p>

                <p className="indent">
                  role: <span className="code-green">'Software Developer'</span>,
                </p>

                <p className="indent">
                  focus: <span className="code-green">'AI + Full Stack'</span>,
                </p>

                <p className="indent">
                  design: <span className="code-green">'UI/UX'</span>
                </p>

                <p>{'}'}</p>
              </div>

              <div className="visual-icons">
                <div>⚛</div>
                <div>🤖</div>
                <div>🎨</div>
              </div>
            </div>

            <div className="floating-card floating-one">
              <strong>AI</strong>
              <span>Machine Learning</span>
            </div>

            <div className="floating-card floating-two">
              <strong>01</strong>
              <span>Full Stack</span>
            </div>

            <div className="floating-card floating-three">
              <strong>UX</strong>
              <span>User Focused</span>
            </div>
          </div>
        </section>

       {/* ABOUT SECTION */}
<section className="about-section" id="about">
  <p className="section-tag">ABOUT ME</p>

  <h2>
    Building practical solutions with
    <span> technology & creativity.</span>
  </h2>

  <p className="about-description">
    I am a Computer Science Engineering graduate with a strong interest in
    full-stack development, AI/ML, and UI/UX design. I enjoy building
    responsive web applications, developing AI-powered solutions, and
    creating intuitive digital experiences that solve real-world problems.
  </p>

  <p className="about-description">
    Through my internship and academic projects, I have gained hands-on
    experience with technologies such as React.js, Node.js, Express.js,
    Python, Flask, MySQL, and REST APIs. My AI-focused project, SVAR,
    gave me practical experience in building an AI-powered Spoken English
    Voice Assessment application for evaluating pronunciation, fluency,
    and grammar.
  </p>

  <div className="about-highlights">

    <div className="about-highlight">
      <span>💻</span>
      <div>
        <strong>Full-Stack Development</strong>
        <p>Building responsive and functional web applications.</p>
      </div>
    </div>

    <div className="about-highlight">
      <span>🤖</span>
      <div>
        <strong>AI / ML</strong>
        <p>Exploring AI-powered applications and intelligent solutions.</p>
      </div>
    </div>

    <div className="about-highlight">
      <span>🎨</span>
      <div>
        <strong>UI/UX Design</strong>
        <p>Creating simple and user-friendly digital experiences.</p>
      </div>
    </div>

  </div>
</section>

        {/* SKILLS SECTION */}
<section className="skills-section" id="skills">
  <p className="section-tag">MY SKILLS</p>

  <h2>Technologies & tools I work with</h2>

  <p className="skills-description">
    A combination of development, AI/ML, database, cloud, and design skills
    that I use to build practical and user-friendly solutions.
  </p>

  <div className="skills-categories">

    {/* FRONTEND */}
    <div className="skills-category">
      <div className="skills-category-icon">💻</div>

      <div className="skills-category-content">
        <h3>Frontend Development</h3>

        <div className="skills-list">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React.js</span>
          <span>Tailwind CSS</span>
        </div>
      </div>
    </div>

    {/* BACKEND */}
    <div className="skills-category">
      <div className="skills-category-icon">⚙️</div>

      <div className="skills-category-content">
        <h3>Backend Development</h3>

        <div className="skills-list">
          <span>Node.js</span>
          <span>Express.js</span>
          <span>Python</span>
          <span>Flask</span>
          <span>REST APIs</span>
        </div>
      </div>
    </div>

    {/* PROGRAMMING & AI */}
    <div className="skills-category">
      <div className="skills-category-icon">🤖</div>

      <div className="skills-category-content">
        <h3>Programming & AI / ML</h3>

        <div className="skills-list">
          <span>Java</span>
          <span>Python</span>
          <span>AI / ML</span>
          <span>Speech AI</span>
          <span>OpenCV</span>
        </div>
      </div>
    </div>

    {/* DATABASE & CLOUD */}
    <div className="skills-category">
      <div className="skills-category-icon">☁️</div>

      <div className="skills-category-content">
        <h3>Database & Cloud</h3>

        <div className="skills-list">
          <span>MySQL</span>
          <span>AWS</span>
          <span>Google Cloud</span>
        </div>
      </div>
    </div>

    {/* UI/UX & TOOLS */}
    <div className="skills-category">
      <div className="skills-category-icon">🎨</div>

      <div className="skills-category-content">
        <h3>UI/UX & Tools</h3>

        <div className="skills-list">
          <span>Figma</span>
          <span>UX Research</span>
          <span>Git</span>
          <span>GitHub</span>
          <span>VS Code</span>
        </div>
      </div>
    </div>

  </div>
</section>

        {/* EXPERIENCE */}
        <section className="experience-section" id="experience">
          <div className="section-heading">
            <p className="section-tag">EXPERIENCE</p>

            <h2>
              Internship <span>experience</span>
            </h2>
          </div>

          <div className="experience-timeline">
            {internships.map((internship, index) => (
              <div className="experience-item" key={internship.title}>
                <div className="timeline-number">
                  0{index + 1}
                </div>

                <div className="experience-content">
                  <p className="experience-type">{internship.year}</p>

                  <h3>{internship.title}</h3>

                  <p>{internship.description}</p>

                  <div className="experience-tags">
                    {internship.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="projects-section" id="projects">
          <div className="section-heading center-heading">
            <p className="section-tag">FEATURED WORK</p>

            <h2>
              Projects I've <span>worked on</span>
            </h2>

            <p>
              Selected academic and personal projects across AI, full-stack
              development and UI/UX.
            </p>
          </div>

          <div className="projects-grid">

            {/* SVAR */}
            <article className="project-card featured-project">
              <div className="project-visual ai-visual">
                <span className="visual-label">AI / ML</span>

                <div className="ai-symbol">◉</div>

                <div className="wave"></div>
              </div>

              <div className="project-body">
                <p className="project-type">
                  AI-POWERED APPLICATION
                </p>

                <h3>SVAR</h3>

                <p>
                  An AI-powered Spoken English Voice Assessment application
                  developed for real-time assessment of pronunciation, fluency
                  and grammar.
                </p>

                <div className="project-tags">
                  <span>Python</span>
                  <span>Flask</span>
                  <span>Streamlit</span>
                  <span>Speech AI</span>
                </div>

                <a
  href="https://github.com/Rakshithac06/SpeakRight"
  target="_blank"
  rel="noopener noreferrer"
  className="project-link"
>
  View on GitHub →
</a>
              </div>
            </article>

            {/* RSRTC */}
            <article className="project-card">
              <div className="project-visual rsrtc-visual">
                <span className="visual-label">FULL STACK</span>

                <div className="dashboard-preview">
                  <div></div>
                  <div></div>
                  <div></div>
                </div>
              </div>

              <div className="project-body">
                <p className="project-type">
                  FULL-STACK DEVELOPMENT
                </p>

                <h3>RSRTC Ticket Booking & Analytics</h3>

                <p>
                  A full-stack ticket booking and analytics dashboard with REST
                  APIs, transaction management, reports, filters and data
                  visualizations.
                </p>

                <div className="project-tags">
                  <span>React</span>
                  <span>Node.js</span>
                  <span>Express</span>
                  <span>MySQL</span>
                </div>

                <div className="project-status confidential">
  🔒 Company Project · Confidential
</div>

              </div>
            </article>

            {/* MEDICARE */}
            <article className="project-card">
              <div className="project-visual medicare-visual">
                <span className="visual-label">UI / UX</span>

                <div className="phone-preview">
                  <div className="phone-header"></div>
                  <div className="phone-line"></div>
                  <div className="phone-line short"></div>
                  <div className="doctor-circle">+</div>
                  <div className="phone-button"></div>
                </div>
              </div>

              <div className="project-body">
                <p className="project-type">
                  UI/UX CASE STUDY
                </p>

                <h3>MediCare</h3>

                <p>
                  A doctor appointment booking experience designed with user
                  flows, wireframes, high-fidelity screens, reusable components
                  and interactive prototypes in Figma.
                </p>

                <div className="project-tags">
                  <span>Figma</span>
                  <span>UX Research</span>
                  <span>Prototype</span>
                </div>

                <a
                  href="https://www.figma.com/design/8jewBjGusrAwJek8QcZeSu/Doctor-Appointment-Booking-App?node-id=82-23&t=BiyD48a1sheJutcO-1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View Case Study →
                </a>
              </div>
            </article>

            {/* PET STORE */}
            <article className="project-card">
              <div className="project-visual pet-visual">
                <span className="visual-label">
                  UI / UX + REACT
                </span>

                <div className="pet-symbol">🐾</div>
              </div>

              <div className="project-body">
                <p className="project-type">
                  WEB APPLICATION
                </p>

                <h3>Pet Store</h3>

                <p>
                  A responsive pet store and adoption platform with product
                  browsing, adoption details, cart, blog and contact
                  experiences.
                </p>

                <div className="project-tags">
                  <span>React</span>
                  <span>Tailwind CSS</span>
                  <span>UI/UX</span>
                </div>

                <a
  href="https://github.com/Rakshithac06/pet-house-mern"
  target="_blank"
  rel="noopener noreferrer"
  className="project-link"
>
  View Project →
</a>

              </div>
            </article>

            
            {/* HELMET DETECTION */}
            <article className="project-card">
              <div className="project-visual ai-visual">
                <span className="visual-label">COMPUTER VISION</span>

                <div className="ai-symbol">🪖</div>

                <div className="wave"></div>
              </div>

              <div className="project-body">
                <p className="project-type">
                  AI / ML PROJECT
                </p>

                <h3>Helmet Detection</h3>

                <p>
                  A computer vision project designed to detect helmet usage
                  and support road safety monitoring using AI-based
                  image analysis.
                </p>

                <div className="project-tags">
                  <span>Python</span>
                  <span>Computer Vision</span>
                  <span>AI / ML</span>
                </div>

                <a
                  href="https://github.com/Rakshithac06/helmet-detection"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View on GitHub →
                </a>
              </div>
            </article>


          </div>

          <div className="github-area">
            <p>Want to explore more of my work?</p>

            <a
              href="https://github.com/Rakshithac06"
              target="_blank"
              rel="noopener noreferrer"
              className="github-button"
            >
              Visit My GitHub →
            </a>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section
          className="certifications-section"
          id="certifications"
        >
          <div className="section-heading center-heading">
            <p className="section-tag">CERTIFICATIONS</p>

            <h2>
              Learning beyond the <span>classroom</span>
            </h2>

            <p>
              Certifications and learning experiences that have strengthened my
              technical and professional skills.
            </p>
          </div>

          <div className="certifications-grid">
  {certifications.map((certificate) => (
    <div className="certificate-card" key={certificate.title}>
      <div className="certificate-icon">
        {certificate.icon}
      </div>

      <div className="certificate-content">
        <h3>{certificate.title}</h3>

        <p>{certificate.issuer}</p>

        {certificate.year && (
          <span>{certificate.year}</span>
        )}

        <a
          href={certificate.link}
          target="_blank"
          rel="noopener noreferrer"
          className="certificate-link"
        >
          View Certificate →
        </a>
      </div>
    </div>
  ))}
</div>
        </section>

        {/* EDUCATION SECTION */}
<section className="education-section" id="education">
  <p className="section-tag">EDUCATION</p>

  <h2>My Academic Journey</h2>

  <p className="education-intro">
    My academic background has helped me build a strong foundation in
    computer science, programming, and problem-solving.
  </p>

  <div className="education-grid">

    {/* DEGREE */}
    <div className="education-card featured-education">
      <div className="education-icon">🎓</div>

      <div className="education-content">
        <span className="education-level">BACHELOR'S DEGREE</span>

        <h3>Bachelor of Engineering</h3>

        <h4>Computer Science</h4>

        <p className="institution">
          Visvesvaraya Technological University (VTU)
        </p>

        <div className="education-details">
          <span>2022 – 2026</span>
          <span>GPA: 8.73</span>
        </div>
      </div>
    </div>

    {/* PU */}
    <div className="education-card">
      <div className="education-icon">📚</div>

      <div className="education-content">
        <span className="education-level">PRE-UNIVERSITY</span>

        <h3>Jnanodaya PU College</h3>

        <h4>PCMB</h4>

        <p className="institution">
          Pre-University Education
        </p>

        <div className="education-details">
          <span>2020 – 2022</span>
          <span>84%</span>
        </div>
      </div>
    </div>

    {/* SCHOOL */}
    <div className="education-card">
      <div className="education-icon">🏫</div>

      <div className="education-content">
        <span className="education-level">SCHOOL EDUCATION</span>

        <h3>Prarthana Education Society</h3>

        <p className="institution">
          School Education
        </p>

        <div className="education-details">
          <span>Percentage: 84.8%</span>
        </div>
      </div>
    </div>

  </div>
</section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <div className="contact-content">
            <p className="section-tag">GET IN TOUCH</p>

            <h2>
              Let's build something
              <span> meaningful.</span>
            </h2>

            <p>
              I'm currently open to opportunities in software development,
              full-stack development, AI/ML and UI/UX. If you'd like to connect,
              I'd love to hear from you.
            </p>

            <div className="contact-buttons">
              <a
                href="mailto:rakshithac0624@gmail.com"
                className="contact-primary"
              >
                Email Me →
              </a>

              <a
                href="https://github.com/Rakshithac06"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-secondary"
              >
                GitHub
              </a>

              <a
                href=" https://www.linkedin.com/in/rakshitha-c-23a692257 "
                target="_blank"
                rel="noopener noreferrer"
                className="contact-secondary"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <p>© 2026 Rakshitha C. All rights reserved.</p>

        <a href="#home">
          Back to top ↑
        </a>
      </footer>
    </>
  )
}

export default App