"use client";

import { useFavorites } from "@/components/FavoritesProvider";

export default function ProfilePage() {
  const { favoriteIds } = useFavorites();

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#F6F3EB]">
      <section className="mx-auto max-w-5xl px-5 py-10 sm:px-8 lg:py-16">
        <div className="grid gap-6 md:grid-cols-[220px_1fr]">
          <aside className="rounded-lg bg-[#183B35] p-8 text-center text-white">
            <div className="mx-auto grid size-24 place-items-center rounded-full bg-[#C58B68] font-serif text-4xl font-bold">AM</div>
            <h1 className="mt-5 text-xl font-bold">Alex Morgan</h1>
            <p className="mt-1 text-sm text-white/70">Viajero explorador</p>
          </aside>

          <div className="rounded-lg border border-[#202C29]/10 bg-white p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C58B68]">Resumen del viajero</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#202C29]">Tus próximos viajes</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="border-l-4 border-[#C58B68] bg-[#F6F3EB] p-5">
                <p className="text-4xl font-bold text-[#183B35]">{favoriteIds.length}</p>
                <p className="mt-1 text-sm font-semibold text-[#202C29]/65">Experiencias favoritas</p>
              </div>
              <div className="border-l-4 border-[#183B35] bg-[#F6F3EB] p-5">
                <p className="text-4xl font-bold text-[#183B35]">5</p>
                <p className="mt-1 text-sm font-semibold text-[#202C29]/65">Categorías por descubrir</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
