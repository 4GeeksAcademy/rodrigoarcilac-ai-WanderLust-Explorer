"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronLeft, MapPin, Star } from "lucide-react";
import { experiences } from "@/data/experiences";
import { useFavorites } from "@/context/favorites-context";

export default function ExperienceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { isFavorite, toggleFavorite } = useFavorites();

  const experience = useMemo(() => experiences.find((item) => item.id === id), [id]);

  useEffect(() => {
    if (!experience) return;
    document.title = `${experience.title} | Wanderlust Labs`;
  }, [experience]);

  if (!experience) {
    return (
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-4 px-4 py-10 sm:px-6">
        <h1 className="text-3xl font-semibold text-slate-900">Experiencia no encontrada</h1>
        <p className="text-slate-600">El identificador solicitado no existe en el dataset local.</p>
        <Link
          href="/experiences"
          className="inline-flex w-fit rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white"
        >
          Volver al explorador
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-10 sm:px-6">
      <Link
        href="/experiences"
        className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-200"
      >
        <ChevronLeft className="h-4 w-4" /> Volver al explorador
      </Link>

      <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div
          className="h-72 w-full bg-cover bg-center sm:h-96"
          style={{ backgroundImage: `url(${experience.imageUrl})` }}
        />

        <div className="space-y-5 p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-sky-700">
                {experience.category}
              </p>
              <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                {experience.title}
              </h1>
            </div>
            <button
              onClick={() => toggleFavorite(experience.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                isFavorite(experience.id)
                  ? "bg-rose-500 text-white"
                  : "bg-slate-900 text-white hover:bg-slate-700"
              }`}
            >
              {isFavorite(experience.id) ? "En favoritos" : "Guardar en favoritos"}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-4 w-4 text-sky-600" /> {experience.destination}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
              <Star className="h-4 w-4 fill-amber-400" /> {experience.rating}
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">
              ${experience.price}
            </span>
          </div>

          <p className="max-w-3xl text-base leading-7 text-slate-700">{experience.description}</p>
        </div>
      </article>
    </div>
  );
}
