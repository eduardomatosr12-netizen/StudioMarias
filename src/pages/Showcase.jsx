import { FC } from 'react';
import { Navbar } from '../components/ui/Navbar';
import { Stepper } from '../components/ui/Stepper';
import { ServiceCard } from '../components/ui/ServiceCard';
import { TimeSlotPill } from '../components/ui/TimeSlotPill';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useState } from 'react';

const services = [
  { id: 1, name: 'Cortes', description: 'Corte masculino ou feminino', duration: 45, price: 45 },
  { id: 2, name: 'Hidratação', description: 'Tratamento hidratante capilar', duration: 60, price: 85 },
  { id: 3, name: 'Manicure', description: 'Cuidados com unhas das mãos', duration: 30, price: 35 },
  { id: 4, name: 'Pintura', description: 'Esmaltação simples', duration: 20, price: 25 },
  { id: 5, name: 'Limpeza de Pele', description: 'Limpeza facial profunda', duration: 75, price: 120 },
  { id: 6, name: 'Sobrancelha', description: 'Design e depilação', duration: 20, price: 30 },
];

const professionals = [
  { id: 1, name: 'Mariana Cabeleireira', specialties: ['Cortes', 'Hidratação'] },
  { id: 2, name: 'Fernanda Manicure', specialties: ['Manicure', 'Pintura'] },
  { id: 3, name: 'Carolina Esteticista', specialties: ['Limpeza de Pele'] },
];

export const Showcase: FC = () => {
  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedProfessional, setSelectedProfessional] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [clientName, setClientName] = useState('');
  const [clientWhatsapp, setClientWhatsapp] = useState('');
  const [notes, setNotes] = useState('');

  const totalDuration = selectedServices.reduce((sum, s) => sum + s.duration, 0);
  const totalPrice = selectedServices.reduce((sum, s) => sum + s.price, 0);

  const generateSlots = (duration: number) => {
    const slots: any[] = [];
    const startHour = 9;
    const endHour = 18;
    for (let h = startHour; h < endHour; h++) {
      slots.push({ time: `${h}:00`, hour: h, available: true });
    }
    return slots;
  };

  const totalDurationEffect = () => {
    setAvailableSlots(generateSlots(totalDuration));
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  React.useEffect(totalDurationEffect, [totalDuration]);

  const next = () => {
    if (step === 1 && selectedServices.length === 0) return;
    if (step === 2 && !selectedProfessional) return;
    if (step === 3 && (selectedDate === '' || availableSlots.length === 0)) return;
  };

  return (
    <>
      <Navbar />
      <main className="container py-12">
        <h1 className="text-3xl font-bold mb-6 text-[#111111]">Design System da Studio Maria</h1>

        {/* Hero */}
        <section className="bg-surface p-12 mb-12 rounded-2xl shadow-card">
          <h2 className="text-3xl md:text-4xl font-medium mb-4 text-[#111111]">Beleza que se sente tão boa quanto parece</h2>
          <p className="text-[#52525B] md:max-w-2xl">
            Selecione os serviços, escolha a profissional e agende o horário perfeito. Tudo com micro‑interações fluidas e visual consistente.
          </p>
          <div className="mt-6">
            <Button variant="primary">Continuar Agendamento</Button>
          </div>
        </section>

        {/* Vitrine de Serviços */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <h2 className="text-2xl font-medium mb-4 text-[#111111]">Nossos Serviços</h2>
          {services.map((s) => (
            <ServiceCard
              key={s.id}
              service={s}
              selected={selectedServices.some((s2) => s2.id === s.id)}
              onClick={() =>
                setSelectedServices(selectedServices.includes(s) ? selectedServices.filter((s2) => s2.id !== s.id) : [...selectedServices, s])
              }
            />
          ))}
        </section>

        {/* Calendário e Horários */}
        <section className="bg-surface p-8 rounded-2xl shadow-card">
          <h2 className="text-2xl font-medium mb-4 text-[#111111]">Calendário de Disponibilidade</h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            {['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sabado', 'Domingo'].map((day, i) => (
              <div key={day} className="p-2">
                <TimeSlotPill
                  time={`{String(i + 9)}:00`}
                  available={true}
                  selected={false}
                  onClick={() => console.log('slot', day)}
                />
              </div>
            ))}
          </div>
          <p className="text-sm text-[#52525B]">
            Horários disponíveis são em blocos de 30 min. Clique para selecionar.
          </p>
        </section>

        {/* Formulário */}
        <section className="bg-surface p-8 rounded-2xl shadow-card">
          <h2 className="text-2xl font-medium mb-4 text-[#111111]">Identificação da Cliente</h2>
          <Input
            label="Nome Completo"
            placeholder="Digite seu nome completo"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
          />
          <Input
            label="WhatsApp"
            placeholder="+55 11 98765‑4321"
            value={clientWhatsapp}
            onChange={(e) => setClientWhatsapp(e.target.value)}
            type="tel"
          />
          <Textarea
            label="Observações (opcional)"
            placeholder="Ex.: Preferência de horário, alergias, etc."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
          <div className="flex justify-between mt-6">
            <Button variant="secondary">Voltar</Button>
            <Button variant="primary" onClick={() => alert('Agendamento simulado!')}>
              Confirmar Agendamento
            </Button>
          </div>
        </section>

        {/* Rodapé com tokens */}
        <footer className="mt-12 text-center text-sm text-[#A1A1AA]">
          <p>
            <strong>Cores:</strong> Branco Puro, Preto de Alto Contraste, Rosa Bebê/Clarinho.
          </p>
          <p>
            <strong>Fontes:</strong> Plus Jakarta Sans (corpo) e Cormorant Garamond (display).
          </p>
        </footer>
      </main>
    </>
  );
};