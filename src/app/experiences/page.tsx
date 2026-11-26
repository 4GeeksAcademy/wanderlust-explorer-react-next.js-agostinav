import { Suspense } from "react";
import ExperiencesExplorer from "@/components/ExperiencesExplorer";

export default function ExperiencesPage() {
  return (
    <Suspense fallback={<main className="min-h-[calc(100vh-4rem)] bg-[#F6F3EB]" />}>
      <ExperiencesExplorer />
    </Suspense>
  );
}
