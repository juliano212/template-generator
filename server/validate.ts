import { FONTS } from '../src/shared/fonts.js';
import { ICON_NAMES } from '../src/shared/icons.js';
import { NICHES, preset, SECTION_ORDER } from '../src/shared/presets.js';
import type { FontPair, Item, NicheId, SiteConfig } from '../src/shared/types.js';

// Tudo que vem do navegador é tratado como não confiável: só passam campos conhecidos,
// com tipo e tamanho checados. Cores entram no CSS, então só hex de 6 dígitos.

const MAX_TEXT = 2000;
const MAX_ITEMS = 24;
const HEX = /^#[0-9a-f]{6}$/i;
const IMG_TOKEN = /^__img_\d{1,4}__$/;
const ITEM_KEYS: (keyof Item)[] = ['icon', 'title', 'text', 'price', 'period', 'image', 'name', 'role', 'value', 'label', 'q', 'a', 'features', 'highlight', 'badge'];
const IMAGE_KEYS = new Set(['image', 'logo', 'heroImage']);

export interface NormalizeOptions {
  /** Prévia: imagens chegam como marcadores (__img_N__) ou links https; dados embutidos são descartados. */
  allowDataImages: boolean;
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const str = (v: unknown, fallback: string, max = MAX_TEXT) => (typeof v === 'string' ? v.slice(0, max) : fallback);
const bool = (v: unknown, fallback: boolean) => (typeof v === 'boolean' ? v : fallback);

function image(v: unknown, opt: NormalizeOptions): string {
  if (typeof v !== 'string' || !v) return '';
  if (IMG_TOKEN.test(v)) return v;
  if (/^https:\/\/[^\s"'<>]+$/.test(v) && v.length <= 2048) return v;
  if (opt.allowDataImages && /^data:image\/(jpeg|png|webp|gif|svg\+xml);base64,[a-z0-9+/=]+$/i.test(v) && v.length <= 8_000_000) return v;
  return '';
}

function field(key: string, v: unknown, fallback: unknown, opt: NormalizeOptions): unknown {
  if (IMAGE_KEYS.has(key)) return image(v, opt);
  if (typeof fallback === 'boolean') return bool(v, fallback);
  if (key === 'icon') return typeof v === 'string' && ICON_NAMES.includes(v) ? v : (fallback ?? 'star');
  return str(v, typeof fallback === 'string' ? fallback : '');
}

export function normalizeConfig(input: unknown, opt: NormalizeOptions): SiteConfig {
  if (!isObj(input)) throw new BadRequest('Projeto inválido.');
  const niche = NICHES.some((n) => n.id === input.niche) ? (input.niche as NicheId) : null;
  if (!niche) throw new BadRequest('Nicho inválido.');
  const base = preset(niche);
  const brandIn = isObj(input.brand) ? input.brand : {};
  const contactIn = isObj(input.contact) ? input.contact : {};
  const themeIn = isObj(input.theme) ? input.theme : {};
  const sectionsIn = isObj(input.sections) ? input.sections : {};

  const brand = Object.fromEntries(Object.entries(base.brand).map(([k, d]) => [k, field(k, brandIn[k], d, opt)])) as SiteConfig['brand'];
  const contact = Object.fromEntries(Object.entries(base.contact).map(([k, d]) => [k, field(k, contactIn[k], d, opt)])) as SiteConfig['contact'];

  const color = (v: unknown, d: string) => (typeof v === 'string' && HEX.test(v) ? v : d);
  const radius = Number(themeIn.radius);
  const theme: SiteConfig['theme'] = {
    primary: color(themeIn.primary, base.theme.primary),
    secondary: color(themeIn.secondary, base.theme.secondary),
    background: color(themeIn.background, base.theme.background),
    font: typeof themeIn.font === 'string' && themeIn.font in FONTS ? (themeIn.font as FontPair) : base.theme.font,
    radius: Number.isFinite(radius) ? Math.min(32, Math.max(0, Math.round(radius))) : base.theme.radius,
    glow: bool(themeIn.glow, base.theme.glow),
  };

  const sections = Object.fromEntries(
    SECTION_ORDER.map((id) => {
      const d = base.sections[id];
      const s = isObj(sectionsIn[id]) ? (sectionsIn[id] as Record<string, unknown>) : {};
      const items = Array.isArray(s.items)
        ? s.items
            .slice(0, MAX_ITEMS)
            .filter(isObj)
            .map((it) => Object.fromEntries(ITEM_KEYS.filter((k) => k in it).map((k) => [k, field(k, it[k], k === 'highlight' ? false : '', opt)])) as Item)
        : d.items;
      return [
        id,
        {
          enabled: bool(s.enabled, d.enabled),
          eyebrow: str(s.eyebrow, d.eyebrow, 80),
          title: str(s.title, d.title, 200),
          subtitle: str(s.subtitle, d.subtitle),
          image: image(s.image, opt),
          button: str(s.button, d.button || '', 80),
          items,
        },
      ];
    }),
  ) as SiteConfig['sections'];

  return { niche, brand, contact, theme, sections };
}

export class BadRequest extends Error {}
