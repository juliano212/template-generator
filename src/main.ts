import './app.css';
import { FONTS } from './shared/fonts.js';
import { icon, ICON_NAMES } from './shared/icons.js';
import { formatPrice, PLANS, REFUND_DAYS } from './shared/plans.js';
import { NICHES, preset, REVIEW_PLACEHOLDER, SECTION_ORDER } from './shared/presets.js';
import { TUTORIAL_TIPS, tutorialSteps } from './shared/tutorial.js';
import type { NicheId, SectionId, SiteConfig } from './shared/types.js';
import { esc, slugify } from './shared/util.js';
import { currentUser, signInWithGoogle, signOut, type User } from './account.js';

const STORAGE_KEY = 'gerador-sites:projeto';

// ---------- Estado ----------
let config: SiteConfig = load() ?? preset('barbearia');
let tab: 'marca' | 'visual' | 'secoes' | 'contato' = 'marca';
let device: 'desktop' | 'tablet' | 'mobile' = 'desktop';
const openSections = new Set<SectionId>(['services']);

function load(): SiteConfig | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? migrate(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

/** Garante que um projeto salvo tenha todos os campos atuais (preenche com o preset do nicho). */
function migrate(c: SiteConfig): SiteConfig {
  const base = preset(c.niche in { barbearia: 1, hospedagem: 1, marmoraria: 1, restaurante: 1, academia: 1 } ? c.niche : 'barbearia');
  return {
    ...base,
    ...c,
    brand: { ...base.brand, ...c.brand },
    contact: { ...base.contact, ...c.contact },
    theme: { ...base.theme, ...c.theme },
    sections: Object.fromEntries(SECTION_ORDER.map((id) => [id, { ...base.sections[id], ...(c.sections?.[id] || {}) }])) as SiteConfig['sections'],
  };
}

let saveWarned = false;
function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    if (!saveWarned) toast('As imagens ocupam muito espaço para o salvamento automático. Use “Salvar projeto” para não perder nada.', 'warn');
    saveWarned = true;
  }
}

// ---------- Utilidades de caminho ----------
function getPath(path: string): unknown {
  return path.split('.').reduce<any>((o, k) => (o == null ? o : o[k]), config);
}
function setPath(path: string, value: unknown) {
  const keys = path.split('.');
  const last = keys.pop()!;
  const target = keys.reduce<any>((o, k) => o[k], config);
  target[last] = value;
}

// ---------- Campos ----------
type FieldType = 'text' | 'textarea' | 'image' | 'icon' | 'checkbox' | 'color' | 'number';
interface Field {
  key: string;
  label: string;
  type?: FieldType;
  hint?: string;
  placeholder?: string;
}

function field(path: string, f: Field): string {
  const v = getPath(path);
  const id = 'f-' + path.replace(/\./g, '-');
  const t = f.type || 'text';
  const hint = f.hint ? `<small class="hint">${f.hint}</small>` : '';
  switch (t) {
    case 'textarea':
      return `<label class="field"><span>${f.label}</span><textarea id="${id}" data-path="${path}" rows="3" placeholder="${esc(f.placeholder || '')}">${esc(v)}</textarea>${hint}</label>`;
    case 'checkbox':
      return `<label class="check"><input type="checkbox" data-path="${path}" ${v ? 'checked' : ''}><span>${f.label}</span></label>`;
    case 'color':
      return `<label class="field color"><span>${f.label}</span><div class="color-in"><input type="color" data-path="${path}" value="${esc(v)}"><input type="text" data-path="${path}" value="${esc(v)}" maxlength="7"></div></label>`;
    case 'number':
      return `<label class="field"><span>${f.label}</span><input type="range" min="0" max="32" data-path="${path}" value="${esc(v)}"><small class="hint">${esc(v)}px</small></label>`;
    case 'icon':
      return `<div class="field"><span>${f.label}</span><button type="button" class="icon-btn" data-action="pick-icon" data-path="${path}">${icon(String(v || ''), 20)}<em>${esc(v || 'escolher')}</em></button></div>`;
    case 'image': {
      const src = String(v || '');
      return `<div class="field img-field"><span>${f.label}</span><div class="img-row">${
        src ? `<img src="${esc(src)}" alt="">` : `<div class="img-empty">${icon('camera', 20)}</div>`
      }<div class="img-actions"><label class="mini-btn">Enviar imagem<input type="file" accept="image/*" data-image="${path}" hidden></label><input type="url" class="url-in" data-path="${path}" placeholder="ou cole um link (https://...)" value="${
        src.startsWith('data:') ? '' : esc(src)
      }">${src ? `<button type="button" class="link-btn" data-action="clear" data-path="${path}">remover</button>` : ''}</div></div>${hint}</div>`;
    }
    default:
      return `<label class="field"><span>${f.label}</span><input type="text" id="${id}" data-path="${path}" value="${esc(v)}" placeholder="${esc(f.placeholder || '')}">${hint}</label>`;
  }
}

// ---------- Definições das seções ----------
interface SectionDef {
  label: string;
  head: Field[];
  itemLabel?: string;
  itemTitle?: (it: any, i: number) => string;
  itemFields?: Field[];
  max?: number;
  note?: string;
}

