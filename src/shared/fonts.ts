import type { FontPair } from './types.js';

export const FONTS: Record<FontPair, { label: string; display: string; body: string; google: string; upper?: boolean; stretch?: string; weight: number }> = {
  moderna: {
    label: 'Expandida (Archivo) · estilo vitrine',
    display: "'Archivo'",
    body: "'Archivo'",
    google: 'family=Archivo:wdth,wght@62..125,400..900',
    upper: true,
    stretch: '125%',
    weight: 800,
  },
  elegante: { label: 'Elegante (Instrument Serif)', display: "'Instrument Serif'", body: "'Instrument Sans'", google: 'family=Instrument+Serif:ital@0;1&family=Instrument+Sans:wght@400;500;600', weight: 400 },
  impacto: { label: 'Impacto (Anton)', display: "'Anton'", body: "'Archivo'", google: 'family=Anton&family=Archivo:wght@400;500;600', upper: true, weight: 400 },
  classica: { label: 'Clássica (Cormorant)', display: "'Cormorant Garamond'", body: "'Manrope'", google: 'family=Cormorant+Garamond:wght@500;600&family=Manrope:wght@400;500;600', weight: 500 },
  tech: { label: 'Geométrica (Sora)', display: "'Sora'", body: "'Sora'", google: 'family=Sora:wght@300;400;600;700', weight: 600 },
};

