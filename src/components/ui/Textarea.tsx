import { FC } from 'react';

interface TextareaProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  rows?: number;
  className?: string;
}

export const Textarea: FC<TextareaProps> = ({
  label,
  placeholder,
  value,
  onChange,
  rows = 3,
  className,
}) => (
  <div className="mb-2">
    {label && (
      <label className="block text-xs font-semibold text-[#111111] uppercase tracking-wider mb-1">
        {label}
      </label>
    )}
    <textarea
      rows={rows}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full px-4 py-2 rounded-xl border border-default text-[#111111] focus:outline-none focus:ring-4 focus:ring-[var(--pink-100)] ${className}`}
    />
  </div>
);