const HEAD: Field[] = [
  { key: 'eyebrow', label: 'Etiqueta (texto pequeno acima)' },
  { key: 'title', label: 'Título' },
  { key: 'subtitle', label: 'Subtítulo', type: 'textarea' },
];

const SECTIONS: Record<SectionId, SectionDef> = {
  stats: { label: 'Números', head: [], itemLabel: 'número', max: 4, note: 'Vem desligada. Ligue só com números reais do negócio (anos de mercado, clientes, nota no Google).', itemTitle: (it) => `${it.value} ${it.label}`, itemFields: [{ key: 'value', label: 'Número' }, { key: 'label', label: 'Descrição' }] },
  about: {
    label: 'Sobre',
    head: [...HEAD, { key: 'image', label: 'Imagem (se vazio, usa a imagem de capa)', type: 'image' }],
    itemLabel: 'destaque',
    itemTitle: (it) => it.text,
    itemFields: [{ key: 'text', label: 'Texto do destaque' }],
  },
  services: {
    label: 'Serviços / Produtos',
    head: HEAD,
    itemLabel: 'item',
    itemTitle: (it) => it.title,
    itemFields: [
      { key: 'icon', label: 'Ícone', type: 'icon' },
      { key: 'title', label: 'Nome' },
      { key: 'text', label: 'Descrição', type: 'textarea' },
      { key: 'price', label: 'Preço (opcional)', placeholder: 'R$ 50' },
      { key: 'image', label: 'Foto (opcional, substitui o ícone)', type: 'image' },
    ],
  },
  features: {
    label: 'Diferenciais (grade)',
    head: HEAD,
    itemLabel: 'diferencial',
    itemTitle: (it) => it.title,
    note: 'Aparece como abas: ao clicar em um diferencial, a imagem ao lado troca. Sem imagem própria, usa as fotos da galeria.',
    itemFields: [
      { key: 'icon', label: 'Ícone', type: 'icon' },
      { key: 'title', label: 'Título' },
      { key: 'text', label: 'Texto', type: 'textarea' },
      { key: 'image', label: 'Imagem', type: 'image' },
    ],
  },
  gallery: {
    label: 'Galeria',
    head: HEAD,
    itemLabel: 'foto',
    itemTitle: (it, i) => it.title || `Foto ${i + 1}`,
    note: 'A galeria aparece como um carrossel grande logo abaixo do topo. Fotos na horizontal ficam melhores.',
    itemFields: [
      { key: 'image', label: 'Foto', type: 'image' },
      { key: 'title', label: 'Legenda' },
    ],
  },
  steps: {
    label: 'Como funciona',
    head: HEAD,
    itemLabel: 'passo',
    max: 4,
    itemTitle: (it) => it.title,
    itemFields: [
      { key: 'icon', label: 'Ícone', type: 'icon' },
      { key: 'title', label: 'Título' },
      { key: 'text', label: 'Texto' },
    ],
  },
  testimonials: {
    label: 'Depoimentos',
    head: HEAD,
    itemLabel: 'depoimento',
    itemTitle: (it) => it.name,
    note: 'Vem desligada e sem depoimentos prontos. Cole avaliações reais (Google, Instagram, WhatsApp), com autorização do cliente, e depois ligue a seção.',
    itemFields: [
      { key: 'name', label: 'Nome' },
      { key: 'role', label: 'Descrição (ex: cliente há 2 anos)' },
      { key: 'text', label: 'Depoimento', type: 'textarea' },
      { key: 'value', label: 'Estrelas, de 1 a 5 (opcional: só a nota que o cliente deu)', placeholder: '5' },
      { key: 'image', label: 'Foto (opcional)', type: 'image' },
    ],
  },
  pricing: {
    label: 'Planos / Preços',
    head: HEAD,
    itemLabel: 'plano',
    itemTitle: (it) => `${it.name} · ${it.price}`,
    itemFields: [
      { key: 'name', label: 'Nome do plano' },
      { key: 'price', label: 'Preço', placeholder: 'R$ 99' },
      { key: 'period', label: 'Período', placeholder: '/mês' },
      { key: 'features', label: 'Benefícios (um por linha)', type: 'textarea' },
      { key: 'highlight', label: 'Destacar este plano', type: 'checkbox' },
      { key: 'badge', label: 'Selo do destaque', placeholder: 'Mais popular' },
    ],
  },
  faq: {
    label: 'Perguntas frequentes',
    head: HEAD,
    itemLabel: 'pergunta',
    itemTitle: (it) => it.q,
    itemFields: [
      { key: 'q', label: 'Pergunta' },
      { key: 'a', label: 'Resposta', type: 'textarea' },
    ],
  },
  cta: {
    label: 'Chamada final',
    head: [
      { key: 'title', label: 'Título' },
      { key: 'subtitle', label: 'Texto', type: 'textarea' },
      { key: 'button', label: 'Texto do botão' },
    ],
  },
  contact: { label: 'Contato e mapa', head: [{ key: 'eyebrow', label: 'Etiqueta' }, { key: 'title', label: 'Título' }], note: 'Os dados de contato ficam na aba “Contato”.' },
};

