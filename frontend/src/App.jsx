
import './App.css'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <h2>CareerTrack <span>AI</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="login-btn">Get Started</button>
      </nav>

      <section className="hero-section" id="home">
        <div className="hero-content">
          <span className="tag">AI POWERED CAREER PLATFORM</span>

          <h1>
            Build Your Career.
            <br />
            <span>Shape Your Future.</span>
          </h1>

          <p>
            Manage internships, track job applications and
            improve your resume with the power of Artificial
            Intelligence.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Get Started →
            </button>
            <button className="secondary-btn">
              Explore Features
            </button>
          </div>
        </div>
      </section>

      <section className="features" id="features">
        <h2>Everything You Need to Grow</h2>
        <p className="section-desc">
          Smart tools to manage your career journey.
        </p>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">💼</div>
            <h3>Internship Tracking</h3>
            <p>Manage and track all your internship applications in one place.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI Resume Analysis</h3>
            <p>Improve your resume with intelligent AI-powered suggestions.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Career Dashboard</h3>
            <p>Monitor your applications and career progress easily.</p>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <h2>About CareerTrack AI</h2>
        <p>
          CareerTrack AI is an AI-powered career and internship
          management platform designed to help students and
          fresh graduates organize their professional journey.
        </p>
      </section>

      <footer id="contact">
        <h2>CareerTrack AI</h2>
        <p>Empowering Students. Building Careers.</p>
        <p>© 2026 CareerTrack AI. All Rights Reserved.</p>
      </footer>
    </div>
  )
}

export default App
