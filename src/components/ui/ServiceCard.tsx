import { FC } from 'react';

interface ServiceCardProps {
  service: {
    id: number;
    name: string;
    description: string;
    duration: number;
    price: number;
  };
  selected?: boolean;
  onClick?: () => void;
}

export const ServiceCard: FC<ServiceCardProps> = ({
  service,
  selected = false,
  onClick,
}) => {
  const cardClass = [
    'bg-surface',
    'p-5',
    'rounded-2xl',
    'border border-default',
    'hover:border-pink',
    'hover:shadow-pink',
    selected ? 'bg-pink-50 border-1.5 border-pink-300' : '',
  ].join(' ');

  return (
    <div
      className={cardClass}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-pressed={selected}
    >
      <h3 className="font-medium text-[#111111]">{service.name}</h3>
      <p className="text-sm text-[#52525B] line-clamp-2">
        {service.description}
      </p>
      <div className="mt-2 flex justify-between">
        <span className="inline-block bg-pink-100 text-[#111111] text-xs px-3 py-1 rounded-full">
          {service.duration}min
        </span>
        <span className="font-semibold text-[#111111]">{`R$ ${service.price}`}</span>
      </div>
    </div>
  );
};