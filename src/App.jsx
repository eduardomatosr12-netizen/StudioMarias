import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { useAuth } from './lib/AuthContext'

// Public pages
import LandingPage from './pages/LandingPage'
import BookingFlow from './pages/BookingFlow'
import MinhasConsultas from './pages/MinhasConsultas'
import Showcase from './pages/Showcase' // novo

// Protected (admin) pages
import AdminLogin from './pages/admin/AuthPage'
import AdminDashboard from './pages/admin/Dashboard'
import AdminServices from './pages/admin/Services'
import AdminProfessionals from './pages/admin/Professionals'
import AdminSchedule from './pages/admin/ScheduleConfig'

export default function App() {
  const { user, supabase } = useAuth()

  return (
    <Router>
      <nav className="container">
        <Link to="/" className="text-lg font-bold">Studio Maria</Link>
        <Link to="/agendar" className="ml-4 text-blue-600 hover:underline">Agendar</Link>
        <Link to="/minhas-consultas" className="ml-4 text-blue-600 hover:underline">Minhas Consultas</Link>
        <Link to="/showcase" className="ml-4 text-blue-600 hover:underline">Design System</Link>

        {user ? (
          <>
            <span className="ml-2">Bem-vinda, {user.email}</span>
            <button onClick={() => supabase.auth.signOut()} className="ml-2 bg-pink-400 text-white rounded-xl px-4 py-2 hover:bg-pink-500 focus:outline-none focus:ring-2 focus:ring-[var(--pink-500)]">
              Sair
            </button>
          </>
        ) : (
          <Link to="/admin/login" className="ml-4 text-blue-600 hover:underline">Painel Admin</Link>
        )}
      </nav>

      <main className="container">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/showcase" element={<Showcase />} />
          <Route path="/agendar" element={<BookingFlow />} />
          <Route path="/minhas-consultas" element={<MinhasConsultas />} />

          {/* Admin protected routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/services" element={<AdminServices />} />
          <Route path="/admin/professionals" element={<AdminProfessionals />} />
          <Route path="/admin/schedule" element={<AdminSchedule />} />
        </Routes>
      </main>
    </Router>
  )
}