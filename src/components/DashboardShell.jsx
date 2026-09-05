import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { Link } from 'react-router-dom'
import '../styles/dashboard.css'

export default function DashboardShell({ accent, navItems, activeKey, onSelect, title, children }) {
  const { user, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className={`shell shell--${accent}`}>
      <aside className={`shell-sidebar ${mobileOpen ? 'is-open' : ''}`}>
        <div className="shell-brand">
          <span className="brand-mark">AB</span>
          <span className="brand-name">AB Coaching</span>
        </div>

        <nav className="shell-nav">
          {navItems.map((item) => (
            <button
              key={item.key}
              className={`shell-nav-item ${activeKey === item.key ? 'is-active' : ''}`}
              onClick={() => {
                onSelect(item.key)
                setMobileOpen(false)
              }}
            >
              <span className="shell-nav-dot" aria-hidden="true"></span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="shell-sidebar-foot">
          <Link to="/" className="shell-exit">
            &larr; Exit to site
          </Link>
        </div>
      </aside>

      <div className="shell-main">
        <header className="shell-topbar">
          <button
            className="shell-menu-btn"
            aria-label="Toggle navigation"
            onClick={() => setMobileOpen((v) => !v)}
          >
            &#9776;
          </button>
          <h1 className="shell-title">{title}</h1>
          <div className="shell-user">
            <div className="shell-user-info">
              <span className="shell-user-name">{user?.name}</span>
              <span className="shell-user-role">{user?.title}</span>
            </div>
            <div className="shell-avatar">{user?.name?.charAt(0)}</div>
            <button className="shell-logout" onClick={logout}>
              Log out
            </button>
          </div>
        </header>

        <main className="shell-content">{children}</main>
      </div>
    </div>
  )
}
