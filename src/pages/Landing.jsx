import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/landing.css'

const roleCards = [
  {
    role: 'admin',
    label: 'Admin',
    desc: 'Run the centre — batches, faculty, fees and results in one place.',
    accent: 'maroon',
  },
  {
    role: 'teacher',
    label: 'Teacher',
    desc: 'Plan classes, mark attendance and track how your batch is doing.',
    accent: 'forest',
  },
  {
    role: 'student',
    label: 'Student',
    desc: 'See your timetable, attendance, results and fee status.',
    accent: 'marigold',
  },
]

const stats = [
  { value: '4,200+', label: 'students enrolled' },
  { value: '96%', label: 'attendance tracked live' },
  { value: '38', label: 'faculty across subjects' },
  { value: '12 yrs', label: 'coaching top batches' },
]

const subjects = ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English', 'Reasoning']

export default function Landing() {
  return (
    <div className="landing">
      <header className="landing-nav">
        <div className="container landing-nav-inner">
          <div className="brand">
            <span className="brand-mark">AB</span>
            <span className="brand-name">AB Coaching</span>
          </div>
          <nav className="landing-links">
            <a href="#programs">Programs</a>
            <a href="#results">Results</a>
            <a href="#panels">Login</a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="hero-margin-line" aria-hidden="true"></div>
        <div className="container hero-inner">
          <p className="hero-eyebrow">Est. 2018 &middot; JEE / NEET / Foundation</p>
          <h1 className="hero-title">
            Where marks are made,
            <br />
            not measured by luck.
          </h1>
          <p className="hero-sub">
            AB Coaching runs one connected platform for the centre &mdash; admins manage
            operations, teachers run their classrooms, and students track their own progress,
            all from the same roll call.
          </p>
          <div className="hero-actions">
            <a href="#panels" className="btn btn-primary">
              Choose your panel
            </a>
            <a href="#programs" className="btn btn-ghost">
              See programs
            </a>
          </div>
        </div>
      </section>

      <section className="stats-strip">
        <div className="container stats-grid">
          {stats.map((s) => (
            <div className="stat-item" key={s.label}>
              <span className="stat-value mono-num">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="programs" id="programs">
        <div className="container">
          <p className="section-eyebrow">Programs on offer</p>
          <h2 className="section-title">Batches for every board and entrance exam</h2>
          <div className="subject-row">
            {subjects.map((s) => (
              <span className="subject-chip" key={s}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="panels" id="panels">
        <div className="container">
          <p className="section-eyebrow">Three panels, one platform</p>
          <h2 className="section-title">Log in to your workspace</h2>
          <div className="role-grid">
            {roleCards.map((r) => (
              <Link to={`/login/${r.role}`} className={`role-card role-card--${r.accent}`} key={r.role}>
                <span className="role-card-label">{r.label}</span>
                <p className="role-card-desc">{r.desc}</p>
                <span className="role-card-cta">Sign in &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="results" id="results">
        <div className="container results-inner">
          <div className="result-slip">
            <div className="result-slip-head">
              <span>Result Slip</span>
              <span className="mono-num">Batch NEET-A2</span>
            </div>
            <div className="result-row">
              <span>Physics</span>
              <span className="mono-num">92 / 100</span>
            </div>
            <div className="result-row">
              <span>Chemistry</span>
              <span className="mono-num">88 / 100</span>
            </div>
            <div className="result-row">
              <span>Biology</span>
              <span className="mono-num">95 / 100</span>
            </div>
            <div className="result-row result-row--total">
              <span>Total</span>
              <span className="mono-num">275 / 300</span>
            </div>
          </div>
          <div className="results-copy">
            <h2 className="section-title">Every score, tracked the moment it's entered</h2>
            <p>
              Teachers post marks after each test. Students see the update instantly, and
              admins get a live view of how every batch is trending &mdash; no spreadsheets
              passed around at the end of the month.
            </p>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="container footer-inner">
          <div className="brand">
            <span className="brand-mark">AB</span>
            <span className="brand-name">AB Coaching</span>
          </div>
          <p>&copy; {new Date().getFullYear()} AB Coaching. Demo platform for illustration only.</p>
        </div>
      </footer>
    </div>
  )
}
