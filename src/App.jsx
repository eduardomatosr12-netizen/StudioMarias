import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { useAuth } from './lib/AuthContext'

// Public pages
import LandingPage from './pages/LandingPage'
import BookingFlow from './pages/BookingFlow'
import MinhasConsultas from './pages/MinhasConsultas'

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
        <Link to="/">Studio Maria</Link>
        <Link to="/agendar">Agendar Horário</Link>
        <Link to="/minhas-consultas">Minhas Consultas</Link>

        {user ? (
          <>
            <span>Bem-vindo, {user.email}</span>
            <button onClick={() => supabase.auth.signOut()}>Sair</button>
          </>
        ) : (
          <>
            <Link to="/admin/login">Painel Admin</Link>
          </>
        )}
      </nav>

      <main className="container">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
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