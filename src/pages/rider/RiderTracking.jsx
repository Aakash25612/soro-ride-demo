import { Link } from 'react-router-dom'
import { Bike, Phone, Star } from 'lucide-react'
import { activeRide } from '../../data/mockData'

export default function RiderTracking() {
  const ride = activeRide

  return (
    <div className="mobile-page tracking-page">
      <div className="map-placeholder tall">
        <div className="map-grid" />
        <div className="driver-marker"><Bike size={24} /></div>
        <div className="eta-badge">{ride.eta}</div>
      </div>

      <div className="tracking-sheet">
        <div className="sheet-handle" />
        <p className="ride-status">Driver arriving · {ride.eta}</p>

        <div className="driver-card">
          <div className="driver-avatar">R</div>
          <div className="driver-info">
            <strong>{ride.driver}</strong>
            <span>{ride.vehicle}</span>
            <span className="driver-rating"><Star size={12} fill="currentColor" /> 4.8</span>
          </div>
          <button type="button" className="call-btn"><Phone size={18} /></button>
        </div>

        <div className="otp-box">
          <span>Share OTP with driver</span>
          <strong>{ride.otp.split('').map((d, i) => <span key={i} className="otp-digit">{d}</span>)}</strong>
        </div>

        <div className="trip-summary">
          <div><span>From</span><strong>{ride.pickup}</strong></div>
          <div><span>To</span><strong>{ride.drop}</strong></div>
          <div><span>Fare</span><strong className="fare">{ride.fare}</strong></div>
        </div>

        <Link to="/rider/rides" className="btn btn-outline btn-full">Cancel ride</Link>
      </div>
    </div>
  )
}
