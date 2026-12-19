export const BUSINESS = {
  name: "Elotes y Raspados El Padrino",
  shortName: "El Padrino",
  whatsappDisplay: "453-136-7396",
  alternatePhone: "453-159-5384",
  whatsappUrl: "https://wa.me/5214531367396",
  instagramUrl: "https://www.instagram.com/elotes_y_raspados_elpadrino/",
  instagramHandle: "@elotes_y_raspados_elpadrino",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Centro+de+Salud+La+Ruana+Michoac%C3%A1n",
  location: "Frente al Centro de Salud, La Ruana, Michoacán",
  municipality: "Felipe Carrillo Puerto",
  schedule: "Martes a domingo · 1:00 p.m. a 9:30 p.m.",
} as const;

export interface MenuVariant {
  label: string;
  price: number;
}

export interface MenuProduct {
  id: string;
  name: string;
  note?: string;
  price?: number;
  variants?: MenuVariant[];
  flavors?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  eyebrow: string;
  products: MenuProduct[];
}

export const RASPADO_FLAVORS = [
  "Tamarindo",
  "Diablito",
  "Guayaba",
  "Leche",
  "Mango",
  "Piña",
  "Galleta María",
  "Fresa",
  "Nuez",
  "Coco",
] as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "elotes",
    name: "Elotes",
    eyebrow: "Los consentidos",
    products: [
      { id: "tostielote", name: "Tostielote", note: "Sabritas al gusto", price: 65 },
      { id: "marranada", name: "Marranada", price: 65 },
      { id: "elote-entero", name: "Elote entero", price: 30 },
      {
        id: "elote-vaso",
        name: "Elote en vaso",
        variants: [
          { label: "Chico", price: 30 },
          { label: "Mediano", price: 40 },
          { label: "Grande", price: 50 },
        ],
      },
      { id: "marucha-elote", name: "Marucha elote", price: 100 },
      { id: "vaso-loco", name: "Vaso loco", price: 70 },
      { id: "chelote", name: "Chelote", price: 50 },
      { id: "volcan", name: "Volcán", price: 100 },
    ],
  },
  {
    id: "raspados",
    name: "Raspados",
    eyebrow: "Fríos y llenos de sabor",
    products: [
      {
        id: "raspado",
        name: "Raspado",
        flavors: true,
        variants: [
          { label: "Chico", price: 20 },
          { label: "Mediano", price: 30 },
          { label: "Grande", price: 40 },
        ],
      },
    ],
  },
  {
    id: "botanitas",
    name: "Botanas",
    eyebrow: "Para seguir picando",
    products: [
      { id: "dorilocos", name: "Dorilocos", note: "Sabritas al gusto", price: 70 },
      { id: "puercadas", name: "Puercadas", price: 50 },
      { id: "puercadas-elote", name: "Puercadas con elote", price: 50 },
    ],
  },
];


