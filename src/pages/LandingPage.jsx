import React from 'react'
import { Link } from 'react-router-dom'

const services = [
  { id: 1, category: 'Cabelo', name: 'Cortes', description: 'Corte masculino ou feminino', duration: 45, price: 45 },
  { id: 2, category: 'Cabelo', name: 'Hidratação', description: 'Tratamento hidratante capilar', duration: 60, price: 85 },
  { id: 3, category: 'Unhas', name: 'Manicure', description: 'Cuidados com unhas das mãos', duration: 30, price: 35 },
  { id: 4, category: 'Unhas', name: 'Pintura', description: 'Esmaltação simples', duration: 20, price: 25 },
  { id: 5, category: 'Estética', name: 'Limpeza de Pele', description: 'Limpeza facial profunda', duration: 75, price: 120 },
  { id: 6, category: 'Sobrancelhas', name: 'Sobrancelha', description: 'Design e depilação', duration: 20, price: 30 },
]

const categories = [
  { id: 1, name: 'Cabelo', color: '#FF6B6B' },
  { id: 2, name: 'Unhas', color: '#4ECDC4' },
  { id: 3, name: 'Estética', color: '#45B7D1' },
  { id: 4, name: 'Sobrancelhas', color: '#96CEB4' },
]

export default function LandingPage() {
  return (
    <section className="min-h-screen bg-gray-50">
      <nav className="container py-4">
        <div className="flex justify-between items-center">
          <Link to="/agendar" className="text-lg font-bold">Studio Maria</Link>
          <div>
            <Link to="/agendar" className="ml-4 text-blue-600 hover underline">Agendar</Link>
            <Link to="/minhas-consultas" className="ml-4 text-blue-600 hover underline">Minhas Consultas</Link>
          </div>
        </div>
      </nav>

      <main className="container py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Belleza e Bem-Estar ao seu Alcance
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Reserve seu horário conosco e descubra um novo nível de cuidado pessoal.
          </p>
          <Link to="/agendar" className="btn btn-secondary mt-6">
            Agendar Horário
          </Link>
        </div>

        {/* Services Catalog */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Nossos Serviços</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className={`p-4 border rounded-lg ${cat.color}20`}
              >
                <h3 className="text-xl font-medium text-gray-900 mb-2">
                  {cat.name}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-2">
                  {services
                    .filter((s) => s.category === cat.id)
                    .map((s) => `${s.duration}min - R$ ${s.price}`)
                    .join(' | ')}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Nossa Equipe</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border rounded-lg bg-white shadow-sm">
              <h3 className="text-xl font-medium text-gray-900">Mariana Cabeleireira</h3>
              <p className="text-gray-500 text-sm">Especialista em cortes e colorações</p>
            </div>
            <div className="p-4 border rounded-lg bg-white shadow-sm">
              <h3 className="text-xl font-medium text-gray-900">Fernanda Manicure</h3>
              <p className="text-gray-500 text-sm">Especialista em unhas e alongamento</p>
            </div>
            <div className="p-4 border rounded-lg bg-white shadow-sm">
              <h3 className="text-xl font-medium text-gray-900">Carolina Esteticista</h3>
              <p className="text-gray-500 text-sm">Especialista em tratamentos faciais</p>
            </div>
          </div>
        </div>

        {/* Location & WhatsApp */}
        <div className="pt-12 border-t bg-white">
          <div className="flex items-center mb-4">
            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mr-3">
              <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a2 2 0 00-2-2H6a2 2 0 00-2 2v4m.344 5.343l-.707-.707m.707.707l1.414 1.414M9 10V5a2 2 0 00-2-2H5a2 2 0 00-2 2v5m20-10V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v4m.344 5.343l-.707-.707m.707.707l1.414 1.414m0 0l1.414 1.414m-1.414-1.414l1.414-1.414m0 0H5.5A2.5 2.5 0 013 8.5v7a2.5 2.5 0 012 5h7a2.5 2.5 0 012-5v-2.5z" />
              </svg>
            </div>
            <div>
              <p className="text-gray-900 font-medium">WhatsApp: </p>
              <p className="text-blue-600 font-bold">(11) 98765-4321</p>
            </div>
          </div>
          <p className="text-gray-500 text-sm mt-2">
            Estamos localizados no centro da cidade. Venha nos visitar ou agende pelo WhatsApp!
          </p>
        </div>
      </main>
    </section>
  )
}