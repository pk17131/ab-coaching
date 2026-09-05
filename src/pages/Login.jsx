import React, { useState } from 'react'
import { useParams, useNavigate, Link, Navigate } from 'react-router-dom'
import { useAuth, DEMO_USERS } from '../context/AuthContext.jsx'
import '../styles/login.css'

const ROLE_META = {
  admin: {
    title: 'Admin Panel',
    tagline: 'Run the centre &mdash; batches, faculty, fees and results.',
    accent: 'maroon',
  },
  teacher: {
    title: 'Teacher Panel',
    tagline: 'Plan classes, mark attendance, post results.',
    accent: 'forest',
  },
  student: {
    title: 'Student Panel',
    tagline: 'Your timetable, attendance and marks in one place.',
    accent: 'marigold',
  },
}

export default function Login() {
  const { role } = useParams()
  const meta = ROLE_META[role]
  const navigate = useNavigate()
  const { user, login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!meta) {
    return <Navigate to="/" replace />
  }

  if (user && user.role === role) {
    return <Navigate to={`/${role}`} replace />
  }

  function fillDemo() {
    setEmail(DEMO_USERS[role].email)
    setPassword(DEMO_USERS[role].password)
    setError('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    // Simulate a brief network round-trip for a real-feeling submit.
    setTimeout(() => {
      const result = login(role, email, password)
      setSubmitting(false)
      if (!result.ok) {
        setError(result.error)
        return
      }
      navigate(`/${role}`, { replace: true })
    }, 350)
  }

  return (
    <div className={`login-page login-page--${meta.accent}`}>
      <div className="login-card">
        <Link to="/" className="login-back">
          &larr; Back to AB Coaching
        </Link>

        <div className="login-head">
          <span className="login-badge">{role}</span>
          <h1>{meta.title}</h1>
          <p dangerouslySetInnerHTML={{ __html: meta.tagline }} />
        </div>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <label className="field">
            <span className="field-label">Email</span>
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={`you@abcoaching.in`}
            />
          </label>

          <label className="field">
            <span className="field-label">Password</span>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </label>

          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          <button className="btn btn-login" type="submit" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <div className="login-demo">
          <p>
            Demo credentials: <strong>{DEMO_USERS[role].email}</strong> /{' '}
            <strong>{DEMO_USERS[role].password}</strong>
          </p>
          <button type="button" className="login-demo-btn" onClick={fillDemo}>
            Fill demo login
          </button>
        </div>

        <div className="login-switch">
          <span>Not you?</span>
          {Object.keys(ROLE_META)
            .filter((r) => r !== role)
            .map((r) => (
              <Link key={r} to={`/login/${r}`} className="login-switch-link">
                {ROLE_META[r].title.replace(' Panel', '')}
              </Link>
            ))}
        </div>
      </div>
    </div>
  )
}
