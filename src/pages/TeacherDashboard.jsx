import React, { useState } from 'react'
import DashboardShell from '../components/DashboardShell.jsx'

const NAV = [
  { key: 'overview', label: 'Overview' },
  { key: 'classes', label: 'My Classes' },
  { key: 'attendance', label: 'Attendance' },
  { key: 'results', label: 'Post Results' },
]

const classes = [
  { batch: 'NEET-A2', subject: 'Physics', time: 'Mon/Wed/Fri · 8:00 AM', students: 62 },
  { batch: 'JEE-B1', subject: 'Physics', time: 'Tue/Thu/Sat · 10:00 AM', students: 58 },
  { batch: 'Foundation-9', subject: 'Physics', time: 'Mon/Wed/Fri · 4:00 PM', students: 22 },
]

const roster = [
  { name: 'Aisha Khan', roll: 'A2-014', attendance: '94%' },
  { name: 'Rohan Verma', roll: 'A2-021', attendance: '88%' },
  { name: 'Priya Das', roll: 'A2-032', attendance: '97%' },
  { name: 'Karan Bhatt', roll: 'A2-045', attendance: '76%' },
  { name: 'Neha Chawla', roll: 'A2-053', attendance: '91%' },
]

export default function TeacherDashboard() {
  const [tab, setTab] = useState('overview')

  return (
    <DashboardShell accent="forest" navItems={NAV} activeKey={tab} onSelect={setTab} title={navTitle(tab)}>
      {tab === 'overview' && <Overview />}
      {tab === 'classes' && <Classes />}
      {tab === 'attendance' && <Attendance />}
      {tab === 'results' && <Results />}
    </DashboardShell>
  )
}

function navTitle(tab) {
  return { overview: 'Overview', classes: 'My Classes', attendance: 'Attendance', results: 'Post Results' }[tab]
}

function Overview() {
  return (
    <>
      <div className="stat-grid">
        <StatCard label="Classes today" value="3" />
        <StatCard label="Students taught" value="142" />
        <StatCard label="Avg. attendance" value="91%" delta="+3% this week" up />
        <StatCard label="Pending results" value="1 batch" delta="Due tomorrow" />
      </div>

      <div className="two-col">
        <div className="panel">
          <div className="panel-head">
            <h2>Today's schedule</h2>
          </div>
          <div className="panel-body">
            {classes.map((c) => (
              <div className="list-row" key={c.batch}>
                <div>
                  <div className="list-row-title">{c.batch} &middot; {c.subject}</div>
                  <div className="list-row-sub">{c.time}</div>
                </div>
                <span className="badge badge-neutral">{c.students} students</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-head">
            <h2>Attendance needing attention</h2>
          </div>
          <div className="panel-body">
            {roster
              .filter((r) => parseInt(r.attendance) < 85)
              .map((r) => (
                <div className="list-row" key={r.name}>
                  <div>
                    <div className="list-row-title">{r.name}</div>
                    <div className="list-row-sub">{r.roll}</div>
                  </div>
                  <span className="badge badge-danger mono-num">{r.attendance}</span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </>
  )
}

function Classes() {
  return (
    <div className="panel">
      <div className="panel-head">
        <h2>My classes</h2>
        <span className="panel-head-sub">This week</span>
      </div>
      <div className="panel-body">
        <table className="data-table">
          <thead>
            <tr>
              <th>Batch</th>
              <th>Subject</th>
              <th>Timing</th>
              <th>Students</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((c) => (
              <tr key={c.batch}>
                <td>{c.batch}</td>
                <td>{c.subject}</td>
                <td>{c.time}</td>
                <td className="mono-num">{c.students}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Attendance() {
  const [marks, setMarks] = useState(() => Object.fromEntries(roster.map((r) => [r.roll, 'present'])))

  return (
    <div className="panel">
      <div className="panel-head">
        <h2>Mark attendance &mdash; NEET-A2, Physics</h2>
        <span className="panel-head-sub">5 Sep 2026</span>
      </div>
      <div className="panel-body">
        <table className="data-table">
          <thead>
            <tr>
              <th>Roll no.</th>
              <th>Name</th>
              <th>Overall attendance</th>
              <th>Today</th>
            </tr>
          </thead>
          <tbody>
            {roster.map((r) => (
              <tr key={r.roll}>
                <td className="mono-num">{r.roll}</td>
                <td>{r.name}</td>
                <td className="mono-num">{r.attendance}</td>
                <td>
                  <div className="tag-row">
                    <button
                      className={`action-btn ${marks[r.roll] === 'present' ? 'action-btn-primary' : ''}`}
                      onClick={() => setMarks((m) => ({ ...m, [r.roll]: 'present' }))}
                      type="button"
                    >
                      Present
                    </button>
                    <button
                      className={`action-btn ${marks[r.roll] === 'absent' ? 'action-btn-primary' : ''}`}
                      onClick={() => setMarks((m) => ({ ...m, [r.roll]: 'absent' }))}
                      type="button"
                    >
                      Absent
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Results() {
  return (
    <div className="panel">
      <div className="panel-head">
        <h2>Post test results &mdash; NEET-A2, Physics</h2>
        <span className="panel-head-sub">Unit Test 4</span>
      </div>
      <div className="panel-body">
        <table className="data-table">
          <thead>
            <tr>
              <th>Roll no.</th>
              <th>Name</th>
              <th>Marks (out of 100)</th>
            </tr>
          </thead>
          <tbody>
            {roster.map((r) => (
              <tr key={r.roll}>
                <td className="mono-num">{r.roll}</td>
                <td>{r.name}</td>
                <td>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    defaultValue=""
                    placeholder="—"
                    style={{
                      width: 70,
                      padding: '6px 8px',
                      borderRadius: 6,
                      border: '1px solid var(--line-dark)',
                      fontFamily: 'var(--font-mono)',
                    }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button className="action-btn action-btn-primary" style={{ marginTop: 16 }}>
          Save results
        </button>
      </div>
    </div>
  )
}

function StatCard({ label, value, delta, up }) {
  return (
    <div className="stat-card">
      <span className="stat-card-label">{label}</span>
      <div className="stat-card-value mono-num">{value}</div>
      {delta && <span className={`stat-card-delta ${up ? 'up' : 'down'}`}>{delta}</span>}
    </div>
  )
}
