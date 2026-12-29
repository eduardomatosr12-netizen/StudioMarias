import { FC } from 'react';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'disabled';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  className?: string;
}

export const Button: FC<ButtonProps> = ({
  variant = 'primary',
  className,
  children,
  disabled,
  ...rest
}) => {
  const baseClass = 'inline-flex items-center justify-center rounded-xl px-4 py-2.5 font-medium transition-colors duration-200';
  const classes = [
    'px-4 py-2.5 rounded-xl font-medium',
    'hover:shadow-pink',
    'focus:outline-none focus:ring-2 focus:ring-[var(--pink-500)]',
    disabled ? 'opacity-50 cursor-not-allowed' : '',
  ];

  const variantClass = {
    primary: 'bg-pink-400 text-white hover:bg-pink-500',
    secondary: 'bg-pink-100 text-[#111111] border-1px border-pink-200 hover:bg-pink-200 hover:border-pink-300',
    outline: 'bg-transparent text-[#111111] border-1px border-pink-200 hover:border-pink-300 hover:bg-pink-50',
    ghost: 'bg-transparent text-[#111111] hover:bg-pink-50',
    disabled: 'opacity-50 cursor-not-allowed',
  }[variant];

  return (
    <button className={`${baseClass} ${variantClass} ${className ?? ''}`} disabled={disabled} {...rest}>
      {children}
    </button>
  );
};