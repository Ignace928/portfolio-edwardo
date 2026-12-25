export type ThemeKey = "1" | "2" | "3" | "4" | "5" | "default";

export type Mode = "light" | "dark" | "system";

export interface Skill {
  tech: string;
  image: string;
  niveau: "Junior" | "Intermédaire" | "Senior";
  description: string;
}

export interface Formation {
  date: string;
  details: string;
}

export interface Projet {
  slug: string;
  title: string;
  detail: string;
  images: string[];
}

export interface Section {
  id: string;
  title: string;
}

export interface ContactFormData {
  nom: string;
  mail: string;
  phone: string;
  objets: string;
  message: string;
}

export interface ActionState {
  success?: boolean;
  error?: string;
  message?: string;
  detail?: Record<string, string>;
}
