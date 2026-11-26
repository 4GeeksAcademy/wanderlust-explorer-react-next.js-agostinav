import Link from "next/link";
import type { Experience } from "@/data/experiences";
import { getExperienceImage } from "@/lib/experienceImages";

interface ExperienceCardProps {
  experience: Experience;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export default function ExperienceCard({ experience, isFavorite, onToggleFavorite }: ExperienceCardProps) {
  return (
    <article className="group overflow-hidden rounded-lg border border-[#202C29]/10 bg-white shadow-[0_8px_30px_rgba(32,44,41,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(32,44,41,0.12)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F6F3EB]">
        <Link href={`/experiences/${experience.id}`} aria-label={`Ver ${experience.title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getExperienceImage(experience)}
            alt={experience.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        </Link>
        <button
          type="button"
          onClick={() => onToggleFavorite(experience.id)}
          aria-label={isFavorite ? `Quitar ${experience.title} de favoritos` : `Agregar ${experience.title} a favoritos`}
          aria-pressed={isFavorite}
          className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white/95 shadow-md transition hover:scale-105"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className={`size-5 ${isFavorite ? "fill-[#C58B68] stroke-[#C58B68]" : "fill-white stroke-[#202C29]"} stroke-2`}
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z" />
          </svg>
        </button>
        <span className="absolute bottom-3 left-3 rounded-full bg-[#183B35] px-3 py-1 text-xs font-bold text-white">
          {experience.category}
        </span>
      </div>

      <Link href={`/experiences/${experience.id}`} className="block p-5">
        <p className="mb-2 text-sm font-medium text-[#C58B68]">{experience.destination}</p>
        <h2 className="min-h-12 font-serif text-xl font-semibold leading-6 text-[#202C29]">{experience.title}</h2>
        <div className="mt-4 flex items-end justify-between">
          <p className="text-sm text-[#202C29]/65"><span className="font-bold text-[#202C29]">€{experience.price}</span> por persona</p>
          <p className="text-sm font-bold text-[#202C29]" aria-label={`Valoracion ${experience.rating} de 5`}>
            ★ <span>{experience.rating}</span>
          </p>
        </div>
      </Link>
    </article>
  );
}
