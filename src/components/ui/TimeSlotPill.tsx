import { FC } from 'react';

interface TimeSlotPillProps {
  time: string;
  available: boolean;
  selected?: boolean;
  onClick?: () => void;
}

export const TimeSlotPill: FC<TimeSlotPillProps> = ({
  time,
  available,
  selected = false,
  onClick,
}) => {
  const classes = [
    'inline-flex items-center py-2.5 px-4 rounded-xl text-sm font-medium',
    available ? 'bg-white border border-pink-200 text-[#111111]' : 'bg-gray-200 text-[#A1A1AA]',
    selected ? 'bg-[#111111] text-white border-pink-400' : '',
    available && !selected ? 'hover:bg-pink-50' : '',
  ].join(' ');

  return (
    <div
      className={classes}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-pressed={selected}
    >
      <span>{time}</span>
    </div>
  ];
};