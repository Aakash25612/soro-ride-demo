import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
import AppShell from './components/AppShell'
import Landing from './pages/Landing'
import Login from './pages/Login'
import RiderHome from './pages/rider/RiderHome'
import RiderBook from './pages/rider/RiderBook'
import RiderTracking from './pages/rider/RiderTracking'
import RiderRides from './pages/rider/RiderRides'
import RiderProfile from './pages/rider/RiderProfile'
import DriverHome from './pages/driver/DriverHome'
import DriverEarnings from './pages/driver/DriverEarnings'
import DriverProfile from './pages/driver/DriverProfile'

function Guard({ role, children }) {
  const { currentUser } = useApp()
  if (!currentUser) return <Navigate to="/login" replace />
  if (currentUser.role !== role) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />

          <Route path="/rider" element={<Guard role="rider"><AppShell role="rider" /></Guard>}>
            <Route index element={<RiderHome />} />
            <Route path="book" element={<RiderBook />} />
            <Route path="tracking" element={<RiderTracking />} />
            <Route path="rides" element={<RiderRides />} />
            <Route path="profile" element={<RiderProfile />} />
          </Route>

          <Route path="/driver" element={<Guard role="driver"><AppShell role="driver" /></Guard>}>
            <Route index element={<DriverHome />} />
            <Route path="earnings" element={<DriverEarnings />} />
            <Route path="profile" element={<DriverProfile />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