const EMPTY_ITEM: Partial<Record<SectionId, object>> = {
  stats: { value: '100+', label: 'descrição' },
  about: { text: 'Novo destaque' },
  services: { icon: 'star', title: 'Novo item', text: 'Descrição do item.', price: '' },
  features: { icon: 'sparkles', title: 'Novo diferencial', text: 'Descreva o diferencial.' },
  gallery: { title: '' },
  steps: { icon: 'check', title: 'Novo passo', text: 'Descrição.' },
  testimonials: { name: 'Nome do cliente', role: 'Cliente', text: REVIEW_PLACEHOLDER },
  pricing: { name: 'Novo plano', price: 'R$ 0', period: '/mês', features: 'Benefício 1\nBenefício 2' },
  faq: { q: 'Nova pergunta?', a: 'Resposta.' },
};

// ---------- Renderização do painel ----------
function panelHtml(): string {
  if (tab === 'marca') {
    const b = 'brand.';
    return `
      <div class="group"><h4>Identidade</h4>
        ${field(b + 'name', { key: 'name', label: 'Nome do negócio' })}
        ${field(b + 'logo', { key: 'logo', label: 'Logo (PNG com fundo transparente fica melhor)', type: 'image', hint: 'Sem logo, o site usa as iniciais do nome.' })}
      </div>
      <div class="group"><h4>Topo do site (hero)</h4>
        ${field(b + 'eyebrow', { key: 'eyebrow', label: 'Frase curta acima do título' })}
        ${field(b + 'headline', { key: 'headline', label: 'Título principal' })}
        ${field(b + 'subheadline', { key: 'subheadline', label: 'Texto de apoio', type: 'textarea' })}
        <div class="two">${field(b + 'ctaPrimary', { key: 'ctaPrimary', label: 'Botão principal' })}${field(b + 'ctaSecondary', { key: 'ctaSecondary', label: 'Botão secundário' })}</div>
        ${field(b + 'heroImage', { key: 'heroImage', label: 'Imagem de fundo do topo (opcional)', type: 'image' })}
        ${field(b + 'marquee', { key: 'marquee', label: 'Destaques rápidos abaixo do topo (separe por vírgula)', type: 'textarea' })}
      </div>
      <div class="group"><h4>Google / redes sociais</h4>
        ${field(b + 'metaDescription', { key: 'metaDescription', label: 'Descrição do site (aparece no Google)', type: 'textarea' })}
      </div>`;
  }
  if (tab === 'visual') {
    const t = 'theme.';
    const palettes: [string, string, string][] = [
      ['#f5a524', '#e5484d', '#0b0a09'],
      ['#38bdf8', '#a78bfa', '#070b12'],
      ['#d4b483', '#9aa5b1', '#0c0c0d'],
      ['#ff6b35', '#c2185b', '#0d0907'],
      ['#a3e635', '#22d3ee', '#070908'],
      ['#8b5cf6', '#ec4899', '#09070f'],
      ['#10b981', '#3b82f6', '#06090b'],
      ['#f43f5e', '#f59e0b', '#0b0708'],
    ];
    return `
      <div class="group"><h4>Paletas prontas</h4>
        <div class="palettes">${palettes
          .map(
            (p) =>
              `<button type="button" class="palette" data-action="palette" data-value="${p.join(',')}" style="--a:${p[0]};--b:${p[1]};--c:${p[2]}" title="${p.join(' / ')}"></button>`,
          )
          .join('')}</div>
      </div>
      <div class="group"><h4>Cores</h4>
        ${field(t + 'primary', { key: 'primary', label: 'Cor principal', type: 'color' })}
        ${field(t + 'secondary', { key: 'secondary', label: 'Cor secundária (luzes nas imagens sem foto)', type: 'color' })}
        ${field(t + 'background', { key: 'background', label: 'Fundo (use tons bem escuros)', type: 'color' })}
      </div>
      <div class="group"><h4>Tipografia e forma</h4>
        <label class="field"><span>Fontes</span><select data-path="${t}font">${Object.entries(FONTS)
          .map(([k, f]) => `<option value="${k}" ${config.theme.font === k ? 'selected' : ''}>${f.label}</option>`)
          .join('')}</select></label>
        ${field(t + 'radius', { key: 'radius', label: 'Arredondamento dos cantos', type: 'number' })}
        ${field(t + 'glow', { key: 'glow', label: 'Efeitos de movimento: parallax, fotos que se revelam ao rolar, números que contam', type: 'checkbox' })}
      </div>`;
  }
  if (tab === 'contato') {
    const c = 'contact.';
    return `
      <div class="group"><h4>Contato</h4>
        ${field(c + 'whatsapp', { key: 'whatsapp', label: 'WhatsApp (com DDD)', placeholder: '(11) 99999-9999', hint: 'Todos os botões do site abrem conversa neste número.' })}
        ${field(c + 'whatsappMessage', { key: 'whatsappMessage', label: 'Mensagem automática do WhatsApp' })}
        ${field(c + 'phone', { key: 'phone', label: 'Telefone' })}
        ${field(c + 'email', { key: 'email', label: 'E-mail' })}
        ${field(c + 'instagram', { key: 'instagram', label: 'Instagram', placeholder: '@seuperfil' })}
      </div>
      <div class="group"><h4>Endereço e horário</h4>
        ${field(c + 'address', { key: 'address', label: 'Endereço completo' })}
        ${field(c + 'hours', { key: 'hours', label: 'Horário de funcionamento' })}
        ${field(c + 'showMap', { key: 'showMap', label: 'Mostrar mapa do Google', type: 'checkbox' })}
      </div>
      <p class="muted small">Deixe um campo vazio para escondê-lo do site.</p>`;
  }
  // seções
  return `<p class="muted small">Ligue, desligue e edite cada parte do site. A ordem no site segue esta lista.</p>${SECTION_ORDER.map((id) => sectionHtml(id)).join('')}`;
}

