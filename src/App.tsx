import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Bell, Compass, LayoutDashboard, Map, Search, ShieldCheck, Settings, Sparkles, UserRound, Users, Workflow } from 'lucide-react'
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
  const [demoSession, setDemoSession] = useState<boolean>(() => localStorage.getItem('findora-demo-session') === 'true')
  const location = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [location.pathname])
  const protectedProps = { demoSession, setDemoSession }

  return <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/auth/:mode" element={<Auth setDemoSession={setDemoSession} />} />
    <Route path="/app" element={demoSession ? <AppShell><Dashboard /></AppShell> : <Navigate to="/auth/signin" />} />
    <Route path="/app/report/:type" element={demoSession ? <AppShell><ReportPage /></AppShell> : <Navigate to="/auth/signin" />} />
    <Route path="/app/explore" element={<AppShell><Explore /></AppShell>} />
    <Route path="/app/matches" element={demoSession ? <AppShell><MatchInsights /></AppShell> : <Navigate to="/auth/signin" />} />
    <Route path="/app/notifications" element={demoSession ? <AppShell><Notifications /></AppShell> : <Navigate to="/auth/signin" />} />
    <Route path="/app/profile" element={demoSession ? <AppShell><Profile setDemoSession={setDemoSession} /></AppShell> : <Navigate to="/auth/signin" />} />
    <Route path="/app/admin" element={demoSession ? <AppShell><Admin /></AppShell> : <Navigate to="/auth/signin" />} />
    <Route path="*" element={<Navigate to="/" />} />
  </Routes>
}
