import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const initialProfessionals = [
  { id: 1, name: 'Mariana Cabeleireira', specialties: ['Cortes', 'Hidratação'] },
  { id: 2, name: 'Fernanda Manicure', specialties: ['Manicure', 'Pintura'] },
  { id: 3, name: 'Carolina Esteticista', specialties: ['Limpeza de Pele'] },
]

const initialServiceLinks = [
  { serviceId: 1, professionalId: 1 }, // Cortes -> Mariana
  { serviceId: 2, professionalId: 1 }, // Hidratação -> Mariana
  { serviceId: 3, professionalId: 2 }, // Manicure -> Fernanda
  { serviceId: 4, professionalId: 2 }, // Pintura -> Fernanda
  { serviceId: 5, professionalId: 3 }, // Limpeza de Pele -> Carolina
  { serviceId: 6, professionalId: 3 }, // Sobrancelha -> Carolina
]

export default function AdminProfessionals() {
  const [professionals, setProfessionals] = useState(initialProfessionals)
  const [services, setServices] = useState(initialServiceLinks.map((sl) => ({
    id: sl.serviceId,
    name: ['Cortes', 'Hidratação', 'Manicure', 'Pintura', 'Limpeza de Pele', 'Sobrancelhas'][sl.serviceId - 1],
    duration: [45, 60, 30, 20, 75, 20][sl.serviceId - 1],
    price: [45, 85, 35, 25, 120, 30][sl.serviceId - 1],
    category: ['Cabelo', 'Cabelo', 'Unhas', 'Unhas', 'Estética', 'Sobrancelhas'][sl.serviceId - 1],
  })))
  const [newProfessional, setNewProfessional] = useState({
    name: '',
    specialties: [],
  })
  const [editingId, setEditingId] = useState(null)

  const handleSave = () => {
    if (editingId) {
      // Update existing professional
      setProfessionals((prev) =>
        prev.map((p) => (p.id === editingId ? { ...newProfessional, id: p.id } : p))
      )
      setEditingId(null)
    } else {
      // Add new professional
      const newProfessionalWithId = {
        ...newProfessional,
        id: Date.now(),
      }
      setProfessionals([...professionals, newProfessionalWithId])
    }
    // Reset form
    setNewProfessional({ name: '', specialties: [] })
  }

  const handleEdit = (professionalId) => {
    const professional = professionals.find((p) => p.id === professionalId)
    if (professional) {
      setNewProfessional({ ...professional })
      setEditingId(professionalId)
    }
  }

  const handleDelete = (professionalId) => {
    // Also remove service links for this professional
    setProfessionals((prev) => prev.filter((p) => p.id !== professionalId))
    // Reset services state
    setServices(initialServiceLinks.map((sl) => ({
      id: sl.serviceId,
      name: ['Cortes', 'Hidratação', 'Manicure', 'Pintura', 'Limpeza de Pele', 'Sobrancelhas'][sl.serviceId - 1],
      duration: [45, 60, 30, 20, 75, 20][sl.serviceId - 1],
      price: [45, 85, 35, 25, 120, 30][sl.serviceId - 1],
      category: ['Cabelo', 'Cabelo', 'Unhas', 'Unhas', 'Estética', 'Sobrancelhas'][sl.serviceId - 1],
    })))
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="container py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-lg font-bold">Studio Maria</Link>
          <div>
            <Link to="/admin/login" className="ml-4 text-gray-500 hover:underline">Sair</Link>
            <Link to="/admin" className="ml-4 text-gray-500 hover:underline">Dashboard</Link>
          </div>
        </div>
      </nav>

      <main className="container py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Gerenciar Profissionais</h2>

        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Adicionar Nova Profissional</h3>

          <form onSubmit={(e) => {
            e.preventDefault()
            handleSave()
          }}>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nome
                </label>
                <input
                  type="text"
                  value={newProfessional.name}
                  onChange={(e) => setNewProfessional({ ...newProfessional, name: e.target.value })}
                  placeholder="Ex: Mariana Cabeleireira"
                  className="border rounded w-full p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Especialidades (separadas por vírgula)
                </label>
                <input
                  type="text"
                  value={newProfessional.specialties.join(', ')}
                  onChange={(e) =>
                    setNewProfessional({
                      ...newProfessional,
                      specialties: e.target.value.split(',').map((s) => s.trim()).filter((s) => s),
                    })
                  }
                  placeholder="Ex: Cortes, Hidratação"
                  className="border rounded w-full p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="mb-6">
              <button type="submit"
                className={`btn ${editingId ? 'btn-secondary' : 'btn-primary'}`}
              >
                {editingId ? 'Atualizar Profissional' : 'Adicionar Profissional'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null)
                    setNewProfessional({ name: '', specialties: [] })
                  }}
                  className="btn btn-secondary ml-2"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Professionals Table */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Lista de Profissionais</h3>

          <p className="text-gray-600 text-sm mb-4">
            Vincule quais serviços cada profissional realiza.
          </p>

          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-lg shadow">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="p-3 text-left text-gray-600 font-medium">Nome</th>
                  <th className="p-3 text-left text-gray-600 font-medium">Especialidades</th>
                  <th className="p-3 text-left text-gray-600 font-medium">Serviços Vinculados</th>
                  <th className="p-3 text-left text-gray-600 font-medium">Ações</th>
                </tr>
              </thead>
              <tbody>
                {professionals.map((prof) => (
                  <tr key={prof.id} className="border-b border-gray-200">
                    <td className="p-3 font-medium text-gray-900">{prof.name}</td>
                    <td className="p-3 text-sm text-gray-500">
                      {prof.specialties.length > 0 ? prof.specialties.join(', ') : 'Nenhuma'}
                    </td>
                    <td className="p-3 text-sm text-gray-500">
                      {services
                        .filter((s) => initialServiceLinks.some((il) => il.professionalId === prof.id))
                        .map((s) => s.name)
                        .join(', ')}
                    </td>
                    <td className="p-3">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(prof.id)}
                          className="text-blue-600 hover:underline text-sm"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDelete(prof.id)}
                          className="text-red-600 hover:underline text-sm"
                        >
                          Excluir
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}