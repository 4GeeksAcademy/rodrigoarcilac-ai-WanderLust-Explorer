"use client";

import type { ExperienceCategory } from "@/data/experiences";
import { categoryOptions, destinationOptions } from "@/data/experiences";

interface FilterBarProps {
  category: ExperienceCategory | "";
  destination: string;
  onCategoryChange: (value: ExperienceCategory | "") => void;
  onDestinationChange: (value: string) => void;
}

export function FilterBar({
  category,
  destination,
  onCategoryChange,
  onDestinationChange,
}: FilterBarProps) {
  return (
    <div className="grid gap-3 md:grid-cols-[1fr_260px]">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onCategoryChange("")}
          className={`rounded-full px-4 py-2 text-sm transition ${
            category === ""
              ? "bg-slate-900 text-white"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          Todas
        </button>
        {categoryOptions.map((item) => (
          <button
            key={item}
            onClick={() => onCategoryChange(item)}
            className={`rounded-full px-4 py-2 text-sm transition ${
              category === item
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <select
        value={destination}
        onChange={(event) => onDestinationChange(event.target.value)}
        className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
      >
        <option value="">Todos los destinos</option>
        {destinationOptions.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}
