import { driverEarnings, driverTrips } from '../../data/mockData'

export default function DriverEarnings() {
  return (
    <div className="mobile-page">
      <header className="app-header"><h1>Earnings</h1></header>

      <div className="earnings-hero">
        <span>This week</span>
        <strong>{driverEarnings.week}</strong>
        <p>{driverEarnings.trips} trips completed</p>
      </div>

      <section className="section">
        <h2 className="section-title">Today's trips</h2>
        {driverTrips.map((t) => (
          <div key={t.id} className="trip-row">
            <div>
              <strong>{t.from} → {t.to}</strong>
              <span>{t.time}</span>
            </div>
            <strong className="trip-fare">{t.fare}</strong>
          </div>
        ))}
      </section>

      <button type="button" className="btn btn-dark btn-full">Withdraw to bank</button>
    </div>
  )
}
