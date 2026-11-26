export type ExperienceCategory = "Adventure" | "Culture" | "Food" | "Wellness" | "Nature";

export interface Experience {
  id: string;
  title: string;
  description: string;
  category: ExperienceCategory;
  destination: string;
  price: number;
  rating: number;
  imageUrl: string;
}

export const EXPERIENCE_CATEGORIES: ExperienceCategory[] = [
  "Adventure",
  "Culture",
  "Food",
  "Wellness",
  "Nature",
];

const locations = [
  ["Split", "Croatia"], ["Kyoto", "Japan"], ["Lisbon", "Portugal"], ["Marrakech", "Morocco"],
  ["Reykjavik", "Iceland"], ["Bangkok", "Thailand"], ["Cartagena", "Colombia"], ["Barcelona", "Spain"],
  ["Cape Town", "South Africa"], ["Queenstown", "New Zealand"], ["Rome", "Italy"], ["Cusco", "Peru"],
  ["Hanoi", "Vietnam"], ["Amalfi", "Italy"], ["Seoul", "South Korea"], ["Dubai", "United Arab Emirates"],
  ["Buenos Aires", "Argentina"], ["New York", "United States"], ["Copenhagen", "Denmark"], ["Bali", "Indonesia"],
] as const;

const titles: Record<ExperienceCategory, readonly string[]> = {
  Adventure: [
    "Ruta de vela entre islas", "Ascenso al amanecer", "Aventura en kayak", "Sendero de montaña",
    "Paseo en bicicleta de montaña", "Descenso en rafting", "Exploración en 4x4", "Caminata volcánica",
    "Buceo costero", "Vuelo panorámico", "Piragüismo por el río", "Travesía en balsa",
    "Escalada urbana", "Safari sobre ruedas", "Carrera de dunas", "Ciclismo litoral",
    "Rápidos en canoa", "Expedición nocturna", "Parapente panorámico", "Cruce de acantilados",
  ],
  Culture: [
    "Recorrido por barrios históricos", "Visita a museos esenciales", "Ruta artística local", "Arquitectura y leyendas",
    "Taller artesanal tradicional", "Mercados y memorias", "Circuito de monumentos", "Historia viva",
    "Fotografía urbana", "Teatro y tradiciones", "Patrimonio del centro", "Galerías contemporáneas",
    "Caminata literaria", "Oficios tradicionales", "Ruta de arte callejero", "Celebración local",
    "Museos secretos", "Arquitectura moderna", "Leyendas de la ciudad", "Encuentro cultural",
  ],
  Food: [
    "Mercado gastronómico", "Clase de cocina local", "Ruta de tapas", "Degustación regional",
    "Cata de vinos", "Tour de postres", "Cocina de temporada", "Mesa con chef",
    "Camino del café", "Festival callejero", "Cena en el mercado", "Paseo de sabores",
    "Clase de pan artesanal", "Cata de cervezas", "Brunch de barrio", "Cocina vegetariana",
    "Recorrido de chocolate", "Maridaje local", "Noche de platos tradicionales", "Tour de callejones culinarios",
  ],
  Wellness: [
    "Retiro junto al mar", "Clase de yoga al amanecer", "Circuito termal", "Meditación guiada",
    "Masaje tradicional", "Sendero de respiración", "Escapada de spa", "Baño mineral",
    "Sesión de mindfulness", "Yoga y brunch", "Terapia de sauna", "Rutina de bienestar",
    "Caminata consciente", "Taller de respiración", "Spa urbano", "Clase de pilates",
    "Experiencia de aguas", "Meditación al atardecer", "Taller de autocuidado", "Descanso entre jardines",
  ],
  Nature: [
    "Reserva natural al amanecer", "Senderismo entre lagunas", "Observación de aves", "Bosque ancestral",
    "Ruta de cascadas", "Jardín botánico", "Paseo por la costa", "Excursión glaciar",
    "Safari fotográfico", "Pradera salvaje", "Aves en el humedal", "Camino de faros",
    "Cueva natural", "Valle escondido", "Paseo entre flores", "Mirador alpino",
    "Costa protegida", "Parque ecológico", "Jungla y río", "Atardecer en la montaña",
  ],
};

const imageUrls = [
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1200&q=80",
];

export const experiences: Experience[] = Array.from({ length: 100 }, (_, index) => {
  const category = EXPERIENCE_CATEGORIES[index % EXPERIENCE_CATEGORIES.length];
  const locationIndex = index % locations.length;
  const [city, country] = locations[locationIndex];
  const title = index === 0
    ? "Ruta de vela por las islas de Croacia"
    : `${titles[category][(index * 3 + locationIndex) % titles[category].length]} en ${city}`;

  return {
    id: `experience-${String(index + 1).padStart(3, "0")}`,
    title,
    description: `Descubre ${title.toLowerCase()} con guías locales expertos. Una experiencia cuidadosamente diseñada para conocer ${city}, disfrutar de su entorno y compartir una jornada memorable con un grupo reducido.`,
    category,
    destination: `${city}, ${country}`,
    price: 45 + ((index * 17) % 256),
    rating: Number((4.1 + (index % 9) * 0.1).toFixed(1)),
    imageUrl: imageUrls[index % imageUrls.length],
  };
});