function sectionHtml(id: SectionId): string {
  const def = SECTIONS[id];
  const sec = config.sections[id];
  const base = `sections.${id}`;
  const open = openSections.has(id);
  const items = def.itemFields
    ? `<div class="items">${sec.items
        .map((it, i) => {
          const p = `${base}.items.${i}`;
          return `<details class="item"><summary><span>${esc(def.itemTitle?.(it, i) || `${def.itemLabel} ${i + 1}`)}</span><span class="item-tools">
            <button type="button" data-action="move-up" data-path="${base}.items" data-index="${i}" title="Subir">↑</button>
            <button type="button" data-action="move-down" data-path="${base}.items" data-index="${i}" title="Descer">↓</button>
            <button type="button" data-action="remove" data-path="${base}.items" data-index="${i}" title="Remover">✕</button></span></summary>
            <div class="item-body">${def.itemFields!.map((f) => field(`${p}.${f.key}`, f)).join('')}</div></details>`;
        })
        .join('')}</div>${
        !def.max || sec.items.length < def.max ? `<button type="button" class="add-btn" data-action="add" data-section="${id}">+ Adicionar ${def.itemLabel}</button>` : ''
      }`
    : '';
  return `<div class="sec ${sec.enabled ? '' : 'off'} ${open ? 'open' : ''}">
    <div class="sec-top">
      <label class="switch" title="Mostrar no site"><input type="checkbox" data-path="${base}.enabled" ${sec.enabled ? 'checked' : ''}><i></i></label>
      <button type="button" class="sec-name" data-action="toggle-sec" data-section="${id}">${def.label}<small>${def.itemFields ? `${sec.items.length} ${def.itemLabel}${sec.items.length === 1 ? '' : 's'}` : ''}</small><b>${open ? '−' : '+'}</b></button>
    </div>
    ${open ? `<div class="sec-body">${def.note ? `<p class="note">${def.note}</p>` : ''}${def.head.map((f) => field(`${base}.${f.key}`, f)).join('')}${items}</div>` : ''}
  </div>`;
}

// ---------- Layout ----------
const app = document.getElementById('app')!;
app.innerHTML = `
<header class="top">
  <div class="logo"><span>${icon('sparkles', 18)}</span>Gerador de Sites</div>
  <div class="niches" id="niches"></div>
  <div class="actions">
    <div class="menu-wrap" id="account"></div>
    <div class="menu-wrap">
      <button class="btn ghost" data-action="project-menu">Projeto ▾</button>
      <div class="menu" id="project-menu" hidden>
        <button data-action="save-json">💾 Salvar projeto (.json)</button>
        <label>📂 Abrir projeto<input type="file" accept=".json,application/json" id="open-json" hidden></label>
        <button data-action="reset">↺ Recomeçar do modelo do nicho</button>
      </div>
    </div>
    <button class="btn ghost" data-action="tutorial">Como publicar</button>
    <button class="btn primary" data-action="download">${icon('arrow', 16)} Baixar site (.zip)</button>
  </div>
</header>
<div class="main">
  <aside class="panel">
    <nav class="tabs" id="tabs"></nav>
    <form class="panel-body" id="panel" autocomplete="off" onsubmit="return false"></form>
  </aside>
  <section class="stage">
    <div class="stage-bar">
      <div class="devices" id="devices"></div>
      <span class="url">${icon('shield', 14)}<em id="url"></em></span>
      <button class="btn ghost sm" data-action="open-tab" ${(window as any).claude ? 'hidden' : ''}>Abrir em nova aba ↗</button>
    </div>
    <div class="frame-wrap"><iframe id="preview" title="Pré-visualização"></iframe></div>
  </section>
</div>
<div class="icon-pop" id="icon-pop" hidden></div>
<dialog id="tutorial-dlg"></dialog>
<dialog id="ask-dlg" class="ask"><p id="ask-msg"></p><div class="dlg-foot"><button class="btn ghost" value="no">Cancelar</button><button class="btn primary" value="yes">Continuar</button></div></dialog>
<div class="toasts" id="toasts"></div>`;

const panel = document.getElementById('panel') as HTMLFormElement;
const iframe = document.getElementById('preview') as HTMLIFrameElement;

