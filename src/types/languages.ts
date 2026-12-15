export interface Ilanguages {
  id: number | string;
  name: string;
  logo: string;
  badge: string;
  description: string;
  category: string;
  level: string;
  rating: number;
}

export interface LanguagesProps {
  languagespromise: Promise<Ilanguages[]>;
}
