import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

// Service data - in a real app, this would come from an API
const services = [
  { id: 1, category: 'Cabelo', name: 'Cortes', description: 'Corte masculino ou feminino', duration: 45, price: 45 },
  { id: 2, category: 'Cabelo', name: 'Hidratação', description: 'Tratamento hidratante capilar', duration: 60, price: 85 },
  { id: 3, category: 'Unhas', name: 'Manicure', description: 'Cuidados com unhas das mãos', duration: 30, price: 35 },
  { id: 4, category: 'Unhas', name: 'Pintura', description: 'Esmaltação simples', duration: 20, price: 25 },
  { id: 5, category: 'Estética', name: 'Limpeza de Pele', description: 'Limpeza facial profunda', duration: 75, price: 120 },
  { id: 6, category: 'Sobrancelhas', name: 'Sobrancelha', description: 'Design e depilação', duration: 20, price: 30 },
]

const professionals = [
  { id: 1, name: 'Mariana Cabeleireira', specialties: ['Cortes', 'Hidratação'] },
  { id: 2, name: 'Fernanda Manicure', specialties: ['Manicure', 'Pintura'] },
  { id: 3, name: 'Carolina Esteticista', specialties: ['Limpeza de Pele'] },
]

// Available time slots (in a real app, this would come from the server based on existing bookings)
const generateAvailableSlots = (duration, selectedDate, existingBookings = []) => {
  const startHour = 9
  const endHour = 18
  const slots = []
  const date = new Date(selectedDate)

  // If no date selected, default to tomorrow
  const targetDate = selectedDate ? new Date(selectedDate) : new Date(Date.now() + 24 * 60 * 60 * 1000)

  // Get day of week (0=Sunday, 1=Monday, etc.)
  const dayOfWeek = targetDate.getDay()

  // Simple: generate 30-minute slots within business hours
  for (let h = startHour; h < endHour; h++) {
    const slotTime = `${h}:00`
    // Check if this slot conflicts with existing bookings
    const conflicts = existingBookings.some((booking) => {
      const bookingDate = new Date(booking.date)
      const bookingDayOfWeek = bookingDate.getDay()
      // Only check if same day of week
      if (bookingDayOfWeek !== dayOfWeek) return false
      const bookingHour = booking.dateStartHour
      return h >= bookingHour && h < bookingHour + Math.ceil(booking.duration / 30)
    })

    if (!conflicts) {
      slots.push({ time: slotTime, hour: h, available: true })
    }
  }

  return slots
}

