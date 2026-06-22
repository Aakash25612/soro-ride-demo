import { useState } from 'react'
import { MapPin, Navigation } from 'lucide-react'
import { driverEarnings, driverRequests } from '../../data/mockData'

export default function DriverHome() {
  const [online, setOnline] = useState(true)

  return (
    <div className="mobile-page">
      <header className="app-header driver">
        <div>
          <p className="greeting">Driver partner</p>
          <h1>{online ? 'You\'re online' : 'You\'re offline'}</h1>
        </div>
        <button type="button" className={`online-toggle ${online ? 'on' : ''}`} onClick={() => setOnline(!online)}>
          {online ? 'Online' : 'Go online'}
        </button>
      </header>

      <div className="map-placeholder">
        <div className="map-grid" />
        <Navigation size={20} className="map-locate" />
        {online && <span className="scanning-badge">Finding rides nearby...</span>}
      </div>

      {online && (
        <section className="section">
          <h2 className="section-title">Ride requests</h2>
          {driverRequests.map((req) => (
            <div key={req.id} className="request-card">
              <div className="request-route">
                <div><span className="dot green" /><strong>{req.pickup}</strong></div>
                <div><span className="dot red" /><strong>{req.drop}</strong></div>
              </div>
              <div className="request-meta">
                <span>{req.distance}</span>
                <strong>{req.fare}</strong>
              </div>
              <div className="request-actions">
                <button type="button" className="btn btn-outline btn-sm">Decline</button>
                <button type="button" className="btn btn-dark btn-sm">Accept</button>
              </div>
            </div>
          ))}
        </section>
      )}

      <div className="earnings-strip">
        <div><strong>{driverEarnings.today}</strong><span>Today</span></div>
        <div><strong>{driverEarnings.trips}</strong><span>Trips</span></div>
        <div><strong>{driverEarnings.online}</strong><span>Online</span></div>
      </div>
    </div>
  )
}
