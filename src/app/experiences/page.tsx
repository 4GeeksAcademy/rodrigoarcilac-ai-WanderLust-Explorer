import { Suspense } from "react";
import { ExperiencesExplorer } from "@/components/experiences-explorer";

export default function ExperiencesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-4 py-10 sm:px-6">
          <p className="text-slate-600">Cargando explorador...</p>
        </div>
      }
    >
      <ExperiencesExplorer />
    </Suspense>
  );
}