function renderTop() {
  document.getElementById('niches')!.innerHTML = NICHES.map(
    (n) => `<button class="chip ${config.niche === n.id ? 'on' : ''}" data-action="niche" data-value="${n.id}">${n.emoji} ${n.label}</button>`,
  ).join('');
  const tabs: [typeof tab, string][] = [
    ['marca', 'Marca'],
    ['visual', 'Visual'],
    ['secoes', 'Seções'],
    ['contato', 'Contato'],
  ];
  document.getElementById('tabs')!.innerHTML = tabs.map(([id, l]) => `<button class="${tab === id ? 'on' : ''}" data-action="tab" data-value="${id}">${l}</button>`).join('');
  document.getElementById('devices')!.innerHTML = (
    [
      ['desktop', 'Computador'],
      ['tablet', 'Tablet'],
      ['mobile', 'Celular'],
    ] as const
  )
    .map(([d, l]) => `<button class="${device === d ? 'on' : ''}" data-action="device" data-value="${d}">${l}</button>`)
    .join('');
  document.getElementById('url')!.textContent = `${slugify(config.brand.name)}.pages.dev`;
  document.querySelector('.frame-wrap')!.setAttribute('data-device', device);
}

function renderPanel() {
  const scroll = panel.scrollTop;
  panel.innerHTML = panelHtml();
  panel.scrollTop = scroll;
}

// ---------- Preview ----------
// A prévia é montada no servidor (com marca d'água). As fotos não viajam: cada uma vira um
// marcador __img_N__ no pedido e é trocada pela foto local na resposta.
let previewTimer = 0;
let previewAbort: AbortController | null = null;
let lastPreview = '';

function withImageTokens(): { body: string; images: Map<string, string> } {
  const images = new Map<string, string>();
  const byData = new Map<string, string>();
  const body = JSON.stringify(config, (_k, v) => {
    if (typeof v === 'string' && v.startsWith('data:')) {
      let token = byData.get(v);
      if (!token) {
        token = `__img_${byData.size}__`;
        byData.set(v, token);
        images.set(token, v);
      }
      return token;
    }
    return v;
  });
  return { body, images };
}

async function fetchPreview(): Promise<string> {
  previewAbort?.abort();
  previewAbort = new AbortController();
  const { body, images } = withImageTokens();
  const res = await fetch('/api/preview', { method: 'POST', headers: { 'content-type': 'application/json' }, body, signal: previewAbort.signal });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Não foi possível montar a prévia.');
  }
  let html = await res.text();
  images.forEach((data, token) => (html = html.split(token).join(data)));
  return html;
}

function updatePreview(now = false) {
  clearTimeout(previewTimer);
  const run = async () => {
    try {
      const html = await fetchPreview();
      lastPreview = html;
      const y = Math.round(iframe.contentWindow?.scrollY || 0);
      iframe.onload = () => {
        const w = iframe.contentWindow;
        if (w && Math.abs(w.scrollY - y) > 2) w.scrollTo({ top: y, behavior: 'instant' });
      };
      iframe.srcdoc = html.replace('<body>', `<body data-restore-y="${y}">`);
    } catch (err) {
      if ((err as Error).name === 'AbortError') return;
      toast((err as Error).message, 'warn');
    }
  };
  if (now) void run();
  else previewTimer = window.setTimeout(run, 350);
}

function changed(rerenderPanel = false) {
  save();
  if (rerenderPanel) renderPanel();
  renderTop();
  updatePreview();
}

