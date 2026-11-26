import type { Experience } from "@/data/experiences";

const adventureImages = [
  "/experiences/sailing-01.jpg",
  "/experiences/sailing-02.jpg",
  "/experiences/adriatic-01.jpg",
  "/experiences/islands-01.jpg",
  "/experiences/kayak-01.jpg",
  "/experiences/mountain-01.jpg",
  "/experiences/hiking-01.jpg",
  "/experiences/hiking-01.jpg",
  "/experiences/rafting-01.jpg",
  "/experiences/mountain-01.jpg",
  "/experiences/dunes-01.jpg",
  "/experiences/diving-01.jpg",
  "/experiences/adriatic-01.jpg",
  "/experiences/safari-01.jpg",
];

const categoryImages: Record<Experience["category"], string[]> = {
  Adventure: adventureImages,
  Culture: [
    "/experiences/culture-01.jpg",
    "/experiences/culture-02.jpg",
    "/experiences/culture-03.jpg",
    "/experiences/culture-04.jpg",
  ],
  Food: [
    "/experiences/food-01.jpg",
    "/experiences/food-02.jpg",
    "/experiences/food-03.jpg",
    "/experiences/food-04.jpg",
    "/experiences/wine-01.jpg",
    "/experiences/coffee-01.jpg",
  ],
  Wellness: [
    "/experiences/yoga-01.jpg",
    "/experiences/spa-01.jpg",
    "/experiences/meditation-01.jpg",
    "/experiences/wellness-01.jpg",
  ],
  Nature: [
    "/experiences/nature-01.jpg",
    "/experiences/nature-02.jpg",
    "/experiences/nature-05.jpg",
    "/experiences/nature-04.jpg",
    "/experiences/nature-05.jpg",
    "/experiences/coast-01.jpg",
    "/experiences/mountain-02.jpg",
    "/experiences/sunset-01.jpg",
  ],
};

function stableVariant(id: string, length: number) {
  const numericId = Number(id.match(/\d+/)?.[0] ?? 0);
  return ((numericId - 1) % length + length) % length;
}

export function getExperienceImage(experience: Experience) {
  const title = experience.title.toLowerCase();
  const destination = experience.destination.toLowerCase();
  const variant = stableVariant(experience.id, 100);

  if (/(vela|velero|sailing)/.test(title) || (/croatia|croacia/.test(destination) && /islas|mar/.test(title))) {
    return variant % 2 === 0 ? "/experiences/sailing-01.jpg" : "/experiences/adriatic-01.jpg";
  }

  if (experience.category === "Adventure") {
    if (/kayak|piragua|piraguismo|canoa|rapidos|rápidos|balsa|rafting/.test(title)) {
      return /rafting|rapidos|rápidos|balsa/.test(title)
        ? "/experiences/rafting-01.jpg"
        : "/experiences/kayak-01.jpg";
    }
    if (/montana|montaña|acantil|escalada|cumbre|volcan|volcánico|sendero/.test(title)) {
      return variant % 3 === 0
        ? "/experiences/mountain-01.jpg"
        : variant % 3 === 1
          ? "/experiences/hiking-01.jpg"
          : "/experiences/mountain-01.jpg";
    }
    if (/bicicleta|ciclismo/.test(title)) return "/experiences/hiking-01.jpg";
    if (/duna|4x4/.test(title)) return "/experiences/dunes-01.jpg";
    if (/buceo|bucear|buceadora/.test(title)) return "/experiences/diving-01.jpg";
    if (/parapente|vuelo|panoramico|panorámica/.test(title)) return "/experiences/adriatic-01.jpg";
    if (/safari/.test(title)) return "/experiences/safari-01.jpg";
  }

  if (experience.category === "Culture") {
    const images = categoryImages.Culture;
    return images[variant % images.length];
  }

  if (experience.category === "Food") {
    const images = categoryImages.Food;
    if (/vino|cata/.test(title)) return "/experiences/wine-01.jpg";
    if (/cafe|café|brunch/.test(title)) return "/experiences/coffee-01.jpg";
    if (/mercado/.test(title)) return "/experiences/food-02.jpg";
    if (/postre|chocolate/.test(title)) return "/experiences/food-03.jpg";
    if (/chef|cocina|mesa|pan/.test(title)) return "/experiences/food-01.jpg";
    return images[variant % images.length];
  }

  if (experience.category === "Wellness") {
    if (/yoga|pilates/.test(title)) return "/experiences/yoga-01.jpg";
    if (/spa|termal|sauna|mineral|aguas/.test(title)) return variant % 2 === 0
      ? "/experiences/spa-01.jpg"
      : "/experiences/wellness-01.jpg";
    if (/medita|mindful|respiracion|respiración/.test(title)) return "/experiences/meditation-01.jpg";
    return categoryImages.Wellness[variant % categoryImages.Wellness.length];
  }

  if (experience.category === "Nature") {
    if (/costa|litoral|playa|coster|acantilado/.test(title)) return "/experiences/coast-01.jpg";
    if (/montana|montaña|alpin|glaciar/.test(title)) return variant % 2 === 0
      ? "/experiences/mountain-02.jpg"
      : "/experiences/nature-04.jpg";
    if (/bosque|jungla|parque|ecologico|ecológico/.test(title)) return variant % 2 === 0
      ? "/experiences/nature-02.jpg"
      : "/experiences/nature-01.jpg";
    if (/laguna|rio|río|humedal|cascada|aguas/.test(title)) return variant % 2 === 0
      ? "/experiences/nature-05.jpg"
      : "/experiences/nature-05.jpg";
    if (/atardecer|mirador/.test(title)) return "/experiences/sunset-01.jpg";
    return categoryImages.Nature[variant % categoryImages.Nature.length];
  }

  if (/croatia|croacia/.test(destination)) return "/experiences/coast-01.jpg";
  return categoryImages[experience.category][variant % categoryImages[experience.category].length];
}
