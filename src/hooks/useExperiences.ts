"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { experiences, EXPERIENCE_CATEGORIES, type Experience } from "@/data/experiences";

export function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function useExperiences() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const search = searchParams.get("search") ?? "";
  const categoryParam = (searchParams.get("category") ?? "").toLowerCase();
  const destination = searchParams.get("destination") ?? "";

  const category = EXPERIENCE_CATEGORIES.find(
    (item) => item.toLowerCase() === categoryParam,
  )?.toLowerCase() ?? "";

  const filteredExperiences = useMemo(() => {
    let titleRegex: RegExp | null = null;
    if (search.trim()) {
      titleRegex = new RegExp(escapeRegex(search.trim()), "i");
    }

    return experiences.filter((experience) => {
      const matchesSearch = titleRegex ? titleRegex.test(experience.title) : true;
      const matchesCategory = !category
        ? true
        : experience.category.toLowerCase() === category;
      const matchesDestination = !destination
        ? true
        : experience.destination.toLowerCase().includes(destination.toLowerCase());

      return matchesSearch && matchesCategory && matchesDestination;
    });
  }, [search, category, destination]);

  const destinations = useMemo(() => {
    const values = new Set<string>();
    experiences.forEach((experience) => {
      experience.destination.split(",").forEach((part) => values.add(part.trim()));
    });
    return Array.from(values).sort((a, b) => a.localeCompare(b));
  }, []);

  const updateParam = (name: "search" | "category" | "destination", value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const trimmed = value.trim();

    if (trimmed) {
      params.set(name, trimmed);
    } else {
      params.delete(name);
    }

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname);
  };

  return {
    search,
    category,
    destination,
    destinations,
    filteredExperiences: filteredExperiences as Experience[],
    updateSearch: (value: string) => updateParam("search", value),
    updateCategory: (value: string) => updateParam("category", value),
    updateDestination: (value: string) => updateParam("destination", value),
  };
}