export default function BookingFlow() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [selectedServices, setSelectedServices] = useState([])
  const [selectedProfessional, setSelectedProfessional] = useState(null)
  const [selectedDate, setSelectedDate] = useState('')
  const [availableSlots, setAvailableSlots] = useState([])
  const [clientName, setClientName] = useState('')
  const [clientWhatsapp, setClientWhatsapp] = useState('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  // Calculate total duration and price
  const totalDuration = selectedServices.reduce((sum, s) => sum + s.duration, 0)
  const totalPrice = selectedServices.reduce((sum, s) => sum + s.price, 0)

  // Load available slots when date changes
  useEffect(() => {
    if (selectedDate) {
      setAvailableSlots(generateAvailableSlots(totalDuration, selectedDate, []))
    }
  }, [selectedDate, totalDuration])

  const next = () => {
    setError('')
    if (step === 1) {
      // Step 1 -> Step 2: Must have at least one service
      if (selectedServices.length === 0) {
        setError('Selecione pelo menos um serviço')
        return
      }
      setStep(2)
    } else if (step === 2) {
      // Step 2 -> Step 3: Must have a professional selected (or "Sem preferência")
      if (!selectedProfessional) {
        setError('Selecione uma profissional ou opção "Sem preferência"')
        return
      }
      setStep(3)
    } else if (step === 3) {
      // Step 3 -> Step 4: Must have a date and at least one available slot
      if (!selectedDate || availableSlots.length === 0) {
        setError('Selecione uma data com horários disponíveis')
        return
      }
      setStep(4)
    }
  }

  const prev = () => {
    setError('')
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const confirm = async () => {
    setError('')
    if (step === 4) {
      if (!clientName || !clientWhatsapp) {
        setError('Preencha nome e WhatsApp')
        return
      }

      const whatsappRegex = /^\+?\d{10,15}$/
      if (!whatsappRegex.test(clientWhatsapp)) {
        setError('Por favor, insira um número de WhatsApp válido (10-15 dígitos)')
        return
      }

      // In a real app, we'd send this to the server
      setSuccess(true)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Navigate to confirmation or show success
      navigate('/')
      setSuccess(false)
      setStep(1)
      setSelectedServices([])
      setSelectedProfessional(null)
      setSelectedDate('')
      setClientName('')
      setClientWhatsapp('')
      setNotes('')
    }
  }

  // Format duration in human-readable form
  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours > 0) return `${hours}h ${mins}m`
    return `${mins}min`
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="container py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-lg font-bold">Studio Maria</Link>
          <div>
            <Link to="/" className="ml-4 text-gray-600 hover underline">Início</Link>
          </div>
        </div>
      </nav>

      <main className="container py-8">
        {/* Stepper */}
        <div className="mb-8 max-w-2xl">
          <div className="flex space-x-2 mb-4">
            <div
              className={`step ${step >= 1 ? 'active' : ''} ${step === 1 ? 'current' : ''}`}
            >
              <span className="relative z-10">1</span>
            </div>
            <div className="step {step > 2 ? 'active' : ''} {step === 2 ? 'current' : ''}">
              <span className="relative z-10">2</span>
            </div>
            <svg className="step {step > 3 ? 'active' : ''} w-4 h-4 mx-2 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M5 3v6h3l9 7-9 7v-6h-2" />
            </svg>
            <div className="step {step > 4 ? 'active' : ''} w-4 h-4 mx-2 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M5 3v6h3l9 7-9 7v-6h-2" />
            </div>
            <div
              className={`step ${step >= 5 ? 'active' : ''} ${step === 5 ? 'current' : ''}`}
            >
              <span className="relative z-10">4</span>
            </div>
          </div>

          {/* Step indicator text */}
          <div className="text-sm text-gray-500 mb-4">
            {step === 1 ? 'Escolha dos Serviços' : step === 2 ? 'Escolha da Profissional' : step === 3 ? 'Data e Horário' : 'Confirmação'}
          </div>
        </div>

        {/* Step Content */}
        <div className="max-w-2xl">
          {step === 1 && <Step1 next={next} selectedServices={selectedServices} setSelectedServices={setSelectedServices} services={services} totalDuration={totalDuration} totalPrice={totalPrice} />}
          {step === 2 && <Step2 next={next} prev={prev} selectedProfessional={selectedProfessional} setSelectedProfessional={setSelectedProfessional} professionals={professionals} />}
          {step === 3 && <Step3 next={next} prev={prev} selectedDate={selectedDate} setSelectedDate={setSelectedDate} availableSlots={availableSlots} totalDuration={totalDuration} />}
          {step === 4 && <Step4 next={next} prev={prev} clientName={clientName} setClientName={setClientName} clientWhatsapp={clientWhatsapp} setClientWhatsapp={setClientWhatsapp} notes={notes} setNotes={setNotes} totalPrice={totalPrice} totalDuration={totalDuration} onConfirm={confirm} />}
        </div>
      </main>
    </div>
  )
}

