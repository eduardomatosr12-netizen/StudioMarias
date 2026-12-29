import { Link } from 'react-router-dom';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <h1 className="text-4xl font-bold text-center mb-6">Agende sua Beleza</h1>
        <p className="text-lg text-center mb-8">
          Selecione os serviços, escolha a profissional e agende o horário perfeito para você.
        </p>
        <Link to="/booking" className="btn btn-primary">
          Agendar Horário
        </Link>
      </div>
    </section>
  );
}