import { Link } from 'react-router-dom'
import { Bike, MapPin } from 'lucide-react'
import { rideOptions } from '../../data/mockData'

export default function RiderBook() {
  return (
    <div className="mobile-page">
      <header className="page-bar">
        <Link to="/rider" className="back-link">← Back</Link>
        <h1>Book ride</h1>
      </header>

      <div className="route-card">
        <div className="route-line">
          <span className="dot green" />
          <div>
            <span className="route-label">Pickup</span>
            <strong>Soro Bus Stand, Main Road</strong>
          </div>
        </div>
        <div className="route-divider" />
        <div className="route-line">
          <span className="dot red" />
          <div>
            <span className="route-label">Drop</span>
            <strong>Gopalpur Beach Road</strong>
          </div>
        </div>
        <button type="button" className="btn-text"><MapPin size={14} /> Change locations</button>
      </div>

      <section className="section">
        <h2 className="section-title">Choose ride</h2>
        {rideOptions.map((o) => (
          <Link key={o.id} to="/rider/tracking" className="ride-option">
            <div className="ride-option-icon"><Bike size={28} /></div>
            <div className="ride-option-info">
              <strong>{o.name}</strong>
              <span>{o.desc} · {o.eta} away</span>
            </div>
            <strong className="ride-price">{o.price}</strong>
          </Link>
        ))}
      </section>

      <Link to="/rider/tracking" className="btn btn-dark btn-full">Confirm bike taxi</Link>
    </div>
  )
}