// ---------- Eventos ----------
panel.addEventListener('input', (e) => {
  const el = e.target as HTMLInputElement;
  const path = el.dataset.path;
  if (!path) return;
  let value: unknown = el.value;
  if (el.type === 'checkbox') value = el.checked;
  if (el.type === 'range') {
    value = Number(el.value);
    const h = el.parentElement?.querySelector('.hint');
    if (h) h.textContent = `${value}px`;
  }
  if (el.type === 'color' || (el.closest('.color-in') && /^#[0-9a-f]{6}$/i.test(el.value))) {
    el.closest('.color-in')?.querySelectorAll('input').forEach((i) => i !== el && ((i as HTMLInputElement).value = el.value));
  } else if (el.closest('.color-in')) return; // hex incompleto
  setPath(path, value);
  // Alterações estruturais pedem novo desenho do painel
  const structural = el.type === 'checkbox' && /\.enabled$|\.highlight$/.test(path);
  if (structural) {
    el.closest('.sec')?.classList.toggle('off', !el.checked);
  }
  changed(false);
});

panel.addEventListener('change', async (e) => {
  const el = e.target as HTMLInputElement;
  if (el.classList.contains('url-in')) return renderPanel(); // mostra a miniatura
  const path = el.dataset.image;
  if (!path || !el.files?.[0]) return;
  try {
    const isLogo = path === 'brand.logo';
    setPath(path, await readImage(el.files[0], isLogo ? 600 : 1600, isLogo));
    changed(true);
  } catch {
    toast('Não foi possível ler essa imagem.', 'warn');
  }
});

document.addEventListener('click', async (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-action]');
  const pop = document.getElementById('icon-pop')!;
  if (!btn) {
    if (!(e.target as HTMLElement).closest('#icon-pop')) pop.hidden = true;
    if (!(e.target as HTMLElement).closest('.menu-wrap')) document.getElementById('project-menu')!.hidden = true;
    return;
  }
  const a = btn.dataset.action!;
  const path = btn.dataset.path!;
  const idx = Number(btn.dataset.index);
  if (a !== 'project-menu') document.getElementById('project-menu')!.hidden = true;
  if (a !== 'pick-icon' && a !== 'set-icon') pop.hidden = true;

  switch (a) {
    case 'tab':
      tab = btn.dataset.value as typeof tab;
      renderTop();
      renderPanel();
      panel.scrollTop = 0;
      break;
    case 'device':
      device = btn.dataset.value as typeof device;
      renderTop();
      break;
    case 'niche': {
      const id = btn.dataset.value as NicheId;
      if (id === config.niche) break;
      if (!(await ask('Trocar o nicho vai substituir textos, cores e seções pelo modelo do novo nicho.\nSeus dados de contato e logo serão mantidos. Continuar?'))) break;
      const next = preset(id);
      next.contact = config.contact;
      next.brand.logo = config.brand.logo;
      config = next;
      changed(true);
      break;
    }
    case 'toggle-sec': {
      const id = btn.dataset.section as SectionId;
      openSections.has(id) ? openSections.delete(id) : openSections.add(id);
      renderPanel();
      break;
    }
    case 'add': {
      const id = btn.dataset.section as SectionId;
      config.sections[id].items.push({ ...(EMPTY_ITEM[id] || {}) });
      changed(true);
      const list = panel.querySelector(`[data-action="add"][data-section="${id}"]`)?.previousElementSibling;
      const last = list?.lastElementChild as HTMLDetailsElement | null;
      if (last) last.open = true;
      break;
    }
    case 'remove': {
      if (!(await ask('Remover este item?'))) break;
      (getPath(path) as unknown[]).splice(idx, 1);
      changed(true);
      break;
    }
    case 'move-up':
    case 'move-down': {
      e.preventDefault();
      const arr = getPath(path) as unknown[];
      const to = a === 'move-up' ? idx - 1 : idx + 1;
      if (to < 0 || to >= arr.length) break;
      [arr[idx], arr[to]] = [arr[to], arr[idx]];
      changed(true);
      break;
    }
    case 'clear':
      setPath(path, '');
      changed(true);
      break;
    case 'palette': {
      const [p, s, bg] = btn.dataset.value!.split(',');
      Object.assign(config.theme, { primary: p, secondary: s, background: bg });
      changed(true);
      break;
    }
    case 'pick-icon': {
      const r = btn.getBoundingClientRect();
      pop.innerHTML = ICON_NAMES.map((n) => `<button type="button" data-action="set-icon" data-path="${path}" data-value="${n}" title="${n}">${icon(n, 20)}</button>`).join('');
      pop.style.top = `${Math.min(r.bottom + 6, window.innerHeight - 300)}px`;
      pop.style.left = `${r.left}px`;
      pop.hidden = false;
      break;
    }
    case 'set-icon':
      setPath(path, btn.dataset.value);
      pop.hidden = true;
      changed(true);
      break;
    case 'project-menu': {
      const m = document.getElementById('project-menu')!;
      m.hidden = !m.hidden;
      break;
    }
    case 'save-json':
      if (await downloadBlob(new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' }), `${slugify(config.brand.name)}-projeto.json`))
        toast('Projeto salvo. Use “Abrir projeto” para continuar editando depois.');
      break;
    case 'reset':
      if (!(await ask('Recomeçar com o modelo do nicho? Tudo que você editou será perdido (salve o projeto antes, se quiser).'))) break;
      config = preset(config.niche);
      changed(true);
      break;
    case 'open-tab': {
      if (!lastPreview) break;
      const url = URL.createObjectURL(new Blob([lastPreview.replace(' class="preview"', '')], { type: 'text/html' }));
      window.open(url, '_blank');
      break;
    }
    case 'download': {
      if (!(await checkNoSampleContent())) break;
      btn.setAttribute('disabled', '');
      try {
        const res = await fetch('/api/download', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' });
        if (res.status === 401 || res.status === 402) {
          openPlans((await res.json().catch(() => ({}))).error);
        } else if (res.ok) {
          const name = /filename="([^"]+)"/.exec(res.headers.get('content-disposition') || '')?.[1] || `${slugify(config.brand.name)}-site.zip`;
          if (await downloadBlob(await res.blob(), name)) openTutorial(slugify(config.brand.name), true);
        } else {
          toast((await res.json().catch(() => ({}))).message || 'Não foi possível gerar o .zip.', 'warn');
        }
      } catch {
        toast('Sem conexão com o servidor. Tente de novo.', 'warn');
      } finally {
        btn.removeAttribute('disabled');
      }
      break;
    }
    case 'tutorial':
      openTutorial(slugify(config.brand.name), false);
      break;
    case 'sign-in':
      btn.setAttribute('disabled', '');
      try {
        sessionStorage.setItem('gerador-sites:voltar', btn.dataset.then || '');
        await signInWithGoogle();
      } catch (err) {
        btn.removeAttribute('disabled');
        toast((err as Error).message, 'warn');
      }
      break;
    case 'account-menu': {
      const m = document.getElementById('account-menu');
      if (m) m.hidden = !m.hidden;
      break;
    }
    case 'sign-out':
      await signOut();
      user = null;
      renderAccount();
      toast('Você saiu da conta.');
      break;
    case 'pick-plan':
      document.querySelectorAll('.plan-card').forEach((c) => c.classList.toggle('on', c === btn));
      selectedPlan = btn.dataset.plan as keyof typeof PLANS;
      break;
    case 'close-dlg':
      (document.getElementById('tutorial-dlg') as HTMLDialogElement).close();
      break;
  }
});

document.getElementById('open-json')!.addEventListener('change', async (e) => {
  const input = e.target as HTMLInputElement;
  const file = input.files?.[0];
  input.value = '';
  if (!file) return;
  try {
    config = migrate(JSON.parse(await file.text()));
    document.getElementById('project-menu')!.hidden = true;
    changed(true);
    toast('Projeto aberto!');
  } catch {
    toast('Arquivo de projeto inválido.', 'warn');
  }
});

// ---------- Passes ----------
function openPlans(_reason?: string) {
  const dlg = document.getElementById('tutorial-dlg') as HTMLDialogElement;
  const plans = Object.values(PLANS);
  dlg.innerHTML = `
    <div class="dlg-head">
      <div><h2>Escolha seu passe para baixar</h2>
      <p class="muted">A prévia é grátis. Para baixar o site sem marca d'água, entre com sua conta Google e escolha um passe. Pagamento único, sem renovação automática.</p></div>
      <button class="x" data-action="close-dlg" aria-label="Fechar">${icon('close', 20)}</button>
    </div>
    <div class="plans-dlg">${plans
      .map(
        (p) => `<button type="button" class="plan-card${p.id === selectedPlan ? ' on' : ''}" data-action="pick-plan" data-plan="${p.id}" aria-pressed="${p.id === selectedPlan}"><h3>${p.label}</h3><p class="price">${formatPrice(p.priceCents)}</p><ul>
          <li>${p.days} dias para editar à vontade</li>
          <li>${p.maxProjects === 1 ? '1 site (1 negócio)' : `Até ${p.maxProjects} sites (negócios diferentes)`}</li>
          <li>Downloads ilimitados</li>
          <li>Depois do prazo, continua baixando a última versão</li></ul></button>`,
      )
      .join('')}</div>
    <p class="muted small fine">Cada site fica no nicho escolhido; outro nicho conta como outro site. Reembolso integral em até ${REFUND_DAYS} dias se nenhum site tiver sido baixado. Ao continuar você aceita os <a href="/termos.html" target="_blank" rel="noopener">Termos de uso</a> e a <a href="/privacidade.html" target="_blank" rel="noopener">Política de privacidade</a>.</p>
    <div class="dlg-foot">${
      user
        ? `<span class="muted small">Conectado como ${esc(user.email)}. O pagamento chega na próxima atualização.</span><button class="btn primary" disabled>Pagar com Pix ou cartão</button>`
        : user === undefined
          ? `<span class="muted small">O login com Google ainda não está ativo neste ambiente.</span><button class="btn primary" disabled>Entrar com Google</button>`
          : `<span class="muted small">Primeiro entre com sua conta Google. O projeto que você está editando continua aqui.</span><button class="btn primary" data-action="sign-in" data-then="plans">Entrar com Google</button>`
    }</div>`;
  dlg.showModal();
}

// ---------- Tutorial ----------
function openTutorial(slug: string, afterDownload: boolean) {
  const dlg = document.getElementById('tutorial-dlg') as HTMLDialogElement;
  dlg.innerHTML = `
    <div class="dlg-head">
      <div>${afterDownload ? '<span class="ok">✓ Download concluído</span>' : ''}<h2>Publique grátis na Cloudflare</h2>
      <p class="muted">O .zip tem a pasta <code>site</code> (o site pronto) e o arquivo <code>COMO-PUBLICAR.html</code> com este mesmo passo a passo.</p></div>
      <button class="x" data-action="close-dlg" aria-label="Fechar">${icon('close', 20)}</button>
    </div>
    <ol class="steps-dlg">${tutorialSteps(slug)
      .map((s) => `<li><h3>${s.title}</h3><p>${s.body}</p></li>`)
      .join('')}</ol>
    <div class="tips"><b>💡 Dicas</b><ul>${TUTORIAL_TIPS.map((t) => `<li>${t}</li>`).join('')}</ul></div>
    <div class="dlg-foot"><a class="btn ghost" href="https://dash.cloudflare.com/sign-up" target="_blank" rel="noopener">Abrir Cloudflare ↗</a><button class="btn primary" data-action="close-dlg">Entendi</button></div>`;
  dlg.showModal();
}

// ---------- Helpers ----------
/** Dentro do Claude (artifact) usa a capacidade de downloads; fora dele, um link normal. */
async function downloadBlob(blob: Blob, name: string): Promise<boolean> {
  const cl = (window as any).claude;
  if (cl?.use) {
    const dl = await cl.use('downloads').catch(() => null);
    if (dl) {
      try {
        await dl.save({ filename: name, data: blob });
        return true;
      } catch (err: any) {
        if (err?.code !== 'declined') toast('Não foi possível baixar aqui. Rode o gerador no seu computador (npm run dev).', 'warn');
        return false;
      }
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  return true;
}

// Nomes dos depoimentos de exemplo das primeiras versões (podem estar em projetos salvos)
const OLD_SAMPLE_NAMES = ['Rafael M.', 'Lucas A.', 'Diego S.', 'Mariana e Paulo', 'Ana C.', 'Thiago R.', 'Arq. Juliana P.', 'Roberto L.', 'Construtora Alfa', 'Fernanda L.', 'Marcos T.', 'Patrícia G.', 'Carla F.', 'Bruno H.', 'Juliana R.'];

/** Impede que depoimentos ou números de exemplo saiam no site publicado. */
async function checkNoSampleContent(): Promise<boolean> {
  const t = config.sections.testimonials;
  const fakeReviews = t.enabled && t.items.some((i) => i.text === REVIEW_PLACEHOLDER || i.name === 'Nome do cliente' || OLD_SAMPLE_NAMES.includes(i.name || ''));
  const st = config.sections.stats;
  const fakeStats = st.enabled && st.items.some((i) => /^0+\+?$/.test((i.value || '').trim()));
  if (!fakeReviews && !fakeStats) return true;
  const what = [fakeReviews && 'depoimentos de exemplo', fakeStats && 'números de exemplo (00)'].filter(Boolean).join(' e ');
  if (!(await ask(`O site ainda tem ${what}. Avaliações e números precisam ser reais.\n\nDesligar essas seções e baixar assim mesmo?`))) {
    tab = 'secoes';
    if (fakeReviews) openSections.add('testimonials');
    if (fakeStats) openSections.add('stats');
    renderTop();
    renderPanel();
    return false;
  }
  if (fakeReviews) t.enabled = false;
  if (fakeStats) st.enabled = false;
  changed(true);
  return true;
}

/** Confirmação própria (confirm() nativo é bloqueado em alguns ambientes). */
function ask(msg: string): Promise<boolean> {
  const dlg = document.getElementById('ask-dlg') as HTMLDialogElement;
  document.getElementById('ask-msg')!.textContent = msg;
  return new Promise((resolve) => {
    const done = (v: boolean) => {
      dlg.close();
      resolve(v);
    };
    dlg.querySelectorAll('button').forEach((b) => (b.onclick = () => done(b.value === 'yes')));
    dlg.oncancel = () => resolve(false);
    dlg.showModal();
  });
}

function readImage(file: File, max: number, keepAlpha: boolean): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const data = String(reader.result);
      if (file.type === 'image/svg+xml' || file.type === 'image/gif') return resolve(data);
      const im = new Image();
      im.onerror = reject;
      im.onload = () => {
        const scale = Math.min(1, max / Math.max(im.width, im.height));
        const w = Math.round(im.width * scale);
        const h = Math.round(im.height * scale);
        const cv = document.createElement('canvas');
        cv.width = w;
        cv.height = h;
        cv.getContext('2d')!.drawImage(im, 0, 0, w, h);
        resolve(keepAlpha ? cv.toDataURL('image/png') : cv.toDataURL('image/jpeg', 0.84));
      };
      im.src = data;
    };
    reader.readAsDataURL(file);
  });
}

