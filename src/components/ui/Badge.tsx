import { FC } from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'baby-pink' | 'outline' | 'dark';
}

export const Badge: FC<BadgeProps> = ({
  children,
  variant = 'baby-pink',
}) => {
  const classes = [
    'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium',
    variant === 'baby-pink' && 'bg-pink-100 text-[#111111] border-pink-200',
    variant === 'outline' && 'bg-white border border-pink-200 text-[#111111]',
    variant === 'dark' && 'bg-[#111111] text-white',
  ].join(' ');
  return <span className={classes}>{children}</span>;
};