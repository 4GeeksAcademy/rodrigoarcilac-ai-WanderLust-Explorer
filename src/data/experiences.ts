export type ExperienceCategory =
  | "Adventure"
  | "Culture"
  | "Food"
  | "Wellness"
  | "Nature";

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

const categories: ExperienceCategory[] = [
  "Adventure",
  "Culture",
  "Food",
  "Wellness",
  "Nature",
];

const destinationPool = [
  "Split, Croatia",
  "Bangkok, Thailand",
  "Kyoto, Japan",
  "Oaxaca, Mexico",
  "Marrakech, Morocco",
  "Porto, Portugal",
  "Medellin, Colombia",
  "Cappadocia, Turkey",
  "Queenstown, New Zealand",
  "Reykjavik, Iceland",
  "Cusco, Peru",
  "Tbilisi, Georgia",
  "Chiang Mai, Thailand",
  "Valletta, Malta",
  "Sapa, Vietnam",
  "Bordeaux, France",
  "Ljubljana, Slovenia",
  "Sicily, Italy",
  "Seville, Spain",
  "Ubud, Indonesia",
];

const adventureTitles = [
  "Ruta de acantilados",
  "Travesia en velero",
  "Ascenso al amanecer",
  "Expedicion en kayak",
  "Caminata volcanica",
];

const cultureTitles = [
  "Museos secretos",
  "Barrio de artesanos",
  "Arquitectura viva",
  "Historia bajo estrellas",
  "Rituales locales",
];

const foodTitles = [
  "Sabores de mercado",
  "Cocina callejera",
  "Taller de pasta",
  "Ruta de cafes",
  "Cena con chef local",
];

const wellnessTitles = [
  "Retiro de respiracion",
  "Yoga frente al mar",
  "Circuito termal",
  "Mindfulness en bosque",
  "Sesion de sonido",
];

const natureTitles = [
  "Safari fotografico",
  "Jardin de nubes",
  "Sendero de cascadas",
  "Lagunas escondidas",
  "Aves del amanecer",
];

const titleMap: Record<ExperienceCategory, string[]> = {
  Adventure: adventureTitles,
  Culture: cultureTitles,
  Food: foodTitles,
  Wellness: wellnessTitles,
  Nature: natureTitles,
};

function getSeededDescription(category: ExperienceCategory, destination: string): string {
  const narratives: Record<ExperienceCategory, string> = {
    Adventure:
      "Una experiencia de ritmo alto con guias expertos, tramos panoramicos y momentos de adrenalina controlada.",
    Culture:
      "Un recorrido curado para comprender tradiciones, relatos y expresiones artisticas autenticas del destino.",
    Food:
      "Un viaje gastronomico entre mercados, recetas ancestrales y degustaciones con productores locales.",
    Wellness:
      "Una pausa intencional para recuperar energia con practicas de bienestar, calma y conexion personal.",
    Nature:
      "Inmersion en paisajes naturales con enfoque sostenible, observacion consciente y baja huella ambiental.",
  };

  return `${narratives[category]} Punto de encuentro en ${destination}. Incluye recomendaciones personalizadas para antes y despues de la actividad.`;
}

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const experiences: Experience[] = Array.from({ length: 100 }, (_, index) => {
  const category = categories[index % categories.length];
  const destination = destinationPool[index % destinationPool.length];
  const options = titleMap[category];
  const shortTitle = options[index % options.length];
  const id = `${toSlug(shortTitle)}-${index + 1}`;
  const price = 45 + ((index * 13) % 180);
  const rating = Number((4.2 + ((index * 7) % 8) * 0.1).toFixed(1));

  return {
    id,
    title: `${shortTitle} en ${destination.split(",")[0]}`,
    description: getSeededDescription(category, destination),
    category,
    destination,
    price,
    rating,
    imageUrl: `https://source.unsplash.com/1600x900/?travel,landscape&sig=${index + 1}`,
  };
});

export const categoryOptions = categories;
export const destinationOptions = Array.from(
  new Set(experiences.map((experience) => experience.destination)),
);
