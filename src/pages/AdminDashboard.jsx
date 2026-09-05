import React, { useState } from 'react'
import DashboardShell from '../components/DashboardShell.jsx'

const NAV = [
  { key: 'overview', label: 'Overview' },
  { key: 'teachers', label: 'Teachers' },
  { key: 'students', label: 'Students' },
  { key: 'fees', label: 'Fee Collection' },
]

const teachers = [
  { name: 'Vikram Nair', subject: 'Physics', batches: 3, students: 142, status: 'Active' },
  { name: 'Sunita Rao', subject: 'Chemistry', batches: 2, students: 98, status: 'Active' },
  { name: 'Farah Sheikh', subject: 'Mathematics', batches: 4, students: 176, status: 'Active' },
  { name: 'Dev Patel', subject: 'Biology', batches: 2, students: 88, status: 'On leave' },
  { name: 'Meera Iyer', subject: 'English', batches: 1, students: 40, status: 'Active' },
]

const students = [
  { name: 'Aisha Khan', batch: 'NEET-A2', attendance: '94%', fee: 'Paid', result: '275/300' },
  { name: 'Rohan Verma', batch: 'JEE-B1', attendance: '88%', fee: 'Due', result: '241/300' },
  { name: 'Priya Das', batch: 'NEET-A2', attendance: '97%', fee: 'Paid', result: '288/300' },
  { name: 'Kabir Malhotra', batch: 'Foundation-9', attendance: '81%', fee: 'Due', result: '198/300' },
  { name: 'Sneha Reddy', batch: 'JEE-B1', attendance: '90%', fee: 'Paid', result: '254/300' },
]

const feeRows = [
  { batch: 'NEET-A2', collected: '₹8,42,000', pending: '₹64,000', dueDate: '5 Sep 2026' },
  { batch: 'JEE-B1', collected: '₹6,10,000', pending: '₹1,20,000', dueDate: '5 Sep 2026' },
  { batch: 'Foundation-9', collected: '₹3,25,000', pending: '₹45,000', dueDate: '10 Sep 2026' },
]

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview')

  return (
    <DashboardShell accent="maroon" navItems={NAV} activeKey={tab} onSelect={setTab} title={navTitle(tab)}>
      {tab === 'overview' && <Overview />}
      {tab === 'teachers' && <Teachers />}
      {tab === 'students' && <Students />}
      {tab === 'fees' && <Fees />}
    </DashboardShell>
  )
}

function navTitle(tab) {
  return { overview: 'Overview', teachers: 'Teachers', students: 'Students', fees: 'Fee Collection' }[tab]
}

function Overview() {
  return (
    <>
      <div className="stat-grid">
        <StatCard label="Total students" value="4,218" delta="+62 this month" up />
        <StatCard label="Faculty on roll" value="38" delta="2 new joins" up />
        <StatCard label="Active batches" value="27" delta="Steady" />
        <StatCard label="Fee pending" value="₹2.29L" delta="-8% vs last month" up />
      </div>

      <div className="two-col">
        <div className="panel">
          <div className="panel-head">
            <h2>Recent admissions</h2>
            <span className="panel-head-sub">Last 7 days</span>
          </div>
          <div className="panel-body">
            {[
              { name: 'Ishaan Bose', batch: 'JEE-B1', when: 'Today' },
              { name: 'Tanvi Joshi', batch: 'Foundation-9', when: 'Yesterday' },
              { name: 'Arjun Mehta', batch: 'NEET-A2', when: '2 days ago' },
              { name: 'Diya Kapoor', batch: 'JEE-B1', when: '4 days ago' },
            ].map((r) => (
              <div className="list-row" key={r.name}>
                <div>
                  <div className="list-row-title">{r.name}</div>
                  <div className="list-row-sub">{r.batch}</div>
                </div>
                <span className="badge badge-neutral">{r.when}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-head">
            <h2>Batch health</h2>
          </div>
          <div className="panel-body">
            {[
              { name: 'NEET-A2', pct: 92 },
              { name: 'JEE-B1', pct: 78 },
              { name: 'Foundation-9', pct: 85 },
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

function Teachers() {
  return (
    <div className="panel">
      <div className="panel-head">
        <h2>Faculty directory</h2>
        <button className="action-btn action-btn-primary">+ Add teacher</button>
      </div>
      <div className="panel-body">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Subject</th>
              <th>Batches</th>
              <th>Students</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((t) => (
              <tr key={t.name}>
                <td>{t.name}</td>
                <td>{t.subject}</td>
                <td className="mono-num">{t.batches}</td>
                <td className="mono-num">{t.students}</td>
                <td>
                  <span className={`badge ${t.status === 'Active' ? 'badge-success' : 'badge-warn'}`}>
                    {t.status}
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

function Students() {
  return (
    <div className="panel">
      <div className="panel-head">
        <h2>Student directory</h2>
        <button className="action-btn action-btn-primary">+ Enroll student</button>
      </div>
      <div className="panel-body">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Batch</th>
              <th>Attendance</th>
              <th>Latest result</th>
              <th>Fee status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.name}>
                <td>{s.name}</td>
                <td>{s.batch}</td>
                <td className="mono-num">{s.attendance}</td>
                <td className="mono-num">{s.result}</td>
                <td>
                  <span className={`badge ${s.fee === 'Paid' ? 'badge-success' : 'badge-danger'}`}>{s.fee}</span>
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
        <h2>Fee collection by batch</h2>
        <span className="panel-head-sub">Current term</span>
      </div>
      <div className="panel-body">
        <table className="data-table">
          <thead>
            <tr>
              <th>Batch</th>
              <th>Collected</th>
              <th>Pending</th>
              <th>Next due date</th>
            </tr>
          </thead>
          <tbody>
            {feeRows.map((f) => (
              <tr key={f.batch}>
                <td>{f.batch}</td>
                <td className="mono-num">{f.collected}</td>
                <td className="mono-num">{f.pending}</td>
                <td>{f.dueDate}</td>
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
