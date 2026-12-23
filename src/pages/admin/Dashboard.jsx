import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [professionals, setProfessionals] = useState([])
  const [services, setServices] = useState([])

  // Load data when component mounts
  useEffect(() => {
    // Simulate data loading
    const mockAppointments = [
      {
        id: 1,
        date: '2024-01-15',
        time: '14:30',
        service: 'Cortes + Hidratação',
        professional: 'Mariana Cabeleireira',
        status: 'Pendente',
        client: 'Ana Silva',
        createdAt: '2024-01-10',
      },
      {
        id: 2,
        date: '2024-01-18',
        time: '10:00',
        service: 'Manicure',
        professional: 'Fernanda Manicure',
        status: 'Confirmado',
        client: 'Carlos Oliveira',
        createdAt: '2024-01-15',
      },
      {
        id: 3,
        date: '2024-01-20',
        time: '15:30',
        service: 'Limpeza de Pele',
        professional: 'Carolina Esteticista',
        status: 'Cancelado',
        client: 'Maria Souza',
        createdAt: '2024-01-18',
      },
    ]

    const mockProfessionals = [
      { id: 1, name: 'Mariana Cabeleireira', specialties: ['Cortes', 'Hidratação'] },
      { id: 2, name: 'Fernanda Manicure', specialties: ['Manicure', 'Pintura'] },
      { id: 3, name: 'Carolina Esteticista', specialties: ['Limpeza de Pele'] },
    ]

    const mockServices = [
      { id: 1, name: 'Cortes', duration: 45, price: 45, category: 'Cabelo' },
      { id: 2, name: 'Hidratação', duration: 60, price: 85, category: 'Cabelo' },
      { id: 3, name: 'Manicure', duration: 30, price: 35, category: 'Unhas' },
      { id: 4, name: 'Pintura', duration: 20, price: 25, category: 'Unhas' },
      { id: 5, name: 'Limpeza de Pele', duration: 75, price: 120, category: 'Estética' },
      { id: 6, name: 'Sobrancelha', duration: 20, price: 30, category: 'Sobrancelhas' },
    ]

    // Simulate async loading
    setTimeout(() => {
      setAppointments(mockAppointments)
      setProfessionals(mockProfessionals)
      setServices(mockServices)
      setLoading(false)
    }, 1000)
  }, [])

  const statusOptions = ['Pendente', 'Confirmado', 'Concluído', 'Cancelado']

  const handleStatusChange = (appointmentId, newStatus) => {
    setAppointments((prev) =>
      prev.map((appt) =>
        appt.id === appointmentId ? { ...appt, status: newStatus } : appt
      )
    )
  }

  const handleManualBooking = () => {
    // In a real app, this would open a form
    alert('Formulário de agendamento manual será implementado')
  }

  const handleServiceEdit = (serviceId) => {
    // In a real app, this would open an edit form
    alert('Edição de serviço será implementada')
  }

  const handleProfessionalEdit = (professionalId) => {
    // In a real app, this would open an edit form
    alert('Edição de profissional será implementada')
  }

  if (loading) {
    return (
      <div className="container py-12">
        <p className="text-center">Carregando o painel administrativo...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="container py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-lg font-bold">Studio Maria</Link>
          <div>
            <Link to="/admin/login" className="ml-4 text-gray-500 hover:underline">Sair</Link>
          </div>
        </div>
      </nav>

      <main className="container py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Dashboard Administrativo</h2>

        <div className="flex mb-8">
          <div className="w-1/3 mr-4">
            <div className="bg-white p-6 rounded-lg shadow mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Agenda Diária</h3>
              <p className="text-gray-600 text-sm mb-2">Visualização clara dos agendamentos do dia</p>
              <Link to="/admin" className="btn btn-secondary mt-4 w-full">
                Ver todas as consultas
              </Link>
            </div>
          </div>

          <div className="w-1/3">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Configurações</h3>
              <p className="text-gray-600 text-sm mb-2">Gerencie serviços, profissionais e horários</p>
              <Link to="/admin/services" className="btn btn-secondary mt-4 w-full">
                Gerenciar Serviços
              </Link>
              <Link to="/admin/professionals" className="btn btn-secondary mt-2 w-full">
                Gerenciar Profissionais
              </Link>
              <Link to="/admin/schedule" className="btn btn-secondary mt-2 w-full">
                Configurar Horários
              </Link>
            </div>
          </div>
        </div>

        {/* Appointments List */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Agenda Diária</h3>
          <p className="text-gray-600 text-sm mb-2">Visualização clara dos agendamentos do dia filtrados por profissional ou geral</p>

          <div className="flex mb-4">
            <select className="border rounded p-2 w-full" onChange={(e) => {
              const status = e.target.value
              // Filter appointments by status
            }}>
              <option>Todos</option>
              <option>Pendente</option>
              <option>Confirmado</option>
              <option>Concluído</option>
              <option>Cancelado</option>
            </select>
            <Link to="/admin/manual" className="btn btn-primary ml-2">
              Criar Agendamento Manual
            </Link>
          </div>

          <div className="space-y-4">
            {appointments.length > 0 ? (
              <div className="space-y-3">
                {appointments.map((appt) => (
                  <div key={appt.id} className="p-4 border rounded-lg bg-white shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-medium text-gray-900">{appt.service}</span>
                      <span className="text-sm text-gray-400">{appt.status}</span>
                    </div>
                    <p className="text-gray-600 text-sm">
                      <span className="font-bold">Data:</span> {appt.date}
                    </p>
                    <p className="text-gray-600 text-sm">
                      <span className="font-bold">Horário:</span> {appt.time}
                    </p>
                    <p className="text-gray-600 text-sm">
                      <span className="font-bold">Profissional:</span> {appt.professional}
                    </p>
                    <p className="text-gray-600 text-sm">
                      <span className="font-bold">Cliente:</span> {appt.client}
                    </p>
                    <div className="mt-2">
                      <select
                        className="border rounded p-1 w-48"
                        onChange={(e) => statusOptions.includes(e.target.value) && handleStatusChange(appt.id, e.target.value)}
                      >
                        <option value="">Status</option>
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center">Nenhum agendamento encontrado.</p>
            )}
          </div>
        </div>

        {/* Services Management */}
        <div className="bg-white p-6 rounded-lg shadow mt-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Serviços</h3>
          <p className="text-gray-600 text-sm mb-2">CRUD completo para adicionar/editar/desativar serviços</p>
          <Link to="/admin/services" className="btn btn-primary mt-4 w-full">
            Gerenciar Serviços
          </Link>
        </div>

        {/* Professionals Management */}
        <div className="bg-white p-6 rounded-lg shadow mt-4">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Profissionais</h3>
          <p className="text-gray-600 text-sm mb-2">CRUD de profissionais e vínculo de quais serviços cada profissional realiza</p>
          <Link to="/admin/professionals" className="btn btn-primary mt-4 w-full">
            Gerenciar Profissionais
          </Link>
        </div>

        {/* Schedule Configuration */}
        <div className="bg-white p-6 rounded-lg shadow mt-4">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Configuração de Horários</h3>
          <p className="text-gray-600 text-sm mb-2">Defina horário de abertura, fechamento e intervalo de almoço por dia da semana</p>
          <Link to="/admin/schedule" className="btn btn-primary mt-4 w-full">
            Configurar Horários
          </Link>
        </div>
      </main>
    </div>
  )
}