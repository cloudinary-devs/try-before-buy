import { Surface } from '../types';

interface SurfacePickerProps {
  surfaces: Surface[];
  selectedIds: string[];
  onToggle: (id: string) => void;
}

export default function SurfacePicker({ surfaces, selectedIds, onToggle }: SurfacePickerProps) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Surfaces to paint">
      {surfaces.map((surface) => {
        const active = selectedIds.includes(surface.id);
        // Keep at least one surface selected.
        const locked = active && selectedIds.length === 1;
        return (
          <button
            key={surface.id}
            type="button"
            aria-pressed={active}
            disabled={locked}
            onClick={() => onToggle(surface.id)}
            className={`min-h-11 cursor-pointer rounded-full border px-4 text-sm font-medium transition disabled:cursor-default ${
              active
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-gray-300 bg-white text-gray-700 hover:border-indigo-400'
            }`}
          >
            {surface.label}
          </button>
        );
      })}
    </div>
  );
}
