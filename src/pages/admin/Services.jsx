import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const initialServices = [
  { id: 1, name: 'Cortes', duration: 45, price: 45, category: 'Cabelo' },
  { id: 2, name: 'Hidratação', duration: 60, price: 85, category: 'Cabelo' },
  { id: 3, name: 'Manicure', duration: 30, price: 35, category: 'Unhas' },
  { id: 4, name: 'Pintura', duration: 20, price: 25, category: 'Unhas' },
  { id: 5, name: 'Limpeza de Pele', duration: 75, price: 120, category: 'Estética' },
  { id: 6, name: 'Sobrancelha', duration: 20, price: 30, category: 'Sobrancelhas' },
]

export default function AdminServices() {
  const [services, setServices] = useState(initialServices)
  const [newService, setNewService] = useState({
    name: '',
    duration: 45,
    price: 0,
    category: 'Cabelo',
  })
  const [editingId, setEditingId] = useState(null)

  const handleSave = () => {
    if (editingId) {
      // Update existing service
      setServices((prev) =>
        prev.map((s) => (s.id === editingId ? { ...newService, id: s.id } : s))
      )
      setEditingId(null)
    } else {
      // Add new service
      const newServiceWithId = {
        ...newService,
        id: Date.now(),
      }
      setServices([...services, newServiceWithId])
    }
    // Reset form
    setNewService({ name: '', duration: 45, price: 0, category: 'Cabelo' })
  }

  const handleEdit = (serviceId) => {
    const service = services.find((s) => s.id === serviceId)
    if (service) {
      setNewService({ ...service })
      setEditingId(serviceId)
    }
  }

  const handleDelete = (serviceId) => {
    setServices((prev) => prev.filter((s) => s.id !== serviceId))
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
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Gerenciar Serviços</h2>

        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Adicionar Novo Serviço</h3>

          <form onSubmit={(e) => {
            e.preventDefault()
            handleSave()
          }}>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nome do Serviço
                </label>
                <input
                  type="text"
                  value={newService.name}
                  onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                  placeholder="Ex: Cortes, Hidratação"
                  className="border rounded w-full p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Duração (minutos)
                </label>
                <input
                  type="number"
                  value={newService.duration}
                  onChange={(e) => setNewService({ ...newService, duration: Number(e.target.value) })}
                  min="1"
                  className="border rounded w-full p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Preço (R$)
                </label>
                <input
                  type="number"
                  value={newService.price}
                  onChange={(e) => setNewService({ ...newService, price: Number(e.target.value) })}
                  min="0"
                  className="border rounded w-full p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Categoria
                </label>
                <select
                  value={newService.category}
                  onChange={(e) => setNewService({ ...newService, category: e.target.value })}
                  className="border rounded w-full p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Cabelo">Cabelo</option>
                  <option value="Unhas">Unhas</option>
                  <option value="Estética">Estética</option>
                  <option value="Sobrancelhas">Sobrancelhas</option>
                </select>
              </div>
            </div>

            <div className="mb-6">
              <button type="submit"
                className={`btn ${editingId ? 'btn-secondary' : 'btn-primary'}`}
              >
                {editingId ? 'Atualizar Serviço' : 'Adicionar Serviço'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null)
                    setNewService({ name: '', duration: 45, price: 0, category: 'Cabelo' })
                  }}
                  className="btn btn-secondary ml-2"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Services Table */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Lista de Serviços</h3>

          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-lg shadow">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="p-3 text-left text-gray-600 font-medium">Nome</th>
                  <th className="p-3 text-left text-gray-600 font-medium">Categoria</th>
                  <th className="p-3 text-left text-gray-600 font-medium">Duração</th>
                  <th className="p-3 text-left text-gray-600 font-medium">Preço</th>
                  <th className="p-3 text-left text-gray-600 font-medium">Ações</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service.id} className="border-b border-gray-200">
                    <td className="p-3 font-medium text-gray-900">{service.name}</td>
                    <td className="p-3 text-sm text-gray-500">{service.category}</td>
                    <td className="p-3 text-sm text-gray-500">{service.duration}min</td>
                    <td className="p-3 text-sm text-gray-500">R$ {service.price}</td>
                    <td className="p-3">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(service.id)}
                          className="text-blue-600 hover:underline text-sm"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDelete(service.id)}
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