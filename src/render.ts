import { icon } from './icons';
import { SECTION_ORDER } from './presets';
import type { FontPair, Item, SiteConfig } from './types';
import { SITE_CSS } from './siteStyles';
import { SITE_JS } from './siteScript';

export const FONTS: Record<FontPair, { label: string; display: string; body: string; google: string; upper?: boolean }> = {
  moderna: { label: 'Moderna (Space Grotesk)', display: "'Space Grotesk'", body: "'Inter'", google: 'family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600' },
  elegante: { label: 'Elegante (Playfair)', display: "'Playfair Display'", body: "'Inter'", google: 'family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Inter:wght@400;500;600' },
  impacto: { label: 'Impacto (Anton)', display: "'Anton'", body: "'Inter'", google: 'family=Anton&family=Inter:wght@400;500;600', upper: true },
  classica: { label: 'Clássica (Cormorant)', display: "'Cormorant Garamond'", body: "'Manrope'", google: 'family=Cormorant+Garamond:wght@500;600;700&family=Manrope:wght@400;500;600' },
  tech: { label: 'Tech (Sora)', display: "'Sora'", body: "'Inter'", google: 'family=Sora:wght@500;600;700&family=Inter:wght@400;500;600' },
};

export const esc = (v: unknown) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function luminance(hex: string): number {
  const h = hex.replace('#', '');
  const n = h.length === 3 ? h.split('').map((c) => c + c).join('') : h.padEnd(6, '0');
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(n.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function whatsappLink(number: string, message: string): string {
  let d = number.replace(/\D/g, '');
  if (!d) return '';
  if (d.length === 10 || d.length === 11) d = '55' + d;
  return `https://wa.me/${d}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

export function slugify(t: string): string {
  return (
    t
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'meu-site'
  );
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((w) => w.length > 2 || /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase() || name.slice(0, 1).toUpperCase();

export interface RenderOptions {
  preview: boolean;
  /** Converte uma imagem (dataURL ou URL) no caminho usado no HTML. */
  asset: (src: string) => string;
}

export interface RenderedSite {
  html: string;
  css: string;
  js: string;
  favicon: string; // conteúdo SVG do favicon (quando não há logo)
}

export function renderSite(c: SiteConfig, opt: RenderOptions): RenderedSite {
  const S = c.sections;
  const font = FONTS[c.theme.font] || FONTS.moderna;
  const onPrimary = luminance(c.theme.primary) > 0.45 ? '#0b0b0c' : '#ffffff';
  const wa = whatsappLink(c.contact.whatsapp, c.contact.whatsappMessage);
  const ctaHref = wa || (c.contact.phone ? `tel:${c.contact.phone.replace(/[^\d+]/g, '')}` : '#contato');
  const ctaAttrs = wa ? ' target="_blank" rel="noopener"' : '';
  const name = esc(c.brand.name);
  const img = (src: string | undefined) => (src ? esc(opt.asset(src)) : '');

  const ph = (i: number, ico: string | undefined, label = '') =>
    `<div class="ph" style="--r:${(i * 67) % 360}deg;--x:${20 + ((i * 37) % 60)}%;--y:${15 + ((i * 53) % 70)}%">${icon(ico, 40)}${label ? `<span>${esc(label)}</span>` : ''}</div>`;
  const media = (src: string | undefined, i: number, ico?: string, label = '', alt = '') =>
    src ? `<img src="${img(src)}" alt="${esc(alt || label)}" loading="lazy">` : ph(i, ico, label);

  const head = (sec: { eyebrow: string; title: string; subtitle: string }, center = true) =>
    `<div class="sec-head${center ? ' center' : ''} reveal">${sec.eyebrow ? `<span class="eyebrow">${esc(sec.eyebrow)}</span>` : ''}<h2>${esc(sec.title)}</h2>${sec.subtitle ? `<p>${esc(sec.subtitle)}</p>` : ''}</div>`;

  // Headline com trecho em gradiente
  const hl = c.brand.headline;
  const hi = c.brand.highlight && hl.includes(c.brand.highlight) ? c.brand.highlight : '';
  const headline = hi
    ? esc(hl.slice(0, hl.indexOf(hi))) + `<span class="grad">${esc(hi)}</span>` + esc(hl.slice(hl.indexOf(hi) + hi.length))
    : esc(hl);

  const logo = c.brand.logo
    ? `<img class="logo-img" src="${img(c.brand.logo)}" alt="${name}">`
    : `<span class="mono">${esc(initials(c.brand.name))}</span>`;

  const nicheIcon: Record<string, string> = { barbearia: 'scissors', hospedagem: 'home', marmoraria: 'gem', restaurante: 'utensils', academia: 'dumbbell' };
  const nIcon = nicheIcon[c.niche];

  const navMap: [string, string, boolean][] = [
    ['servicos', S.services.eyebrow || 'Serviços', S.services.enabled],
    ['diferenciais', S.features.eyebrow || 'Diferenciais', S.features.enabled],
    ['galeria', S.gallery.eyebrow || 'Galeria', S.gallery.enabled],
    ['planos', S.pricing.eyebrow || 'Planos', S.pricing.enabled && S.pricing.items.length > 0],
    ['faq', 'Dúvidas', S.faq.enabled],
    ['contato', 'Contato', S.contact.enabled],
  ];
  const nav = navMap
    .filter((n) => n[2])
    .map(([id, label]) => `<a href="#${id}">${esc(label)}</a>`)
    .join('');

  const marqueeItems = c.brand.marquee
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const galleryItems = S.gallery.items;
  const showcase = galleryItems.length
    ? `<div class="showcase" aria-hidden="true"><div class="showcase-track">${[...galleryItems, ...galleryItems]
        .map((g, i) => `<div class="show-card">${media(g.image, i % galleryItems.length, nIcon, g.title)}</div>`)
        .join('')}</div></div>`
    : '';

  const blocks: Record<string, () => string> = {
    stats: () =>
      `<section class="stats"><div class="wrap stats-grid">${S.stats.items
        .map((it, i) => `<div class="stat reveal" style="--d:${i * 80}ms"><strong class="grad">${esc(it.value)}</strong><span>${esc(it.label)}</span></div>`)
        .join('')}</div></section>`,

    about: () =>
      `<section class="about" id="sobre"><div class="wrap about-grid"><div class="about-media reveal">${media(
        S.about.image || c.brand.heroImage,
        3,
        nIcon,
        '',
        c.brand.name,
      )}<div class="about-badge">${icon('award', 22)}<span>${esc(S.stats.items[0]?.value || '')} ${esc(S.stats.items[0]?.label || '')}</span></div></div><div class="about-text reveal">${
        S.about.eyebrow ? `<span class="eyebrow">${esc(S.about.eyebrow)}</span>` : ''
      }<h2>${esc(S.about.title)}</h2><p>${esc(S.about.subtitle)}</p><ul class="checks">${S.about.items
        .filter((i) => i.text)
        .map((i) => `<li>${icon('check', 18)}${esc(i.text)}</li>`)
        .join('')}</ul><a class="btn btn-primary" href="${ctaHref}"${ctaAttrs}>${esc(c.brand.ctaPrimary)} ${icon('arrow', 18)}</a></div></div></section>`,

    services: () =>
      `<section id="servicos"><div class="wrap">${head(S.services)}<div class="cards">${S.services.items
        .map(
          (it, i) =>
            `<article class="card spot reveal" style="--d:${(i % 3) * 80}ms">${it.image ? `<div class="card-img">${media(it.image, i, it.icon, '', it.title)}</div>` : `<div class="ico">${icon(it.icon)}</div>`}<h3>${esc(
              it.title,
            )}</h3><p>${esc(it.text)}</p>${it.price ? `<div class="price-row"><span class="price">${esc(it.price)}</span><a href="${ctaHref}"${ctaAttrs} aria-label="Reservar ${esc(it.title)}">${icon('arrow', 18)}</a></div>` : ''}</article>`,
        )
        .join('')}</div></div></section>`,

    features: () =>
      `<section id="diferenciais"><div class="wrap">${head(S.features)}<div class="bento">${S.features.items
        .map(
          (it, i) =>
            `<article class="tile spot reveal${i === 0 ? ' tile-big' : ''}" style="--d:${(i % 4) * 70}ms">${
              i === 0 ? `<div class="tile-visual">${media(it.image || galleryItems[0]?.image, 7, it.icon)}</div>` : ''
            }<div class="tile-body"><div class="ico">${icon(it.icon)}</div><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p></div></article>`,
        )
        .join('')}</div></div></section>`,

    gallery: () =>
      `<section id="galeria"><div class="wrap">${head(S.gallery)}<div class="gallery">${galleryItems
        .map(
          (g, i) =>
            `<figure class="g-item reveal" style="--d:${(i % 3) * 70}ms"${g.image ? ` data-full="${img(g.image)}"` : ''}>${media(g.image, i, nIcon, '', g.title)}${
              g.title ? `<figcaption>${esc(g.title)}</figcaption>` : ''
            }</figure>`,
        )
        .join('')}</div></div></section>`,

    steps: () =>
      `<section class="steps-sec"><div class="wrap">${head(S.steps)}<ol class="steps" style="--n:${S.steps.items.length}">${S.steps.items
        .map(
          (it, i) =>
            `<li class="step reveal" style="--d:${i * 100}ms"><div class="step-num"><span>${String(i + 1).padStart(2, '0')}</span>${icon(it.icon, 22)}</div><h3>${esc(
              it.title,
            )}</h3><p>${esc(it.text)}</p></li>`,
        )
        .join('')}</ol></div></section>`,

    testimonials: () =>
      `<section><div class="wrap">${head(S.testimonials)}<div class="quotes">${S.testimonials.items
        .map(
          (t, i) =>
            `<figure class="quote spot reveal" style="--d:${i * 80}ms"><div class="stars">${icon('star', 16).repeat(5)}</div><blockquote>“${esc(t.text)}”</blockquote><figcaption><span class="avatar">${
              t.image ? `<img src="${img(t.image)}" alt="">` : esc(initials(t.name || '?'))
            }</span><span><strong>${esc(t.name)}</strong><small>${esc(t.role)}</small></span></figcaption></figure>`,
        )
        .join('')}</div></div></section>`,

    pricing: () =>
      S.pricing.items.length
        ? `<section id="planos"><div class="wrap">${head(S.pricing)}<div class="plans">${S.pricing.items
            .map(
              (p, i) =>
                `<article class="plan reveal${p.highlight ? ' plan-hot' : ''}" style="--d:${i * 80}ms">${p.highlight && p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}<h3>${esc(
                  p.name,
                )}</h3><div class="plan-price"><strong>${esc(p.price)}</strong><span>${esc(p.period)}</span></div><ul>${(p.features || '')
                  .split('\n')
                  .map((f) => f.trim())
                  .filter(Boolean)
                  .map((f) => `<li>${icon('check', 16)}${esc(f)}</li>`)
                  .join('')}</ul><a class="btn ${p.highlight ? 'btn-primary' : 'btn-ghost'}" href="${ctaHref}"${ctaAttrs}>Quero esse</a></article>`,
            )
            .join('')}</div></div></section>`
        : '',

    faq: () =>
      `<section id="faq"><div class="wrap faq-wrap">${head(S.faq, false)}<div class="faq">${S.faq.items
        .map((f, i) => `<details class="reveal" style="--d:${i * 60}ms"${i === 0 ? ' open' : ''}><summary>${esc(f.q)}<i></i></summary><p>${esc(f.a)}</p></details>`)
        .join('')}</div></div></section>`,

    cta: () =>
      `<section class="cta-sec"><div class="wrap"><div class="cta reveal"><div class="cta-glow"></div><h2>${esc(S.cta.title)}</h2><p>${esc(S.cta.subtitle)}</p><a class="btn btn-light" href="${ctaHref}"${ctaAttrs}>${esc(
        S.cta.button || c.brand.ctaPrimary,
      )} ${icon('arrow', 18)}</a></div></div></section>`,

    contact: () => {
      const ct = c.contact;
      const rows: [string, string, string, string][] = [
        ['whatsapp', 'WhatsApp', ct.whatsapp, wa],
        ['phone', 'Telefone', ct.phone, ct.phone ? `tel:${ct.phone.replace(/[^\d+]/g, '')}` : ''],
        ['mail', 'E-mail', ct.email, ct.email ? `mailto:${ct.email}` : ''],
        ['instagram', 'Instagram', ct.instagram, ct.instagram ? `https://instagram.com/${ct.instagram.replace(/^@/, '').trim()}` : ''],
        ['pin', 'Endereço', ct.address, ct.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ct.address)}` : ''],
        ['clock', 'Horário', ct.hours, ''],
      ];
      const list = rows
        .filter((r) => r[2])
        .map(
          ([ic, label, val, href]) =>
            `<${href ? `a href="${esc(href)}"${href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}` : 'div'} class="c-row spot"><span class="ico">${icon(ic, 20)}</span><span><small>${label}</small><strong>${esc(val)}</strong></span></${href ? 'a' : 'div'}>`,
        )
        .join('');
      const map =
        ct.showMap && ct.address
          ? `<div class="map reveal"><iframe title="Mapa" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(ct.address)}&output=embed"></iframe></div>`
          : '';
      return `<section id="contato"><div class="wrap">${head(S.contact)}<div class="contact${map ? '' : ' no-map'}"><div class="c-list reveal">${list}</div>${map}</div></div></section>`;
    },
  };

  const body = SECTION_ORDER.filter((id) => S[id]?.enabled).map((id) => blocks[id]()).join('\n');

  const heroBg = c.brand.heroImage
    ? `<div class="hero-img"><img src="${img(c.brand.heroImage)}" alt=""></div>`
    : '';

  const year = new Date().getFullYear();
  const socials = [
    c.contact.instagram && [`https://instagram.com/${c.contact.instagram.replace(/^@/, '').trim()}`, 'instagram'],
    wa && [wa, 'whatsapp'],
    c.contact.email && [`mailto:${c.contact.email}`, 'mail'],
  ].filter(Boolean) as [string, string][];

  const vars = `:root{--p:${c.theme.primary};--s:${c.theme.secondary};--bg:${c.theme.background};--on-p:${onPrimary};--r:${c.theme.radius}px;--fd:${font.display},system-ui,sans-serif;--fb:${font.body},system-ui,sans-serif;--tt:${font.upper ? 'uppercase' : 'none'};--ls:${font.upper ? '.01em' : '-.02em'}}`;
  const css = vars + SITE_CSS + (c.theme.glow ? '' : '.glow,.cta-glow{display:none}');

  const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.theme.primary}"/><stop offset="1" stop-color="${c.theme.secondary}"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#g)"/><text x="32" y="42" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="26" fill="${onPrimary}">${esc(initials(c.brand.name))}</text></svg>`;
  const faviconHref = c.brand.logo ? img(c.brand.logo) : opt.preview ? `data:image/svg+xml,${encodeURIComponent(favicon)}` : 'favicon.svg';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ({ barbearia: 'HairSalon', hospedagem: 'LodgingBusiness', marmoraria: 'HomeAndConstructionBusiness', restaurante: 'Restaurant', academia: 'ExerciseGym' } as Record<string, string>)[c.niche] || 'LocalBusiness',
    name: c.brand.name,
    description: c.brand.metaDescription,
    telephone: c.contact.phone || c.contact.whatsapp,
    email: c.contact.email || undefined,
    address: c.contact.address || undefined,
    openingHours: c.contact.hours || undefined,
  };

  const html = `<!DOCTYPE html>
