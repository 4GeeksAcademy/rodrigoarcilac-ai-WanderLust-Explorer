"use client";

import type { Experience } from "@/data/experiences";
import { ExperienceCard } from "@/components/experience-card";

interface ExperiencesGridProps {
  experiences: Experience[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

export function ExperiencesGrid({
  experiences,
  favorites,
  onToggleFavorite,
}: ExperiencesGridProps) {
  if (experiences.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white/80 p-10 text-center text-slate-600">
        No se encontraron resultados
      </div>
    );
  }

  return (
    <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {experiences.map((experience) => (
        <ExperienceCard
          key={experience.id}
          experience={experience}
          isFavorite={favorites.includes(experience.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </section>
  );
}
