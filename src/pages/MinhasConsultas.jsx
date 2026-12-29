import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function MinhasConsultas() {
  const [phone, setPhone] = useState('')
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const searchAppointments = async () => {
    setLoading(true)
    setError('')

    if (!phone) {
      setError('Por favor, informe seu número de telefone ou email')
      setLoading(false)
      return
    }

    // In a real app, this would call the Supabase backend
    // For now, simulate with a timeout
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Simulated response - in real app, this would be from Supabase
    const mockAppointments = [
      {
        id: 1,
        date: '2024-01-15',
        time: '14:30',
        service: 'Cortes + Hidratação',
        professional: 'Mariana Cabeleireira',
        status: 'Confirmado',
      },
      {
        id: 2,
        date: '2024-01-20',
        time: '10:00',
        service: 'Manicure',
        professional: 'Fernanda Manicure',
        status: 'Pendente',
      },
    ]

    setAppointments(mockAppointments)
    setLoading(false)
  }

  const cancelAppointment = async (appointmentId) => {
    setLoading(true)
    setError('')

    await new Promise((resolve) => setTimeout(resolve, 1000))

    // In a real app, call Supabase to cancel
    setAppointments(appointments.filter((a) => a.id !== appointmentId))
    setLoading(false)
    alert('Agendamento cancelado com sucesso!')
  }

  return (
    <section className="min-h-screen bg-gray-50">
      <nav className="container py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-lg font-bold">Studio Maria</Link>
          <div>
            <Link to="/agendar" className="ml-4 text-blue-600 hover underline">Agendar</Link>
            <Link to="/minhas-consultas" className="ml-4 text-blue-600 hover underline">Minhas Consultas</Link>
          </div>
        </div>
      </nav>

      <main className="container py-12">
        <div className="max-w-md mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Minhas Consultas</h2>

          {/* Search form */}
          <div className="bg-white p-6 rounded-lg shadow mb-8">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Telefone ou Email
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+55 11 98765-4321"
                  className="border rounded w-full p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                onClick={searchAppointments}
                className="btn btn-secondary col-span-2"
              >
                Buscar
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-4 p-3 rounded bg-red-100 text-red-800">
              {error}
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="mb-4 p-3 rounded bg-blue-100 text-blue-800">
              Carregando...
            </div>
          )}

          {/* Appointments list */}
          {appointments.length > 0 ? (
            <div>
              <p className="text-gray-500 text-sm mb-4">
                Próximos agendamentos:
              </p>
              <div className="space-y-4">
                {appointments.map((appt) => (
                  <div key={appt.id} className="p-4 rounded-lg bg-white shadow">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-medium text-gray-900">
                        {appt.service}
                      </span>
                      <span className="text-sm text-gray-400">
                        {appt.status}
                      </span>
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
                    {appt.status !== 'Confirmado' && (
                      <button
                        onClick={() => cancelAppointment(appt.id)}
                        className="mt-2 btn btn-secondary w-full text-sm"
                      >
                        Cancelar
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="pt-8 text-center">
              <p className="text-gray-500">
                Nenhum agendamento encontrado. Use o formulário acima para buscar.
              </p>
              <Link to="/agendar" className="mt-4 text-blue-600 hover underline">
                Faça um novo agendamento
              </Link>
            </div>
          )}
        </div>
      </main>
    </section>
  )
}