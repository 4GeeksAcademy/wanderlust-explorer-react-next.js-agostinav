"use client";

import { useEffect } from "react";
import type { Experience } from "@/data/experiences";
import { useFavorites } from "@/components/FavoritesProvider";
import { getExperienceImage } from "@/lib/experienceImages";

export default function ExperienceDetail({ experience }: { experience: Experience }) {
  const { favoriteIds, toggleFavorite } = useFavorites();
  const isFavorite = favoriteIds.includes(experience.id);

  useEffect(() => {
    document.title = `${experience.title} | Wanderlust Explorer`;
  }, [experience.title]);

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#F6F3EB]">
      <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:py-14">
        <div className="overflow-hidden rounded-lg bg-white shadow-[0_16px_50px_rgba(32,44,41,0.10)]">
          <div className="relative aspect-[16/9] max-h-[560px] overflow-hidden bg-[#E8E2D5]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={getExperienceImage(experience)} alt={experience.title} className="h-full w-full object-cover" />
            <span className="absolute bottom-5 left-5 rounded-full bg-[#183B35] px-4 py-2 text-sm font-bold text-white">
              {experience.category}
            </span>
          </div>

          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_280px] lg:p-10">
            <div>
              <p className="mb-3 text-sm font-bold text-[#C58B68]">{experience.destination}</p>
              <h1 className="font-serif text-3xl font-semibold leading-tight text-[#202C29] sm:text-5xl">{experience.title}</h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-[#202C29]/75">{experience.description}</p>
            </div>

            <aside className="h-fit border-t border-[#202C29]/10 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="text-sm text-[#202C29]/60">Desde</p>
              <p className="mt-1 text-3xl font-bold text-[#183B35]">€{experience.price}</p>
              <p className="mt-2 text-sm font-semibold text-[#202C29]">★ {experience.rating} / 5</p>
              <button
                type="button"
                onClick={() => toggleFavorite(experience.id)}
                aria-pressed={isFavorite}
                className={`mt-6 w-full rounded-md px-5 py-3 text-sm font-bold transition ${
                  isFavorite
                    ? "border border-[#C58B68] bg-[#C58B68]/10 text-[#202C29]"
                    : "bg-[#183B35] text-white hover:bg-[#202C29]"
                }`}
              >
                {isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
              </button>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
