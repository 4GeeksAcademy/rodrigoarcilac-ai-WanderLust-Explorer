"use client";

import Link from "next/link";
import { Heart, MapPin, Star } from "lucide-react";
import type { Experience } from "@/data/experiences";

interface ExperienceCardProps {
  experience: Experience;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export function ExperienceCard({
  experience,
  isFavorite,
  onToggleFavorite,
}: ExperienceCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl">
      <div
        className="relative h-52 w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${experience.imageUrl})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
        <button
          onClick={() => onToggleFavorite(experience.id)}
          aria-label="Toggle favorite"
          className="absolute right-3 top-3 rounded-full bg-white/90 p-2 shadow transition hover:scale-105"
        >
          <Heart
            className={`h-4 w-4 ${isFavorite ? "fill-rose-500 text-rose-500" : "text-slate-600"}`}
          />
        </button>
        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700">
          {experience.category}
        </span>
      </div>
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-2 text-lg font-semibold text-slate-900">{experience.title}</h3>
          <span className="whitespace-nowrap text-lg font-bold text-slate-900">${experience.price}</span>
        </div>

        <p className="line-clamp-2 text-sm text-slate-600">{experience.description}</p>

        <div className="flex items-center justify-between text-sm text-slate-600">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-4 w-4 text-sky-600" /> {experience.destination}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
            <Star className="h-4 w-4 fill-amber-400" /> {experience.rating}
          </span>
        </div>

        <Link
          href={`/experiences/${experience.id}`}
          className="inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
        >
          Ver detalle
        </Link>
      </div>
    </article>
  );
}
