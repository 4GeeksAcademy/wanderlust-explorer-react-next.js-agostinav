import { EXPERIENCE_CATEGORIES } from "@/data/experiences";

interface FilterBarProps {
  category: string;
  destination: string;
  destinations: string[];
  onCategoryChange: (category: string) => void;
  onDestinationChange: (destination: string) => void;
}

export default function FilterBar({
  category,
  destination,
  destinations,
  onCategoryChange,
  onDestinationChange,
}: FilterBarProps) {
  return (
    <div className="flex w-full flex-col gap-3 lg:w-auto lg:flex-row">
      <label className="flex min-w-44 items-center gap-2 rounded-md border border-[#202C29]/15 bg-white px-3 py-3 text-sm text-[#202C29] shadow-sm">
        <span className="text-xs font-bold uppercase text-[#202C29]/60">Categoria</span>
        <select
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="min-w-0 flex-1 bg-white outline-none"
          aria-label="Filtrar por categoria"
        >
          <option value="">Todas</option>
          {EXPERIENCE_CATEGORIES.map((item) => (
            <option key={item} value={item.toLowerCase()}>{item}</option>
          ))}
        </select>
      </label>

      <label className="flex min-w-52 items-center gap-2 rounded-md border border-[#202C29]/15 bg-white px-3 py-3 text-sm text-[#202C29] shadow-sm">
        <span className="text-xs font-bold uppercase text-[#202C29]/60">Destino</span>
        <select
          value={destination}
          onChange={(event) => onDestinationChange(event.target.value)}
          className="min-w-0 flex-1 bg-white outline-none"
          aria-label="Filtrar por destino"
        >
          <option value="">Todos</option>
          {destinations.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </label>
    </div>
  );
}
