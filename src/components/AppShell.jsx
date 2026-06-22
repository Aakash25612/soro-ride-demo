import { NavLink, Outlet } from 'react-router-dom'
import { Bike, Clock, Home, User } from 'lucide-react'

const riderTabs = [
  { to: '/rider', label: 'Home', icon: Home, end: true },
  { to: '/rider/rides', label: 'Rides', icon: Clock },
  { to: '/rider/profile', label: 'Profile', icon: User },
]

const driverTabs = [
  { to: '/driver', label: 'Home', icon: Home, end: true },
  { to: '/driver/earnings', label: 'Earnings', icon: Clock },
  { to: '/driver/profile', label: 'Profile', icon: User },
]

export default function AppShell({ role }) {
  const tabs = role === 'driver' ? driverTabs : riderTabs

  return (
    <div className="app-shell">
      <div className="app-content"><Outlet /></div>
      <nav className="bottom-nav">
        {tabs.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive ? 'tab active' : 'tab')}>
            <Icon size={22} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

export function BrandMark() {
  return (
    <span className="brand">
      <Bike size={22} className="brand-icon" />
      SoroGo
    </span>
  )
}
