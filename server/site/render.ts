import { FONTS } from '../../src/shared/fonts.js';
import { icon } from '../../src/shared/icons.js';
import { SECTION_ORDER } from '../../src/shared/presets.js';
import type { Item, SiteConfig } from '../../src/shared/types.js';
import { esc, luminance, slugify, whatsappLink } from '../../src/shared/util.js';
import { SITE_CSS } from './siteStyles.js';
import { SITE_JS } from './siteScript.js';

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
  /** Texto da marca d'água da prévia. Sem ele, o site sai limpo (só no .zip pago). */
  watermark?: string;
}

export interface RenderedSite {
  html: string;
  css: string;
  js: string;
  favicon: string;
}

const NICHE_ICON: Record<string, string> = { barbearia: 'scissors', hospedagem: 'home', marmoraria: 'gem', restaurante: 'utensils', academia: 'dumbbell' };

export function renderSite(c: SiteConfig, opt: RenderOptions): RenderedSite {
  const S = c.sections;
  const font = FONTS[c.theme.font] || FONTS.moderna;
  const onPrimary = luminance(c.theme.primary) > 0.45 ? '#000000' : '#ffffff';
  const wa = whatsappLink(c.contact.whatsapp, c.contact.whatsappMessage);
  const tel = c.contact.phone ? `tel:${c.contact.phone.replace(/[^\d+]/g, '')}` : '';
  const ctaHref = wa || tel || '#contato';
  const ext = (h: string) => (h.startsWith('http') ? ' target="_blank" rel="noopener"' : '');
  const ctaAttrs = ext(ctaHref);
  const name = esc(c.brand.name);
  const nIcon = NICHE_ICON[c.niche];
  const img = (src: string | undefined) => (src ? esc(opt.asset(src)) : '');

  // Fotos disponíveis (galeria primeiro), usadas como reserva onde faltar imagem
  const photos = [c.brand.heroImage, ...S.gallery.items.map((g) => g.image), S.about.image].filter(Boolean) as string[];
  const pick = (i: number) => (photos.length ? photos[i % photos.length] : '');

  const ph = (i: number, ico?: string) =>
    `<div class="ph" style="--x:${18 + ((i * 41) % 64)}%;--y:${20 + ((i * 29) % 55)}%">${icon(ico || nIcon, 44)}</div>`;
  const media = (src: string | undefined, i: number, alt = '', ico?: string, eager = false) =>
    src ? `<img src="${img(src)}" alt="${esc(alt)}"${eager ? '' : ' loading="lazy"'}>` : ph(i, ico);

  const head = (sec: { title: string; subtitle: string }, extra = '') =>
    `<header class="head" data-reveal="text">${extra}<h2>${esc(sec.title)}</h2>${sec.subtitle ? `<p>${esc(sec.subtitle)}</p>` : ''}</header>`;

  const logo = c.brand.logo ? `<img class="logo-img" src="${img(c.brand.logo)}" alt="${name}">` : `<span class="mono">${esc(initials(c.brand.name))}</span>`;

  const navItems: [string, string, boolean][] = [
    ['servicos', S.services.eyebrow || 'Serviços', S.services.enabled],
    ['diferenciais', S.features.eyebrow || 'Diferenciais', S.features.enabled],
    ['galeria', S.gallery.eyebrow || 'Galeria', S.gallery.enabled && S.gallery.items.length > 0],
    ['planos', S.pricing.eyebrow || 'Planos', S.pricing.enabled && S.pricing.items.length > 0],
    ['faq', 'Dúvidas', S.faq.enabled && S.faq.items.length > 0],
    ['contato', 'Contato', S.contact.enabled],
  ];
  const nav = navItems
    .filter((n) => n[2])
    .map(([id, label]) => `<a href="#${id}">${esc(label)}</a>`)
    .join('');

  const tags = c.brand.marquee
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const arrows = (target: string) =>
    `<div class="arrows"><button class="arrow" data-prev="${target}" aria-label="Anterior">${icon('chevL', 22)}</button><button class="arrow" data-next="${target}" aria-label="Próximo">${icon('chevR', 22)}</button></div>`;

  const blocks: Record<string, () => string> = {
    gallery: () =>
      S.gallery.items.length
        ? `<section class="sec showcase" id="galeria"><div class="wrap">${head(S.gallery, arrows('slides'))}</div><div class="slides" id="slides" tabindex="0" aria-label="Galeria" data-reveal="media">${S.gallery.items
            .map(
              (g, i) =>
                `<figure class="slide"${g.image ? ` data-full="${img(g.image)}"` : ''}>${media(g.image, i, g.title)}${g.title ? `<figcaption>${esc(g.title)}</figcaption>` : ''}</figure>`,
            )
            .join('')}</div></section>`
        : '',

    stats: () =>
      `<section class="stats"><div class="wrap stats-row">${S.stats.items
        .map((it) => `<div class="stat"><strong data-count>${esc(it.value)}</strong><span>${esc(it.label)}</span></div>`)
        .join('')}</div></section>`,

    about: () =>
      `<section class="sec about" id="sobre"><div class="wrap about-grid"><div class="about-media" data-reveal="media" data-depth>${media(S.about.image || pick(1), 3, c.brand.name)}</div><div class="about-text"><h2>${esc(
        S.about.title,
      )}</h2><p>${esc(S.about.subtitle)}</p>${
        S.about.items.some((i) => i.text) ? `<ul class="checks">${S.about.items.filter((i) => i.text).map((i) => `<li>${icon('check', 18)}${esc(i.text)}</li>`).join('')}</ul>` : ''
      }<a class="btn btn-solid" href="${ctaHref}"${ctaAttrs}>${esc(c.brand.ctaPrimary)}</a></div></div></section>`,

    services: () =>
      `<section class="sec" id="servicos"><div class="wrap">${head(S.services)}<ul class="menu">${S.services.items
        .map(
          (it, i) =>
            `<li class="m-item">${it.image ? `<div class="m-thumb">${media(it.image, i, it.title)}</div>` : `<span class="m-ico">${icon(it.icon, 22)}</span>`}<div class="m-body"><div class="m-line"><h3>${esc(it.title)}</h3>${
              it.price ? `<i></i><span class="m-price">${esc(it.price)}</span>` : ''
            }</div>${it.text ? `<p>${esc(it.text)}</p>` : ''}</div></li>`,
        )
        .join('')}</ul><div class="menu-cta"><a class="btn btn-solid" href="${ctaHref}"${ctaAttrs}>${esc(c.brand.ctaPrimary)}</a></div></div></section>`,

    features: () =>
      `<section class="sec" id="diferenciais"><div class="wrap">${head(S.features)}<div class="tabs" data-tabs><div class="tab-list" role="tablist">${S.features.items
        .map(
          (it, i) =>
            `<button class="tab${i === 0 ? ' on' : ''}" role="tab" aria-selected="${i === 0}" data-tab="${i}"><span class="t-ico">${icon(it.icon, 20)}</span><span class="t-txt"><strong>${esc(
              it.title,
            )}</strong><span>${esc(it.text)}</span></span></button>`,
        )
        .join('')}</div><div class="tab-media" data-reveal="media">${S.features.items
        .map((it, i) => `<div class="pane${i === 0 ? ' on' : ''}" data-pane="${i}">${media(it.image || pick(i + 1), i + 5, it.title, it.icon)}</div>`)
        .join('')}</div></div></div></section>`,

    steps: () =>
      `<section class="sec"><div class="wrap">${head(S.steps)}<ol class="steps" data-steps>${S.steps.items
        .map((it, i) => `<li><span class="s-num">${i + 1}</span><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p></li>`)
        .join('')}</ol></div></section>`,

    testimonials: () =>
      `<section class="sec"><div class="wrap">${head(S.testimonials, arrows('quotes'))}</div><div class="quotes" id="quotes" tabindex="0">${S.testimonials.items
        .map(
          (t) => {
            const n = Math.round(Number(String(t.value || '').replace(',', '.')));
            const stars = n >= 1 && n <= 5 ? `<div class="stars" role="img" aria-label="${n} de 5 estrelas">${icon('star', 15).repeat(n)}</div>` : '';
            return `<figure class="quote">${stars}<blockquote>${esc(t.text)}</blockquote><figcaption><span class="avatar">${
              t.image ? `<img src="${img(t.image)}" alt="">` : esc(initials(t.name || '?'))
            }</span><span><strong>${esc(t.name)}</strong><small>${esc(t.role)}</small></span></figcaption></figure>`;
          },
        )
        .join('')}</div></section>`,

    pricing: () =>
      S.pricing.items.length
        ? `<section class="sec" id="planos"><div class="wrap">${head(S.pricing)}<div class="plans">${S.pricing.items
            .map(
              (p) =>
                `<article class="plan${p.highlight ? ' hot' : ''}"><div class="plan-top"><h3>${esc(p.name)}</h3>${p.highlight && p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}</div><div class="plan-price"><strong>${esc(
                  p.price,
                )}</strong><span>${esc(p.period)}</span></div><ul>${(p.features || '')
                  .split('\n')
                  .map((f) => f.trim())
                  .filter(Boolean)
                  .map((f) => `<li>${icon('check', 16)}${esc(f)}</li>`)
                  .join('')}</ul><a class="btn ${p.highlight ? 'btn-solid' : 'btn-line'}" href="${ctaHref}"${ctaAttrs}>Assinar ${esc(p.name)}</a></article>`,
            )
            .join('')}</div></div></section>`
        : '',

    faq: () =>
      S.faq.items.length
        ? `<section class="sec" id="faq"><div class="wrap faq-grid">${head(S.faq)}<div class="faq">${S.faq.items
            .map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(f.q)}<i aria-hidden="true"></i></summary><p>${esc(f.a)}</p></details>`)
            .join('')}</div></div></section>`
        : '',

    cta: () =>
      `<section class="cta"><div class="cta-bg" data-parallax=".25">${media(pick(2), 9)}</div><div class="wrap cta-in"><h2>${esc(S.cta.title)}</h2>${S.cta.subtitle ? `<p>${esc(S.cta.subtitle)}</p>` : ''}<div class="btns"><a class="btn btn-solid btn-lg" href="${ctaHref}"${ctaAttrs}>${esc(
        S.cta.button || c.brand.ctaPrimary,
      )}</a>${tel && wa ? `<a class="btn btn-line btn-lg" href="${tel}">Ligar ${esc(c.contact.phone)}</a>` : ''}</div></div></section>`,

    contact: () => {
      const ct = c.contact;
      const rows: [string, string, string][] = [
        ['WhatsApp', ct.whatsapp, wa],
        ['Telefone', ct.phone, tel],
        ['E-mail', ct.email, ct.email ? `mailto:${ct.email}` : ''],
        ['Instagram', ct.instagram, ct.instagram ? `https://instagram.com/${ct.instagram.replace(/^@/, '').trim()}` : ''],
        ['Endereço', ct.address, ct.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ct.address)}` : ''],
        ['Horário', ct.hours, ''],
      ];
      const list = rows
        .filter((r) => r[1])
        .map(([label, val, href]) => `<div class="c-row"><dt>${label}</dt><dd>${href ? `<a href="${esc(href)}"${ext(href)}>${esc(val)}</a>` : esc(val)}</dd></div>`)
        .join('');
      const map =
        ct.showMap && ct.address
          ? `<div class="map"><iframe title="Mapa: ${esc(ct.address)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(ct.address)}&output=embed"></iframe></div>`
          : '';
      return `<section class="sec" id="contato"><div class="wrap contact${map ? '' : ' no-map'}"><div>${head(S.contact)}<dl class="c-list">${list}</dl></div>${map}</div></section>`;
    },
  };

  const body = SECTION_ORDER.filter((id) => S[id]?.enabled).map((id) => blocks[id]()).join('\n');

  const heroSrc = c.brand.heroImage || pick(0);
  const year = new Date().getFullYear();
  const socials = [
    c.contact.instagram && [`https://instagram.com/${c.contact.instagram.replace(/^@/, '').trim()}`, 'instagram', 'Instagram'],
    wa && [wa, 'whatsapp', 'WhatsApp'],
    c.contact.email && [`mailto:${c.contact.email}`, 'mail', 'E-mail'],
  ].filter(Boolean) as [string, string, string][];

  const vars = `:root{--p:${c.theme.primary};--s:${c.theme.secondary};--bg:${c.theme.background};--on-p:${onPrimary};--r:${c.theme.radius}px;--fd:${font.display},system-ui,sans-serif;--fb:${font.body},system-ui,sans-serif;--tt:${font.upper ? 'uppercase' : 'none'};--fs:${font.stretch || '100%'};--fw:${font.weight};--ls:${font.upper ? '-.01em' : '-.02em'}}`;
  const css = vars + SITE_CSS;

  const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="${c.theme.primary}"/><text x="32" y="42" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="26" fill="${onPrimary}">${esc(initials(c.brand.name))}</text></svg>`;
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
<html lang="pt-BR"${opt.preview ? ' class="preview"' : ''}${c.theme.glow ? ' data-motion' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${name}${c.brand.eyebrow ? ` | ${esc(c.brand.eyebrow)}` : ''}</title>
<meta name="description" content="${esc(c.brand.metaDescription)}">${opt.watermark ? '\n<meta name="robots" content="noindex, nofollow">' : ''}
<meta name="theme-color" content="${esc(c.theme.background)}">
<meta property="og:title" content="${name}">
<meta property="og:description" content="${esc(c.brand.metaDescription)}">
<meta property="og:type" content="website">
${heroSrc && !heroSrc.startsWith('data:') ? `<meta property="og:image" content="${img(heroSrc)}">` : ''}
<link rel="icon" href="${faviconHref}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${font.google}&display=swap">
${opt.preview ? `<style>${css}</style>` : '<link rel="stylesheet" href="style.css">'}
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
</head>
<body>
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<header class="nav" id="topo">
  <div class="nav-in">
    <a class="brand" href="#topo" aria-label="${name}, início">${logo}<span>${name}</span></a>
    <nav class="links" id="menu" aria-label="Seções">${nav}</nav>
    <div class="nav-cta">
      ${tel ? `<a class="btn btn-line btn-sm hide-sm" href="${tel}">${esc(c.contact.phone)}</a>` : ''}
      <a class="btn btn-solid btn-sm" href="${ctaHref}"${ctaAttrs}>${esc(c.brand.ctaPrimary)}</a>
      <button class="burger" aria-label="Abrir menu" aria-controls="menu" aria-expanded="false">${icon('menu')}</button>
    </div>
  </div>
</header>

<main id="conteudo">
<section class="hero">
  <div class="hero-bg" data-parallax=".35">${media(heroSrc, 0, '', undefined, true)}</div>
  <div class="hero-in" data-hero-out>
    ${c.brand.eyebrow ? `<p class="kicker">${esc(c.brand.eyebrow)}</p>` : ''}
    <h1>${esc(c.brand.headline)}</h1>
    <p class="lead">${esc(c.brand.subheadline)}</p>
    <div class="btns">
      <a class="btn btn-solid btn-lg" href="${ctaHref}"${ctaAttrs}>${esc(c.brand.ctaPrimary)}</a>
      ${c.brand.ctaSecondary ? `<a class="btn btn-line btn-lg" href="#${S.services.enabled ? 'servicos' : 'contato'}">${esc(c.brand.ctaSecondary)}</a>` : ''}
    </div>
  </div>
  ${tags.length ? `<ul class="tags">${tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
</section>
${body}
</main>

<footer class="footer">
  <div class="wrap foot-top">
    <div class="foot-brand"><a class="brand" href="#topo">${logo}<span>${name}</span></a><p>${esc(c.brand.metaDescription)}</p></div>
    <nav class="foot-links" aria-label="Rodapé">${nav}</nav>
    <div class="socials">${socials.map(([h, ic, l]) => `<a href="${esc(h)}"${ext(h)} aria-label="${l}">${icon(ic, 20)}</a>`).join('')}</div>
  </div>
  <div class="wordmark" aria-hidden="true" data-rise style="--n:${Math.max(6, c.brand.name.length)}">${name}</div>
  <div class="wrap foot-bottom"><span>© <span data-year>${year}</span> ${name}</span>${c.contact.address ? `<span>${esc(c.contact.address)}</span>` : ''}</div>
</footer>

${wa ? `<a class="wa-float" href="${esc(wa)}" target="_blank" rel="noopener" aria-label="Conversar no WhatsApp">${icon('whatsapp', 28)}</a>` : ''}
<div class="lightbox" hidden><button aria-label="Fechar">${icon('close')}</button><img alt=""></div>
${opt.watermark ? watermarkHtml(opt.watermark) : ''}
${opt.preview ? `<script>${PREVIEW_JS}</script><script>${SITE_JS}</script>` : '<script src="script.js" defer></script>'}
</body>
</html>`;

  return { html, css, js: SITE_JS, favicon };
}

export type { Item };
export { esc, slugify };

/** Marca d'água da prévia: um padrão diagonal por cima de tudo e uma faixa fixa embaixo. */
/* Só na prévia (iframe srcdoc):
   - volta para a mesma altura da página depois de cada edição, antes dos
     efeitos começarem, para nada "reaparecer" animado a cada tecla;
   - um link "#secao" abriria o gerador de novo dentro do quadro: aqui os
     links internos só rolam a página e os externos abrem em nova aba. */
const PREVIEW_JS = `(function(){var y=+document.body.getAttribute('data-restore-y')||0;if(y){document.documentElement.style.scrollBehavior='auto';window.scrollTo(0,y);document.documentElement.style.scrollBehavior=''}})();
document.addEventListener('click',function(e){
var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
var h=a.getAttribute('href');e.preventDefault();
if(h.charAt(0)==='#'){var el=h.length>1&&document.getElementById(h.slice(1));
if(el)el.scrollIntoView({behavior:'smooth'});else window.scrollTo({top:0,behavior:'smooth'});return}
window.open(a.href,'_blank','noopener')},true);`;

function watermarkHtml(text: string): string {
  const t = esc(text);
  const tile = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="260"><text x="50%" y="50%" fill="rgba(255,255,255,0.13)" font-family="Arial,sans-serif" font-size="22" font-weight="700" text-anchor="middle" transform="rotate(-24 210 130)">${t}</text></svg>`;
  return `<div aria-hidden="true" style="position:fixed;inset:0;z-index:2147483646;pointer-events:none;background-image:url('data:image/svg+xml,${encodeURIComponent(tile)}')"></div><div style="position:fixed;left:0;right:0;bottom:0;z-index:2147483647;padding:10px 16px;background:#000;color:#fff;font:600 13px/1.4 Arial,sans-serif;text-align:center;border-top:1px solid #333">${t}: o site baixado sai sem esta marca</div>`;
}
