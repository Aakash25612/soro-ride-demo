import { Link } from 'react-router-dom'
import { ArrowRight, Bike, MapPin, Navigation, Shield } from 'lucide-react'
import { towns } from '../data/mockData'
import { BrandMark } from '../components/AppShell'

export default function Landing() {
  return (
    <div className="landing">
      <nav className="landing-nav">
        <BrandMark />
        <Link to="/login" className="btn btn-dark btn-sm">Get started</Link>
      </nav>

      <section className="hero">
        <p className="hero-label">Ride-hailing for Odisha</p>
        <h1>Bike taxis in Soro, Gopalpur & Bahanaga</h1>
        <p className="hero-sub">
          Book affordable bike rides, track your driver live, and get around town safely — built for local communities.
        </p>
        <div className="hero-actions">
          <Link to="/login" className="btn btn-dark">Book a ride</Link>
          <Link to="/login" className="btn btn-outline">Drive with us</Link>
        </div>
        <div className="town-pills">
          {towns.map((t) => (
            <span key={t} className="town-pill"><MapPin size={14} /> {t}</span>
          ))}
        </div>
      </section>

      <section className="features">
        {[
          { icon: Bike, title: 'Bike taxi', desc: 'Fast, affordable rides on two-wheelers with verified local drivers.' },
          { icon: Navigation, title: 'Live tracking', desc: 'Real-time GPS tracking from pickup to drop-off.' },
          { icon: Shield, title: 'Safe & reliable', desc: 'OTP verification, driver ratings, and trip history.' },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="feature-card">
            <div className="feature-icon"><Icon size={22} /></div>
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </section>

      <section className="roles-section">
        <h2>Two apps, one platform</h2>
        <div className="roles-grid">
          <Link to="/login" className="role-card">
            <h3>Rider app</h3>
            <p>Search destinations, choose bike taxi, track ride, pay & rate.</p>
            <span className="card-link">Try rider demo <ArrowRight size={14} /></span>
          </Link>
          <Link to="/login" className="role-card driver">
            <h3>Driver app</h3>
            <p>Go online, accept requests, navigate, and track daily earnings.</p>
            <span className="card-link">Try driver demo <ArrowRight size={14} /></span>
          </Link>
        </div>
      </section>

      <footer className="landing-footer">SoroGo · Soro · Gopalpur · Bahanaga</footer>
    </div>
  )
}
