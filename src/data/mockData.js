export const platform = { name: 'SoroGo', tagline: 'Bike rides for Soro, Gopalpur & Bahanaga' }

export const roles = {
  rider: {
    id: 'r1',
    role: 'rider',
    name: 'Priya Patnaik',
    phone: '+91 98765 43210',
    email: 'rider@demo.in',
    password: 'demo123',
  },
  driver: {
    id: 'd1',
    role: 'driver',
    name: 'Ramesh Das',
    phone: '+91 91234 56789',
    email: 'driver@demo.in',
    password: 'demo123',
    vehicle: 'Hero Splendor',
    plate: 'OD-14-A-4521',
    rating: 4.8,
    trips: 1240,
  },
}

export const towns = ['Soro', 'Gopalpur', 'Bahanaga']

export const recentPlaces = [
  { id: 'p1', name: 'Soro Bus Stand', area: 'Soro', type: 'landmark' },
  { id: 'p2', name: 'Gopalpur Beach Road', area: 'Gopalpur', type: 'popular' },
  { id: 'p3', name: 'Bahanaga Railway Station', area: 'Bahanaga', type: 'landmark' },
  { id: 'p4', name: 'Balasore Medical College', area: 'Soro', type: 'hospital' },
]

export const rideOptions = [
  { id: 'bike', name: 'Bike Taxi', desc: 'Quick & affordable', eta: '3 min', price: '₹35', icon: 'bike' },
  { id: 'bike-plus', name: 'Bike Plus', desc: 'Helmet & rain cover', eta: '5 min', price: '₹45', icon: 'bike' },
]

export const activeRide = {
  id: 'RIDE-2847',
  status: 'driver_arriving',
  pickup: 'Soro Bus Stand, Main Road',
  drop: 'Gopalpur Beach Road',
  driver: 'Ramesh Das',
  vehicle: 'Hero Splendor · OD-14-A-4521',
  otp: '4829',
  eta: '4 min',
  fare: '₹85',
}

export const rideHistory = [
  { id: 'h1', date: 'Today', from: 'Bahanaga Market', to: 'Soro Bus Stand', fare: '₹42', status: 'completed' },
  { id: 'h2', date: 'Yesterday', from: 'Gopalpur Beach', to: 'Balasore Town', fare: '₹120', status: 'completed' },
  { id: 'h3', date: 'Jun 20', from: 'Soro College', to: 'Bahanaga Station', fare: '₹55', status: 'completed' },
]

export const driverRequests = [
  { id: 'req1', pickup: 'Soro Bus Stand', drop: 'Gopalpur Beach', distance: '8.2 km', fare: '₹85', rider: 'Priya P.' },
  { id: 'req2', pickup: 'Bahanaga Market', drop: 'Soro Hospital', distance: '5.1 km', fare: '₹52', rider: 'Amit S.' },
]

export const driverEarnings = {
  today: '₹680',
  week: '₹4,240',
  trips: 12,
  online: '6h 20m',
}

export const driverTrips = [
  { id: 't1', time: '2:30 PM', from: 'Soro', to: 'Gopalpur', fare: '₹85' },
  { id: 't2', time: '12:15 PM', from: 'Bahanaga', to: 'Soro', fare: '₹48' },
  { id: 't3', time: '10:00 AM', from: 'Gopalpur', to: 'Bahanaga', fare: '₹62' },
]
