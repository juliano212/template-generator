import JSZip from 'jszip';
import { tutorialHtml } from '../../src/shared/tutorial.js';
import type { SiteConfig } from '../../src/shared/types.js';
import { slugify } from '../../src/shared/util.js';
import { renderSite } from './render.js';

const EXT: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/svg+xml': 'svg', 'image/avif': 'avif' };

/** Gera o .zip: COMO-PUBLICAR.html + pasta site/ com index.html, style.css, script.js e imagens. */
export async function buildZip(config: SiteConfig): Promise<{ data: Uint8Array; filename: string; slug: string }> {
  const zip = new JSZip();
  const site = zip.folder('site')!;
  const assets = new Map<string, string>();
  let n = 0;

  const asset = (src: string) => {
    if (!src.startsWith('data:')) return src; // URL externa: mantém
    const hit = assets.get(src);
    if (hit) return hit;
    const m = /^data:([^;,]+)(;base64)?,(.*)$/s.exec(src);
    if (!m) return src;
    const [, mime, b64, data] = m;
    const path = `assets/imagem-${++n}.${EXT[mime] || 'bin'}`;
    site.file(path, b64 ? data : decodeURIComponent(data), { base64: !!b64 });
    assets.set(src, path);
    return path;
  };

  const out = renderSite(config, { preview: false, asset });
  site.file('index.html', out.html);
  site.file('style.css', out.css);
  site.file('script.js', out.js);
  if (!config.brand.logo) site.file('favicon.svg', out.favicon);
  site.file('404.html', out.html); // Cloudflare usa como página de "não encontrado"

  const slug = slugify(config.brand.name);
  zip.file('COMO-PUBLICAR.html', tutorialHtml(slug, config.brand.name));
  zip.file('projeto-gerador.json', JSON.stringify(config));

  const data = await zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE', compressionOptions: { level: 6 } });
  return { data, filename: `${slug}-site.zip`, slug };
}
