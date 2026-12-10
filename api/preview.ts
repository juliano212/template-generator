import { renderSite } from '../server/site/render.js';
import { handleError, NO_STORE, readJson } from '../server/http.js';
import { normalizeConfig } from '../server/validate.js';

// Prévia montada no servidor, sempre com marca d'água.
// As imagens chegam como marcadores (__img_N__) e o navegador troca pelas fotos locais,
// assim o pedido fica leve e o código que monta o site nunca vai para o navegador.

export async function POST(request: Request): Promise<Response> {
  try {
    const config = normalizeConfig(await readJson(request, 512_000), { allowDataImages: false });
    const { html } = renderSite(config, { preview: true, asset: (s) => s, watermark: 'Prévia' });
    return new Response(html, {
      headers: { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noindex', ...NO_STORE },
    });
  } catch (err) {
    return handleError(err);
  }
}
