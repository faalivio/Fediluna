import './App.css'

function App() {
  return (
    <>
      {/* NAVBAR */}
      <header className="navbar">
        <h2 className="logo">FEDILUNA A. ALIVIO</h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section id="home" className="hero">
        <div className="hero-text">
          <h2>Hello, I'm Alivio, Fediluna A.</h2>
          <h3>Frontend Developer</h3>

          <p>
            I build modern, responsive, and interactive web applications
            using React and modern web technologies.
          </p>

          <div className="buttons">
            <a href="#projects" className="btn">
              View Projects
            </a>

            <a href="#contact" className="btn-outline">
              Contact Me
            </a>
          </div>
          </div>

      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <h2>About Me</h2>

        <p>
          I'm a passionate developer who loves creating beautiful user
          interfaces and smooth user experiences. I enjoy learning new
          technologies and building real-world projects.
        </p>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="projects-grid">
          <div className="card">
            <h3>Portfolio Website</h3>
            <p>Responsive portfolio built with React and CSS.</p>
          </div>

          <div className="card">
            <h3>Todo App</h3>
            <p>Task management app with local storage support.</p>
          </div>

          <div className="card">
            <h3>Weather App</h3>
            <p>Weather forecast app using OpenWeather API.</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <h2>Contact</h2>

        <p>faalivio.student@asiancollege.edu.ph</p>
        <p>GitHub: github.com/Alivio</p>
        <p>LinkedIn: linkedin.com/in/alivio</p>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Alivio. All rights reserved.</p>
      </footer>
    </>
  )
}

export default App