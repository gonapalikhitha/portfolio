import "./index.css";

function App() {
  return (
    <div className="container">

      <nav className="navbar">
        <h1>Likhitha Gonapa</h1>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <h2>Aspiring Software Developer</h2>

        <p>
          B.Tech 3rd Year Student | Cloud Computing Enthusiast |
          CGPA: 9.08
        </p>

        <div className="buttons">
          <a
            href="https://github.com/gonapalikhitha"
            target="_blank"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/likhitha-gonapa-b6ba2b343"
            target="_blank"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>

        <p>
          I am passionate about software development, web technologies,
          cloud computing, and building practical applications.
        </p>
      </section>

      <section id="skills" className="section">
        <h2>Skills</h2>

        <div className="skills">
          <span>C</span>
          <span>Java</span>
          <span>Python</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>SQL</span>
          <span>DSA</span>
        </div>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="project-grid">

          <div className="card">
            <h3>Automated OEE Calculator</h3>

            <p>
              Industrial efficiency monitoring application for
              tracking availability, performance, and quality metrics.
            </p>

            <a
              href="https://github.com/gonapalikhitha/industrial-oee-monitoring-system"
              target="_blank"
            >
              GitHub
            </a>
          </div>

          <div className="card">
            <h3>Music Player</h3>

            <p>
              Responsive music player with audio controls and playlists.
            </p>

            <a
              href="https://github.com/gonapalikhitha/music-player"
              target="_blank"
            >
              GitHub
            </a>
          </div>

          

        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>

        <p>Email: gonapalikhitha@gmail.com</p>

        <p>
          LinkedIn:
          <a
            href="https://www.linkedin.com/in/likhitha-gonapa-b6ba2b343"
            target="_blank"
          >
            Visit Profile
          </a>
        </p>
      </section>

    </div>
  );
}

export default App;