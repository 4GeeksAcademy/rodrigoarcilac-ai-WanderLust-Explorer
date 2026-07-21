"use client";

import { ExperiencesGrid } from "@/components/experiences-grid";
import { experiences } from "@/data/experiences";
import { useFavorites } from "@/context/favorites-context";

export default function FavoritesPage() {
  const { favoriteIds, toggleFavorite } = useFavorites();

  const favoriteExperiences = experiences.filter((experience) =>
    favoriteIds.includes(experience.id),
  );

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-10 sm:px-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Tus favoritos</h1>
        <p className="text-slate-600">
          Guarda ideas de viaje para compararlas despues y construir tu proximo itinerario.
        </p>
      </div>

      <ExperiencesGrid
        experiences={favoriteExperiences}
        favorites={favoriteIds}
        onToggleFavorite={toggleFavorite}
      />
    </div>
  );
}
