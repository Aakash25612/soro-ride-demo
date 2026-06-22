import { LogOut, Star } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

export default function DriverProfile() {
  const { currentUser, logout } = useApp()
  const navigate = useNavigate()

  return (
    <div className="mobile-page">
      <header className="app-header"><h1>Profile</h1></header>
      <div className="profile-card">
        <div className="profile-avatar driver">{currentUser.name.charAt(0)}</div>
        <strong>{currentUser.name}</strong>
        <span>{currentUser.phone}</span>
        <span className="vehicle-tag">{currentUser.vehicle} · {currentUser.plate}</span>
        <span className="rating-tag"><Star size={14} fill="currentColor" /> {currentUser.rating} · {currentUser.trips} trips</span>
      </div>
      <div className="menu-list">
        {['Documents', 'Vehicle details', 'Help & support', 'Safety toolkit'].map((item) => (
          <button key={item} type="button" className="menu-item">{item}</button>
        ))}
        <button type="button" className="menu-item danger" onClick={() => { logout(); navigate('/') }}>
          <LogOut size={18} /> Sign out
        </button>
      </div>
    </div>
  )
}
