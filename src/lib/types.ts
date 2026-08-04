export type Category =
  | "Todos"
  | "Colares"
  | "Brincos"
  | "Pulseiras"
  | "Anéis"
  | "Conjuntos";

export type Product = {
  id: string;
  name: string;
  category: Exclude<Category, "Todos">;
  price: number;
  image: string;
  tag: "Novidade" | "Mais Vendido" | null;
  description: string;
};

export const CATEGORIES: Category[] = [
  "Todos",
  "Colares",
  "Brincos",
  "Pulseiras",
  "Anéis",
  "Conjuntos",
];

/** Substitua pelo WhatsApp real da loja (DDI + DDD + número). */
export const WHATSAPP_NUMBER = "5511999999999";

export const STORE_NAME = "Lita Bijoux";
