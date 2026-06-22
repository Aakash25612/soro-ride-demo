import { Link } from 'react-router-dom'
import { Clock, MapPin, Navigation, Search } from 'lucide-react'
import { recentPlaces, towns } from '../../data/mockData'

export default function RiderHome() {
  return (
    <div className="mobile-page">
      <header className="app-header">
        <div>
          <p className="greeting">Good afternoon</p>
          <h1>Where to?</h1>
        </div>
        <span className="town-badge">Soro</span>
      </header>

      <div className="map-placeholder">
        <div className="map-grid" />
        <div className="map-pin pickup"><MapPin size={16} /> You</div>
        <div className="map-route" />
        <Navigation size={20} className="map-locate" />
      </div>

      <div className="search-card">
        <Search size={20} className="search-icon" />
        <Link to="/rider/book" className="search-input">Search destination in Soro, Gopalpur, Bahanaga...</Link>
      </div>

      <section className="section">
        <h2 className="section-title">Recent places</h2>
        {recentPlaces.map((p) => (
          <Link key={p.id} to="/rider/book" className="place-row">
            <div className="place-icon"><Clock size={18} /></div>
            <div>
              <strong>{p.name}</strong>
              <span>{p.area}</span>
            </div>
          </Link>
        ))}
      </section>

      <section className="section">
        <h2 className="section-title">Service areas</h2>
        <div className="town-row">
          {towns.map((t) => (
            <span key={t} className="town-chip">{t}</span>
          ))}
        </div>
      </section>
    </div>
  )
}