// Step 1: Choose services
const Step1 = ({ next, selectedServices, setSelectedServices, services, totalDuration, totalPrice }) => {
  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">1. Escolha os Serviços</h2>

      <p className="text-gray-600 mb-6">
        Tempo total: <span className="font-bold">{totalDuration}min</span>
      </p>
      <p className="text-gray-600 mb-6">
        Valor total: <span className="font-bold text-blue-600">R$ {totalPrice}</span>
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((service) => (
          <div
            key={service.id}
            className={`p-4 rounded-lg border ${
              selectedServices.some((s) => s.id === service.id) ? 'bg-blue-600 text-white' : 'bg-white'
            } cursor-pointer transition-colors hover:shadow-lg`}
            onClick={() => {
              if (selectedServices.some((s) => s.id === service.id)) {
                // Remove service
                setSelectedServices(selectedServices.filter((s) => s.id !== service.id))
              } else {
                // Add service
                setSelectedServices([...selectedServices, service])
              }
            }}
          >
            <h3 className="font-medium text-gray-900">{service.name}</h3>
            <p className="text-sm text-gray-500">{service.description}</p>
            <p className="text-sm">
              <span className="font-bold">Dur:</span> {service.duration}min
              <span className="text-gray-400 ml-2">|</span>
              <span className="font-bold">R$ {service.price}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

// Step 2: Choose professional
const Step2 = ({ next, prev, selectedProfessional, setSelectedProfessional, professionals }) => {
  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">2. Escolha a Profissional</h2>

      <p className="text-gray-600 mb-6">
        Tempo total: {totalDuration}min (dos serviços selecionados)
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* "Sem preferência" option */}
        <div
          className={`p-4 rounded-lg border ${selectedProfessional ? 'bg-blue-600 text-white' : 'bg-white'} cursor-pointer transition-colors hover:shadow-lg`}
          onClick={() => {
            setSelectedProfessional(selectedProfessional ? null : 'sem-preferencia')
          }}
        >
          <span className="font-medium text-gray-900">Sem preferência</span>
          <p className="text-sm text-gray-500">Qualquer profissional disponível</p>
        </div>

        {professionals.map((prof) => (
          <div
            key={prof.id}
            className={`p-4 rounded-lg border ${selectedProfessional && selectedProfessional.id === prof.id ? 'bg-blue-600 text-white' : 'bg-white'} cursor-pointer transition-colors hover:shadow-lg`}
            onClick={() => setSelectedProfessional(prof)}
          >
            <h3 className="font-medium text-gray-900">{prof.name}</h3>
            <p className="text-sm text-gray-500">{prof.specialties.join(', ')}</p>
          </div>
        ))}
      </div>

      <p className="text-gray-500 text-sm mt-4">
        * Selecione uma profissional ou "Sem preferência" para ver os horários disponíveis.
      </p>

      <div className="mt-6 flex justify-between">
        <button onClick={prev} className="btn btn-secondary">Anterior</button>
        <button onClick={next} className="btn">Próximo</button>
      </div>
    </div>
  )
}

// Step 3: Select date and time slots
const Step3 = ({ next, prev, selectedDate, setSelectedDate, availableSlots, totalDuration }) => {
  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">3. Data e Horário</h2>

      <p className="text-gray-600 mb-4">
        Tempo total dos serviços: {totalDuration}min
      </p>

      {/* Date selector */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Selecione a data
        </label>
        <select
          onChange={(e) => setSelectedDate(e.target.value)}
          className="border rounded w-full p-2"
        >
          <option value="">-- Selecione uma data --</option>
          {/* Generate dates for next 7 days */}
          {Array.from({ length: 7 }, (_, i) => {
            const date = new Date(Date.now() + i * 24 * 60 * 60 * 1000)
            const day = date.getDate()
            const month = date.toLocaleDateString('pt-BR', { month: 'short' })
            return day
          }).map((day, i) => {
            const date = new Date(Date.now() + i * 24 * 60 * 60 * 1000)
            const formatted = date.toISOString().split('T')[0]
            return <option key={formatted} value={formatted}>{day} / {date.toLocaleDateString('pt-BR', { month: 'short' })}</option>
          })}
        </select>
      </div>

      {/* Available slots */}
      {availableSlots.length > 0 && (
        <div>
          <p className="text-gray-600 text-sm mb-3">
            Horários disponíveis (selecione um horário)
          </p>
          <div className="grid grid-cols-2 gap-2">
            {availableSlots.map((slot) => (
              <div
                key={slot.time}
                className={`p-2 rounded-lg border ${slot.available ? 'bg-white' : 'bg-gray-200'} cursor-pointer hover:shadow-lg ${
                  slot.available ? '' : 'text-gray-400'
                }`}
                onClick={() => {
                  // In a real app, we'd track the selected slot
                  console.log('Slot selecionado:', slot.time)
                }}
              >
                <span className="font-medium text-gray-900">{slot.time}</span>
              </div>
            ))}
          </div>
        </div>
      )} else {
        <p className="text-gray-500 text-sm mt-4">
          Não há horários disponíveis nesta data. Por favor, selecione outra data.
        </p>
      }

      <div className="mt-6 flex justify-between">
        <button onClick={prev} className="btn btn-secondary">Anterior</button>
        <button onClick={next} className="btn">Próximo</button>
      </div>
    </div>
  )
}

// Step 4: Client identification and confirmation
const Step4 = ({
  next, prev, clientName, setClientName, clientWhatsapp, setClientWhatsapp,
  notes, setNotes, totalPrice, totalDuration, onConfirm
}) => {
  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">4. Identificação e Confirmação</h2>

      <p className="text-gray-600 mb-6">
        Resumo do agendamento:
      </p>

      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-sm text-gray-500">Serviços</p>
            <p className="font-medium text-gray-900">{totalDuration}min - R$ {totalPrice}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Profissional</p>
            <p className="font-medium text-gray-900">
              {selectedProfessional ? selectedProfessional : 'Sem preferência'}
            </p>
          </div>
        </div>
        <div>
          <p className="text-sm text-gray-500">Data</p>
          <p className="font-medium text-gray-900" id="selected-date-text">--</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Horário</p>
          <p className="font-medium text-gray-900" id="selected-slot-text">--</p>
        </div>
      </div>

      {/* Client info form */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Nome Completo
        </label>
        <input
          type="text"
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          placeholder="Digite seu nome completo"
          className="border rounded w-full p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          WhatsApp
        </label>
        <input
          type="tel"
          value={clientWhatsapp}
          onChange={(e) => setClientWhatsapp(e.target.value)}
          placeholder="+5511987654321"
          className="border rounded w-full p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <p className="text-xs text-gray-500 mt-1">
          Formato: +55 DDD Número (10-15 dígitos)
        </p>
      </div>

      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Observações (opcional)"
        rows={3}
        className="border rounded w-full p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-6"
      />

      <div className="mt-8">
        <button onClick={prev} className="btn btn-secondary mr-4">Anterior</button>
        <button onClick={onConfirm} className="btn btn-secondary">
          Confirmar Agendamento
        </button>
      </div>
    </div>
  )
}