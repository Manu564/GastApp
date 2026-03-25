export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
}

export type Category = "Alimentación" | "Transporte" | "Vivienda" | "Entretenimiento" | "Salud" | "Otros";

export const CATEGORIES: Category[] = [
  "Alimentación",
  "Transporte",
  "Vivienda",
  "Entretenimiento",
  "Salud",
  "Otros",
];
