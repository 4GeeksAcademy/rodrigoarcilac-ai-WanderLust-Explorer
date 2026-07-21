"use client";

import { Compass, Heart, Sparkles } from "lucide-react";
import { useFavorites } from "@/context/favorites-context";

export default function ProfilePage() {
  const { favoritesCount } = useFavorites();

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-4 py-10 sm:px-6">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="bg-linear-to-r from-amber-300 via-orange-300 to-pink-300 p-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-slate-700">Perfil viajero</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-900">Rodrigo Arcila</h1>
          <p className="mt-3 max-w-2xl text-slate-700">
            Explorador urbano y amante de experiencias locales. Priorizo rutas sostenibles,
            gastronomia autentica y propuestas culturales con impacto positivo.
          </p>
        </div>
        <div className="grid gap-4 p-6 sm:grid-cols-3">
          <article className="rounded-2xl bg-slate-50 p-5">
            <Heart className="h-5 w-5 text-rose-500" />
            <p className="mt-4 text-sm text-slate-500">Favoritos guardados</p>
            <p className="text-3xl font-semibold text-slate-900">{favoritesCount}</p>
          </article>
          <article className="rounded-2xl bg-slate-50 p-5">
            <Compass className="h-5 w-5 text-sky-600" />
            <p className="mt-4 text-sm text-slate-500">Destinos explorados</p>
            <p className="text-3xl font-semibold text-slate-900">18</p>
          </article>
          <article className="rounded-2xl bg-slate-50 p-5">
            <Sparkles className="h-5 w-5 text-amber-600" />
            <p className="mt-4 text-sm text-slate-500">Experiencias completadas</p>
            <p className="text-3xl font-semibold text-slate-900">42</p>
          </article>
        </div>
      </section>
    </div>
  );
}
