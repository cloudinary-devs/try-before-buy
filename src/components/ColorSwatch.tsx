import { Check } from 'lucide-react';
import { PaintColor } from '../types';

interface ColorSwatchProps {
  color: PaintColor;
  isSelected: boolean;
  onClick: (id: string) => void;
}

export default function ColorSwatch({ color, isSelected, onClick }: ColorSwatchProps) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={() => onClick(color.id)}
      className="group flex w-20 shrink-0 cursor-pointer snap-start flex-col items-center rounded-lg p-1 text-center focus-visible:outline-2 focus-visible:outline-indigo-600 lg:w-auto"
    >
      <span
        className={`mb-2 flex h-14 w-14 items-center justify-center rounded-full ring-offset-2 transition sm:h-16 sm:w-16 ${
          isSelected ? 'ring-4 ring-indigo-600' : 'ring-1 ring-black/10 group-hover:ring-2 group-hover:ring-indigo-300'
        }`}
        style={{ backgroundColor: color.hexCode }}
      >
        {isSelected && <Check className="h-6 w-6 text-white drop-shadow" aria-hidden="true" />}
      </span>
      <span className="text-xs leading-tight font-medium text-gray-800 sm:text-sm">{color.name}</span>
      <span className="text-xs font-bold text-indigo-600 sm:text-sm">${color.price.toFixed(2)}</span>
    </button>
  );
}
