import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 14,
        textAlign: 'center',
        padding: 20,
      }}
    >
      <h1 style={{ fontSize: 48 }}>404</h1>
      <p style={{ maxWidth: 360 }}>This page isn't on the timetable. Let's get you back to class.</p>
      <Link to="/" className="btn btn-primary">
        Back to AB Coaching
      </Link>
    </div>
  )
}