<html lang="pt-BR"${opt.preview ? ' class="preview"' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${name}${c.brand.eyebrow ? ` · ${esc(c.brand.eyebrow)}` : ''}</title>
<meta name="description" content="${esc(c.brand.metaDescription)}">
<meta name="theme-color" content="${esc(c.theme.background)}">
<meta property="og:title" content="${name}">
<meta property="og:description" content="${esc(c.brand.metaDescription)}">
<meta property="og:type" content="website">
${c.brand.heroImage && !c.brand.heroImage.startsWith('data:') ? `<meta property="og:image" content="${img(c.brand.heroImage)}">` : ''}
<link rel="icon" href="${faviconHref}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${font.google}&display=swap">
${opt.preview ? `<style>${css}</style>` : '<link rel="stylesheet" href="style.css">'}
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
</head>
<body>
<header class="nav" id="topo">
  <div class="wrap nav-in">
    <a class="brand" href="#topo">${logo}<span>${name}</span></a>
    <nav class="links" id="menu">${nav}<a class="btn btn-primary btn-sm only-mobile" href="${ctaHref}"${ctaAttrs}>${esc(c.brand.ctaPrimary)}</a></nav>
    <a class="btn btn-primary btn-sm hide-mobile" href="${ctaHref}"${ctaAttrs}>${esc(c.brand.ctaPrimary)}</a>
    <button class="burger" aria-label="Abrir menu" aria-controls="menu" aria-expanded="false">${icon('menu')}</button>
  </div>
</header>

<main>
<section class="hero">
  ${heroBg}
  <div class="glow g1"></div><div class="glow g2"></div><div class="grid-bg"></div>
  <div class="wrap hero-in">
    ${c.brand.eyebrow ? `<span class="pill reveal"><i></i>${esc(c.brand.eyebrow)}</span>` : ''}
    <h1 class="reveal" style="--d:80ms">${headline}</h1>
    <p class="lead reveal" style="--d:160ms">${esc(c.brand.subheadline)}</p>
    <div class="hero-cta reveal" style="--d:240ms">
      <a class="btn btn-primary btn-lg" href="${ctaHref}"${ctaAttrs}>${esc(c.brand.ctaPrimary)} ${icon('arrow', 18)}</a>
      ${c.brand.ctaSecondary ? `<a class="btn btn-ghost btn-lg" href="#${S.services.enabled ? 'servicos' : 'contato'}">${esc(c.brand.ctaSecondary)}</a>` : ''}
    </div>
  </div>
  ${showcase}
</section>
${marqueeItems.length ? `<div class="marquee" aria-hidden="true"><div class="marquee-track">${[...marqueeItems, ...marqueeItems].map((t) => `<span>${esc(t)}</span><b>✦</b>`).join('')}</div></div>` : ''}
${body}
</main>

<footer class="footer">
  <div class="wrap foot-in">
    <div class="foot-brand"><a class="brand" href="#topo">${logo}<span>${name}</span></a><p>${esc(c.brand.metaDescription)}</p></div>
    <div class="foot-links">${nav}</div>
    <div class="socials">${socials.map(([h, ic]) => `<a href="${esc(h)}"${h.startsWith('http') ? ' target="_blank" rel="noopener"' : ''} aria-label="${ic}">${icon(ic, 20)}</a>`).join('')}</div>
  </div>
  <div class="wrap foot-bottom"><span>© <span data-year>${year}</span> ${name}. Todos os direitos reservados.</span>${c.contact.address ? `<span>${esc(c.contact.address)}</span>` : ''}</div>
</footer>

${wa ? `<a class="wa-float" href="${esc(wa)}" target="_blank" rel="noopener" aria-label="Falar no WhatsApp">${icon('whatsapp', 28)}</a>` : ''}
<div class="lightbox" hidden><button aria-label="Fechar">${icon('close')}</button><img alt=""></div>
${opt.preview ? `<script>${SITE_JS}</script>` : '<script src="script.js" defer></script>'}
</body>
</html>`;

  return { html, css, js: SITE_JS, favicon };
}

export type { Item };
