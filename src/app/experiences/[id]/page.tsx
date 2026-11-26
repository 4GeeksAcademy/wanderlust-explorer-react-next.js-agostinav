import Link from "next/link";
import { Suspense } from "react";
import { experiences } from "@/data/experiences";
import ExperienceDetail from "@/components/ExperienceDetail";

async function ExperienceDetailContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const experience = experiences.find((item) => item.id === id);

  if (!experience) {
    return (
      <main className="grid min-h-[calc(100vh-4rem)] place-items-center bg-[#F6F3EB] px-5">
        <div className="text-center">
          <p className="text-xs font-bold uppercase text-[#C58B68]">Experiencia no encontrada</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#202C29]">Esta experiencia no existe</h1>
          <Link href="/experiences" className="mt-6 inline-block rounded-md bg-[#183B35] px-5 py-3 text-sm font-bold text-white">
            Volver al explorador
          </Link>
        </div>
      </main>
    );
  }

  return <ExperienceDetail experience={experience} />;
}

export default function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<main className="min-h-[calc(100vh-4rem)] bg-[#F6F3EB]" />}>
      <ExperienceDetailContent params={params} />
    </Suspense>
  );
}
