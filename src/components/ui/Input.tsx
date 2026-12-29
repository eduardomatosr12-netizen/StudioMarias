import { FC } from 'react';

interface InputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: 'text' | 'tel' | 'email';
  className?: string;
}

export const Input: FC<InputProps> = ({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  className,
}) => (
  <div className="mb-2">
    {label && (
      <label className="block text-xs font-semibold text-[#111111] uppercase tracking-wider mb-1">
        {label}
      </label>
    )}
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full px-4 py-2 rounded-xl border border-default text-[#111111] focus:outline-none focus:ring-4 focus:ring-[var(--pink-100)] ${className}`}
    />
  </div>