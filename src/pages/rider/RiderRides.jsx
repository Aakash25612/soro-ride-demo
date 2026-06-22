import { rideHistory } from '../../data/mockData'

export default function RiderRides() {
  return (
    <div className="mobile-page">
      <header className="app-header"><h1>Your rides</h1></header>
      {rideHistory.map((r) => (
        <div key={r.id} className="history-card">
          <div className="history-top">
            <span className="history-date">{r.date}</span>
            <span className="badge completed">{r.status}</span>
          </div>
          <p className="history-route">{r.from} → {r.to}</p>
          <strong className="history-fare">{r.fare}</strong>
        </div>
      ))}
    </div>
  )
}
