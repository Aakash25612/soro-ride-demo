import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { roles } from '../data/mockData'
import { BrandMark } from '../components/AppShell'

const redirects = { rider: '/rider', driver: '/driver' }

export default function Login() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const email = phone.includes('@') ? phone : (phone.includes('driver') ? roles.driver.email : roles.rider.email)
    const result = login(email, password || 'demo123')
    if (!result.ok) { setError(result.error); return }
    navigate(redirects[result.role])
  }

  const quickLogin = (key) => {
    const user = roles[key]
    const result = login(user.email, user.password)
    if (result.ok) navigate(redirects[result.role])
  }

  return (
    <div className="login-page">
      <Link to="/" className="login-brand"><BrandMark /></Link>
      <div className="login-card">
        <h1>Welcome</h1>
        <p className="login-sub">Sign in to book or drive bike taxis</p>

        <div className="role-presets">
          <button type="button" className="preset-btn" onClick={() => quickLogin('rider')}>
            <strong>Rider</strong>
            <span>Priya Patnaik · Book rides in Soro area</span>
          </button>
          <button type="button" className="preset-btn driver" onClick={() => quickLogin('driver')}>
            <strong>Driver</strong>
            <span>Ramesh Das · Bike taxi partner</span>
          </button>
        </div>

        <form className="login-form" onSubmit={submit}>
          {error && <div className="form-error">{error}</div>}
          <label>
            Phone or email
            <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" />
          </label>
          <label>
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="demo123" />
          </label>
          <button type="submit" className="btn btn-dark btn-full">Continue</button>
        </form>
        <p className="login-hint">Demo password: <code>demo123</code> · <Link to="/">Back</Link></p>
      </div>
    </div>
  )
}
