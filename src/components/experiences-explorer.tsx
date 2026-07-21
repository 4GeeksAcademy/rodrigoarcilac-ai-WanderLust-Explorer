"use client";

import { FilterBar } from "@/components/filter-bar";
import { ExperiencesGrid } from "@/components/experiences-grid";
import { SearchBar } from "@/components/search-bar";
import { experiences } from "@/data/experiences";
import { useFavorites } from "@/context/favorites-context";
import { useExperienceFilters } from "@/hooks/use-experience-filters";

export function ExperiencesExplorer() {
  const { favoriteIds, toggleFavorite } = useFavorites();
  const { filters, setFilters, filteredExperiences } = useExperienceFilters(experiences);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-10 sm:px-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Descubre experiencias unicas
        </h1>
        <p className="text-slate-600">
          Filtra por categoria y destino. Tu URL siempre refleja el estado actual para compartir resultados.
        </p>
      </div>

      <SearchBar value={filters.search} onChange={(value) => setFilters({ search: value })} />

      <FilterBar
        category={filters.category}
        destination={filters.destination}
        onCategoryChange={(value) => setFilters({ category: value })}
        onDestinationChange={(value) => setFilters({ destination: value })}
      />

      <ExperiencesGrid
        experiences={filteredExperiences}
        favorites={favoriteIds}
        onToggleFavorite={toggleFavorite}
      />
    </div>
  );
}
