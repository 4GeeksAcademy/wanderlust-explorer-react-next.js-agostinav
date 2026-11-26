interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label className="flex min-w-0 flex-1 items-center gap-3 rounded-md border border-[#202C29]/15 bg-white px-4 py-3 shadow-sm">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 fill-none stroke-[#183B35] stroke-2">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </svg>
      <span className="sr-only">Buscar por titulo</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Buscar experiencias por titulo"
        className="min-w-0 flex-1 bg-transparent text-sm text-[#202C29] outline-none placeholder:text-[#202C29]/50"
      />
    </label>
  );
}
