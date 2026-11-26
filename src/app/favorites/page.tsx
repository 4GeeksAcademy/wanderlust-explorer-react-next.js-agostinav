"use client";

import ExperienceCard from "@/components/ExperienceCard";
import { useFavorites } from "@/components/FavoritesProvider";
import { experiences } from "@/data/experiences";

export default function FavoritesPage() {
  const { favoriteIds, toggleFavorite } = useFavorites();
  const favorites = experiences.filter((experience) => favoriteIds.includes(experience.id));

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#F6F3EB]">
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#C58B68]">Tus viajes pendientes</p>
        <h1 className="font-serif text-4xl font-semibold text-[#183B35] sm:text-5xl">Favoritos</h1>

        {favorites.length === 0 ? (
          <div className="mt-8 rounded-lg border border-[#202C29]/10 bg-white px-6 py-20 text-center">
            <p className="font-serif text-2xl font-semibold text-[#202C29]">Aún no tienes favoritos</p>
            <p className="mt-2 text-sm text-[#202C29]/60">Guarda experiencias desde el explorador para encontrarlas aquí.</p>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {favorites.map((experience) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                isFavorite={true}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
