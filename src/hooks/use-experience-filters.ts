"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Experience, ExperienceCategory } from "@/data/experiences";

interface FilterValues {
  search: string;
  category: ExperienceCategory | "";
  destination: string;
}

function isExperienceCategory(value: string): value is ExperienceCategory {
  return ["Adventure", "Culture", "Food", "Wellness", "Nature"].includes(value);
}

export function useExperienceFilters(experiences: Experience[]) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const search = searchParams.get("search") ?? "";
  const rawCategory = searchParams.get("category") ?? "";
  const category: ExperienceCategory | "" = isExperienceCategory(rawCategory)
    ? rawCategory
    : "";
  const destination = searchParams.get("destination") ?? "";

  const setFilters = useCallback(
    (next: Partial<FilterValues>) => {
      const params = new URLSearchParams(searchParams.toString());

      const updates: FilterValues = {
        search,
        category,
        destination,
        ...next,
      };

      if (updates.search.trim()) {
        params.set("search", updates.search.trim());
      } else {
        params.delete("search");
      }

      if (updates.category) {
        params.set("category", updates.category);
      } else {
        params.delete("category");
      }

      if (updates.destination.trim()) {
        params.set("destination", updates.destination.trim());
      } else {
        params.delete("destination");
      }

      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [category, destination, pathname, router, search, searchParams],
  );

  const filteredExperiences = useMemo(() => {
    let searchRegex: RegExp | null = null;

    if (search) {
      try {
        searchRegex = new RegExp(search, "i");
      } catch {
        return [];
      }
    }

    return experiences.filter((experience) => {
      const matchesSearch = searchRegex ? searchRegex.test(experience.title) : true;
      const matchesCategory = category ? experience.category === category : true;
      const matchesDestination = destination
        ? experience.destination.toLowerCase().includes(destination.toLowerCase())
        : true;

      return matchesSearch && matchesCategory && matchesDestination;
    });
  }, [category, destination, experiences, search]);

  return {
    filters: {
      search,
      category,
      destination,
    },
    setFilters,
    filteredExperiences,
  };
}
