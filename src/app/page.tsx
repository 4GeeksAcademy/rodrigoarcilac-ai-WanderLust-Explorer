import Link from "next/link";
import { ArrowRight, Globe2, Sparkles, Ticket } from "lucide-react";

export default function Home() {
  return (
    <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="space-y-8">
        <p className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-sky-700">
          <Sparkles className="h-4 w-4" /> Wanderlust Experience Explorer
        </p>

        <div className="space-y-4">
          <h1 className="font-display text-5xl leading-tight text-slate-900 sm:text-6xl">
            Descubre lugares que no aparecen en las guias tradicionales.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            Explora 100 experiencias curadas entre aventura, cultura, gastronomia, bienestar
            y naturaleza. Guarda favoritos y comparte enlaces con filtros activos.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/experiences"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Explorar experiencias
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/favorites"
            className="inline-flex items-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Ver favoritos
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <Globe2 className="h-5 w-5 text-sky-600" />
            <p className="mt-3 text-2xl font-semibold text-slate-900">20+</p>
            <p className="text-sm text-slate-600">Destinos destacados</p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <Ticket className="h-5 w-5 text-amber-600" />
            <p className="mt-3 text-2xl font-semibold text-slate-900">100</p>
            <p className="text-sm text-slate-600">Experiencias disponibles</p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <Sparkles className="h-5 w-5 text-rose-500" />
            <p className="mt-3 text-2xl font-semibold text-slate-900">5</p>
            <p className="text-sm text-slate-600">Categorias principales</p>
          </article>
        </div>
      </section>

      <section className="relative min-h-[420px] overflow-hidden rounded-3xl border border-slate-200 bg-[radial-gradient(circle_at_25%_20%,#78350f_0%,#92400e_18%,transparent_38%),radial-gradient(circle_at_75%_35%,#7dd3fc_0%,#38bdf8_18%,transparent_40%),linear-gradient(150deg,#0f172a_0%,#1e293b_100%)] p-8 text-slate-100 shadow-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-200">Esta semana</p>
        <h2 className="mt-4 font-display text-4xl leading-tight">Split, Croatia</h2>
        <p className="mt-3 max-w-sm text-sm leading-6 text-slate-200">
          Navegacion costera, calas escondidas y atardeceres sobre el Adriatico en una ruta
          premium de dos dias.
        </p>

        <div className="mt-8 space-y-3 rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
          <p className="text-sm text-slate-200">Highlights</p>
          <ul className="space-y-2 text-sm">
            <li>Salida privada en velero con capitan local.</li>
            <li>Paradas para snorkel y picnic mediterraneo.</li>
            <li>Grupo reducido con enfoque sostenible.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
