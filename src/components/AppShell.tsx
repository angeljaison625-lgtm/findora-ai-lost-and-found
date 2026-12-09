import { ReactNode } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Bell, Compass, LayoutDashboard, Map, Search, ShieldCheck, Sparkles, UserRound, Workflow } from 'lucide-react'

export function Logo({compact=false}:{compact?:boolean}) { return <Link className="brand" to="/"><span className="logo-mark"><Search size={15}/><span/></span>{!compact&&<span>FINDORA</span>}</Link> }

export function AppShell({children}:{children:ReactNode}) {
  const nav=[['/app','Dashboard',LayoutDashboard],['/app/explore','Discover',Compass],['/app/matches','AI Matches',Sparkles],['/app/notifications','Notifications',Bell],['/app/profile','Profile',UserRound],['/app/admin','Admin',ShieldCheck]]
  return <div className="app-shell"><aside className="sidebar"><Logo/><nav>{nav.map(([to,label,Icon]:any)=><NavLink key={to} to={to} className={({isActive})=>isActive?'active':''}><Icon size={18}/><span>{label}</span></NavLink>)}</nav><div className="sidebar-user"><div class="avatar">AJ</div><div><strong>Alex Jordan</strong><small>Demo account</small></div></div></aside><main className="app-main"><header className="app-topbar"><div className="mobile-brand"><Logo/></div><div className="search-mini"><Search size={16}/><span>Search reports</span></div><Link className="icon-btn" to="/app/notifications"><Bell size={18}/><i/></Link></header><div className="app-content">{children}</div></main></div>
}
