"use client";

import ExperienceCard from "@/components/ExperienceCard";
import FilterBar from "@/components/FilterBar";
import SearchBar from "@/components/SearchBar";
import { useFavorites } from "@/components/FavoritesProvider";
import { useExperiences } from "@/hooks/useExperiences";

export default function ExperiencesExplorer() {
  const {
    search,
    category,
    destination,
    destinations,
    filteredExperiences,
    updateSearch,
    updateCategory,
    updateDestination,
  } = useExperiences();
  const { favoriteIds, toggleFavorite } = useFavorites();

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#F6F3EB]">
      <section className="border-b border-[#202C29]/10 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#C58B68]">Encuentra tu próxima historia</p>
          <h1 className="font-serif text-4xl font-semibold text-[#183B35] sm:text-5xl">Explorar experiencias</h1>
          <div className="mt-8 flex flex-col gap-3 lg:flex-row">
            <SearchBar value={search} onChange={updateSearch} />
            <FilterBar
              category={category}
              destination={destination}
              destinations={destinations}
              onCategoryChange={updateCategory}
              onDestinationChange={updateDestination}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:py-12">
        <p className="mb-6 text-sm font-semibold text-[#202C29]/65">
          {filteredExperiences.length} {filteredExperiences.length === 1 ? "experiencia" : "experiencias"}
        </p>
        {filteredExperiences.length === 0 ? (
          <div className="rounded-lg border border-[#202C29]/10 bg-white px-6 py-20 text-center">
            <p className="font-serif text-2xl font-semibold text-[#202C29]">No se encontraron resultados</p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredExperiences.map((experience) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                isFavorite={favoriteIds.includes(experience.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
