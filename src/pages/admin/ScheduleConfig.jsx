import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const daysOfWeek = [
  { id: 1, name: 'Domingo', abbreviation: 'Dom' },
  { id: 2, name: 'Segunda', abbreviation: 'Seg' },
  { id: 3, name: 'Terça', abbreviation: 'Ter' },
  { id: 4, name: 'Quarta', abbreviation: 'Qua' },
  { id: 5, name: 'Quinta', abbreviation: 'Qui' },
  { id: 6, name: 'Sexta', abbreviation: 'Sex' },
  { id: 7, name: 'Sábado', abbreviation: 'Sáb' },
]

const businessHours = {
  open: '09:00',
  close: '18:00',
  lunchStart: '12:00',
  lunchEnd: '13:00',
}

export default function ScheduleConfig() {
  const [schedule, setSchedule] = useState(() => {
    // Initialize schedule for all days with business hours
    return daysOfWeek.map((day) => ({
      day: day.id,
      dayName: day.name,
      open: businessHours.open,
      close: businessHours.close,
      lunchStart: businessHours.lunchStart,
      lunchEnd: businessHours.lunchEnd,
      blocking: [],
    }))
  })

  const handleSave = () => {
    // In a real app, this would save to Supabase
    alert('Horários salvos com sucesso!')
  }

  const handleBlockAdd = (dayId) => {
    const newBlock = {
      id: Date.now(),
      start: '14:00',
      end: '15:00',
      title: 'Bloqueio',
    }
    setSchedule((prev) =>
      prev.map((day) =>
        day.day === dayId
          ? { ...day, blocking: [...day.blocking, newBlock] }
          : day
      )
    )
  }

  const handleBlockRemove = (dayId, blockId) => {
    setSchedule((prev) =>
      prev.map((day) =>
        day.day === dayId
          ? { ...day, blocking: day.blocking.filter((b) => b.id !== blockId) }
          : day
      )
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
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Configuração de Horários</h2>

        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Horário de Funcionamento</h3>

          <p className="text-gray-600 text-sm mb-6">
            Defina o horário de abertura, fechamento e intervalo de almoço por dia da semana.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {schedule.map((day) => (
              <div
                key={day.day}
                className="p-4 border rounded-lg bg-white shadow-sm"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-medium text-gray-900">
                    {day.dayName}
                  </span>
                  <select
                    className="border rounded p-1 px-2"
                    onChange={(e) => {
                      // Handle day selection changes if needed
                    }}
                  >
                    <option value="09:00">09:00</option>
                    <option value="10:00">10:00</option>
                    <option value="11:00">11:00</option>
                    <option value="12:00">12:00</option>
                    <option value="13:00">13:00</option>
                    <option value="14:00">14:00</option>
                    <option value="15:00">15:00</option>
                    <option value="16:00">16:00</option>
                    <option value="17:00">17:00</option>
                    <option value="18:00">18:00</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs text-gray-500 uppercase mb-1">
                      Abertura
                    </label>
                    <select
                      className="border rounded w-full p-1"
                      value={day.open}
                      onChange={(e) => setSchedule((prev) =>
                        prev.map((d) => (d.day === day.day ? { ...d, open: e.target.value } : d))
                      )}
                    >
                      <option value="09:00">09:00</option>
                      <option value="10:00">10:00</option>
                      <option value="11:00">11:00</option>
                      <option value="12:00">12:00</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 uppercase mb-1">
                      Fechamento
                    </label>
                    <select
                      className="border rounded w-full p-1"
                      value={day.close}
                      onChange={(e) => setSchedule((prev) =>
                        prev.map((d) => (d.day === day.day ? { ...d, close: e.target.value } : d))
                      )}
                    >
                      <option value="17:00">17:00</option>
                      <option value="18:00">18:00</option>
                      <option value="19:00">19:00</option>
                      <option value="20:00">20:00</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs text-gray-500 uppercase mb-1">
                      Almoço Início
                    </label>
                    <select
                      className="border rounded w-full p-1"
                      value={day.lunchStart}
                      onChange={(e) => setSchedule((prev) =>
                        prev.map((d) => (d.day === day.day ? { ...d, lunchStart: e.target.value } : d))
                      )}
                    >
                      <option value="12:00">12:00</option>
                      <option value="13:00">13:00</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 uppercase mb-1">
                      Almoço Fim
                    </label>
                    <select
                      className="border rounded w-full p-1"
                      value={day.lunchEnd}
                      onChange={(e) => setSchedule((prev) =>
                        prev.map((d) => (d.day === day.day ? { ...d, lunchEnd: e.target.value } : d))
                      )}
                    >
                      <option value="13:00">13:00</option>
                      <option value="14:00">14:00</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-xs text-gray-500 uppercase mb-1">
                    Bloqueios (feriados, folgas)
                  </label>
                  <p className="text-gray-500 text-sm mb-2">
                    {day.blocking.length} bloqueio(s) configurado(s)
                  </p>
                  <button
                    onClick={() => handleBlockAdd(day.day)}
                    className="btn btn-secondary text-sm w-full"
                  >
                    Adicionar Bloqueio
                  </button>
                </div>

                {day.blocking.length > 0 && (
                  <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                    {day.blocking.map((block) => (
                      <div
                        key={block.id}
                        className="flex items-center justify-between text-xs text-gray-600 mb-2"
                      >
                        <span>{block.start} - {block.end}: {block.title}</span>
                        <button
                          onClick={() => handleBlockRemove(day.day, block.id)}
                          className="text-red-500 hover:underline"
                        >
                          Remover
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <button onClick={handleSave} className="btn btn-primary">
            Salvar Configurações
          </button>
          <Link to="/admin" className="btn btn-secondary ml-4">
            Cancelar
          </Link>
        </div>
      </main>
    </div>
  )
}