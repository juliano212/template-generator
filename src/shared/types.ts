export type NicheId = 'barbearia' | 'hospedagem' | 'marmoraria' | 'restaurante' | 'academia';

export type FontPair = 'moderna' | 'elegante' | 'impacto' | 'classica' | 'tech';

export type SectionId =
  | 'stats'
  | 'about'
  | 'services'
  | 'features'
  | 'gallery'
  | 'steps'
  | 'testimonials'
  | 'pricing'
  | 'faq'
  | 'cta'
  | 'contact';

/** Um item genérico de lista. Cada seção usa só os campos que fazem sentido pra ela. */
export interface Item {
  icon?: string;
  title?: string;
  text?: string;
  price?: string;
  period?: string;
  image?: string;
  name?: string;
  role?: string;
  value?: string;
  label?: string;
  q?: string;
  a?: string;
  features?: string;
  highlight?: boolean;
  badge?: string;
}

export interface Section {
  enabled: boolean;
  eyebrow: string;
  title: string;
  subtitle: string;
  image?: string;
  button?: string;
  items: Item[];
}

export interface SiteConfig {
  niche: NicheId;
  brand: {
    name: string;
    logo: string; // dataURL ou URL; vazio = monograma
    eyebrow: string;
    headline: string;
    highlight: string; // trecho da headline em gradiente
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    heroImage: string;
    marquee: string; // itens separados por vírgula
    metaDescription: string;
  };
  contact: {
    whatsapp: string;
    whatsappMessage: string;
    phone: string;
    email: string;
    instagram: string;
    address: string;
    hours: string;
    showMap: boolean;
  };
  theme: {
    primary: string;
    secondary: string;
    background: string;
    font: FontPair;
    radius: number;
    glow: boolean;
  };
  sections: Record<SectionId, Section>;
}
