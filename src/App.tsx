import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Landing } from './pages/Landing'
import { Auth } from './pages/Auth'
import { Dashboard } from './pages/Dashboard'
import { ReportPage } from './pages/ReportPage'
import { Explore } from './pages/Explore'
import { MatchInsights } from './pages/MatchInsights'
import { Notifications } from './pages/Notifications'
import { Profile } from './pages/Profile'
import { Admin } from './pages/Admin'
import { AppShell } from './components/AppShell'

export default function App() {
  const [demoSession, setDemoSession] = useState(() => localStorage.getItem('findora-demo-session') === 'true')
  const location = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [location.pathname])
  const guard = (page: React.ReactElement) => demoSession ? <AppShell>{page}</AppShell> : <Navigate to="/auth/signin" />

  return <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/auth/:mode" element={<Auth setDemoSession={setDemoSession} />} />
    <Route path="/app" element={guard(<Dashboard />)} />
    <Route path="/app/report/:type" element={guard(<ReportPage />)} />
    <Route path="/app/explore" element={<AppShell><Explore /></AppShell>} />
    <Route path="/app/matches" element={guard(<MatchInsights />)} />
    <Route path="/app/notifications" element={guard(<Notifications />)} />
    <Route path="/app/profile" element={guard(<Profile setDemoSession={setDemoSession} />)} />
    <Route path="/app/admin" element={guard(<Admin />)} />
    <Route path="*" element={<Navigate to="/" />} />
  </Routes>
}
