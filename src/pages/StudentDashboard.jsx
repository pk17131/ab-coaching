import React, { useState } from 'react'
import DashboardShell from '../components/DashboardShell.jsx'

const NAV = [
  { key: 'overview', label: 'Overview' },
  { key: 'timetable', label: 'Timetable' },
  { key: 'results', label: 'Results' },
  { key: 'fees', label: 'Fee Status' },
]

const timetable = [
  { day: 'Monday', subject: 'Physics', time: '8:00 AM', teacher: 'Vikram Nair' },
  { day: 'Monday', subject: 'Chemistry', time: '10:00 AM', teacher: 'Sunita Rao' },
  { day: 'Tuesday', subject: 'Mathematics', time: '8:00 AM', teacher: 'Farah Sheikh' },
  { day: 'Tuesday', subject: 'Biology', time: '10:00 AM', teacher: 'Dev Patel' },
  { day: 'Wednesday', subject: 'Physics', time: '8:00 AM', teacher: 'Vikram Nair' },
]

const results = [
  { test: 'Unit Test 1', subject: 'Physics', marks: 88, outOf: 100 },
  { test: 'Unit Test 1', subject: 'Chemistry', marks: 82, outOf: 100 },
  { test: 'Unit Test 2', subject: 'Physics', marks: 92, outOf: 100 },
  { test: 'Unit Test 2', subject: 'Chemistry', marks: 88, outOf: 100 },
  { test: 'Unit Test 3', subject: 'Biology', marks: 95, outOf: 100 },
]

export default function StudentDashboard() {
  const [tab, setTab] = useState('overview')

  return (
    <DashboardShell accent="marigold" navItems={NAV} activeKey={tab} onSelect={setTab} title={navTitle(tab)}>
      {tab === 'overview' && <Overview />}
      {tab === 'timetable' && <Timetable />}
      {tab === 'results' && <Results />}
      {tab === 'fees' && <Fees />}
    </DashboardShell>
  )
}

function navTitle(tab) {
  return { overview: 'Overview', timetable: 'Timetable', results: 'Results', fees: 'Fee Status' }[tab]
}

function Overview() {
  return (
    <>
      <div className="stat-grid">
        <StatCard label="Batch" value="NEET-A2" />
        <StatCard label="Attendance" value="94%" delta="+2% this month" up />
        <StatCard label="Latest score" value="275/300" delta="Unit Test 3" up />
        <StatCard label="Fee status" value="Paid" />
      </div>

      <div className="two-col">
        <div className="panel">
          <div className="panel-head">
            <h2>Upcoming classes</h2>
          </div>
          <div className="panel-body">
            {timetable.slice(0, 4).map((t, i) => (
              <div className="list-row" key={i}>
                <div>
                  <div className="list-row-title">{t.subject}</div>
                  <div className="list-row-sub">{t.day} &middot; {t.time} &middot; {t.teacher}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-head">
            <h2>Subject-wise progress</h2>
          </div>
          <div className="panel-body">
            {[
              { name: 'Physics', pct: 90 },
              { name: 'Chemistry', pct: 85 },
              { name: 'Biology', pct: 95 },
            ].map((b) => (
              <div key={b.name} style={{ marginBottom: 16 }}>
                <div className="list-row-sub" style={{ marginBottom: 6, display: 'flex', justifyContent: 'space-between' }}>
                  <span>{b.name}</span>
                  <span className="mono-num">{b.pct}%</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${b.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

function Timetable() {
  return (
    <div className="panel">
      <div className="panel-head">
        <h2>Weekly timetable</h2>
        <span className="panel-head-sub">Batch NEET-A2</span>
      </div>
      <div className="panel-body">
        <table className="data-table">
          <thead>
            <tr>
              <th>Day</th>
              <th>Subject</th>
              <th>Time</th>
              <th>Faculty</th>
            </tr>
          </thead>
          <tbody>
            {timetable.map((t, i) => (
              <tr key={i}>
                <td>{t.day}</td>
                <td>{t.subject}</td>
                <td className="mono-num">{t.time}</td>
                <td>{t.teacher}</td>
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
        <h2>Test results</h2>
      </div>
      <div className="panel-body">
        <table className="data-table">
          <thead>
            <tr>
              <th>Test</th>
              <th>Subject</th>
              <th>Marks</th>
              <th>Percentage</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r, i) => (
              <tr key={i}>
                <td>{r.test}</td>
                <td>{r.subject}</td>
                <td className="mono-num">{r.marks} / {r.outOf}</td>
                <td>
                  <span className={`badge ${r.marks / r.outOf >= 0.85 ? 'badge-success' : 'badge-warn'}`}>
                    {Math.round((r.marks / r.outOf) * 100)}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Fees() {
  return (
    <div className="panel">
      <div className="panel-head">
        <h2>Fee status</h2>
        <span className="panel-head-sub">Academic year 2026&ndash;27</span>
      </div>
      <div className="panel-body">
        <table className="data-table">
          <thead>
            <tr>
              <th>Installment</th>
              <th>Amount</th>
              <th>Due date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {[
              { name: 'Term 1', amount: '₹35,000', due: '10 Apr 2026', status: 'Paid' },
              { name: 'Term 2', amount: '₹35,000', due: '10 Jul 2026', status: 'Paid' },
              { name: 'Term 3', amount: '₹35,000', due: '10 Oct 2026', status: 'Due' },
            ].map((f) => (
              <tr key={f.name}>
                <td>{f.name}</td>
                <td className="mono-num">{f.amount}</td>
                <td>{f.due}</td>
                <td>
                  <span className={`badge ${f.status === 'Paid' ? 'badge-success' : 'badge-warn'}`}>{f.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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
