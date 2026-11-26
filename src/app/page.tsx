import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-[#183B35]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=88"
        alt="Paisaje natural y viajero"
        className="absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(24,59,53,.92)_0%,rgba(24,59,53,.68)_48%,rgba(24,59,53,.12)_100%)]" />
      <section className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl items-center px-5 sm:px-8">
        <div className="max-w-2xl py-20 text-white">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-[#F6CDAE]">Viajes que quedan contigo</p>
          <h1 className="font-serif text-5xl font-semibold leading-[1.02] sm:text-7xl">Encuentra tu próxima historia.</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/85">
            Experiencias únicas, rutas locales y destinos memorables seleccionados para viajeros curiosos.
          </p>
          <Link
            href="/experiences"
            className="mt-8 inline-flex items-center gap-3 rounded-md bg-[#C58B68] px-6 py-4 text-sm font-bold text-[#202C29] transition hover:bg-white"
          >
            Explorar experiencias
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