function toast(msg: string, kind: 'ok' | 'warn' = 'ok') {
  const t = document.createElement('div');
  t.className = `toast ${kind}`;
  t.textContent = msg;
  document.getElementById('toasts')!.appendChild(t);
  setTimeout(() => t.remove(), 5000);
}

// ---------- Início ----------
renderTop();
// ---------- Conta ----------
let user: User | null | undefined;
let selectedPlan: keyof typeof PLANS = 'semanal';

function renderAccount() {
  const box = document.getElementById('account')!;
  if (user === undefined) {
    box.innerHTML = '';
    return;
  }
  if (!user) {
    box.innerHTML = `<button class="btn ghost" data-action="sign-in">Entrar</button>`;
    return;
  }
  const first = esc(user.name.split(' ')[0] || user.email);
  const avatar = user.image ? `<img src="${esc(user.image)}" alt="" referrerpolicy="no-referrer">` : `<span>${esc((user.name || user.email).charAt(0).toUpperCase())}</span>`;
  box.innerHTML = `<button class="btn ghost acct" data-action="account-menu" aria-haspopup="true"><span class="avatar">${avatar}</span>${first}</button>
    <div class="menu" id="account-menu" hidden><p class="menu-note">${esc(user.email)}</p><button data-action="sign-out">Sair da conta</button></div>`;
}

async function bootAccount() {
  user = await currentUser();
  renderAccount();
  const q = new URLSearchParams(location.search);
  const came = q.get('entrou');
  if (came) {
    history.replaceState(null, '', location.pathname);
    const then = sessionStorage.getItem('gerador-sites:voltar');
    sessionStorage.removeItem('gerador-sites:voltar');
    if (came === 'erro' || !user) toast('Não deu para entrar com o Google. Tente de novo.', 'warn');
    else {
      toast(`Você entrou como ${user.email}.`);
      if (then === 'plans') openPlans();
    }
  }
}

renderPanel();
updatePreview(true);
void bootAccount();
