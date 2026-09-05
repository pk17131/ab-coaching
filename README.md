# AB Coaching — Multi-Panel Coaching Platform Frontend

A React (Vite) frontend for a coaching institute with three separate login panels:
**Admin**, **Teacher**, and **Student** — built with plain CSS (no Tailwind/UI kit).

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

To create a production build:

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/
    DashboardShell.jsx     shared sidebar + topbar layout for all 3 panels
    ProtectedRoute.jsx      route guard based on logged-in role
  context/
    AuthContext.jsx         mock auth (login/logout, demo users, localStorage session)
  pages/
    Landing.jsx             marketing homepage with links to the 3 logins
    Login.jsx                shared login form, themed per role via :role param
    AdminDashboard.jsx      overview, teachers, students, fee collection
    TeacherDashboard.jsx    overview, classes, attendance marking, post results
    StudentDashboard.jsx    overview, timetable, results, fee status
    NotFound.jsx
  styles/
    tokens.css               color / type / spacing design tokens
    global.css                reset + base styles
    landing.css, login.css, dashboard.css
```

## Demo logins

| Role    | Email                    | Password    |
|---------|--------------------------|-------------|
| Admin   | admin@abcoaching.in      | admin123    |
| Teacher | teacher@abcoaching.in    | teach123    |
| Student | student@abcoaching.in    | student123  |

Each login page has a "Fill demo login" button that fills these in for you.

## Notes

- Authentication is **mocked** entirely on the frontend (see `src/context/AuthContext.jsx`)
  for demo purposes — there is no backend. Session is kept in `localStorage` so a refresh
  keeps you logged in; wire up a real API in `login()` when you're ready to connect a backend.
- Routing is handled with `react-router-dom` v6. Each panel is guarded by `ProtectedRoute`,
  which redirects to the matching `/login/:role` page if you're not authenticated as that role.
- All styling is plain CSS files (one per page/section) using CSS custom properties defined
  in `src/styles/tokens.css` — no CSS framework.
- Dashboard content (student lists, marks, fee data, etc.) is static sample data meant to be
  replaced with real API calls.
