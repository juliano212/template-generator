import { BadRequest } from './validate.js';

export const NO_STORE = { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' };

export function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', ...NO_STORE } });
}

/** Lê o corpo JSON com limite de tamanho (o navegador não controla o servidor). */
export async function readJson(request: Request, maxBytes: number): Promise<unknown> {
  const declared = Number(request.headers.get('content-length') || 0);
  if (declared > maxBytes) throw new TooLarge();
  const text = await request.text();
  if (text.length > maxBytes) throw new TooLarge();
  try {
    return JSON.parse(text);
  } catch {
    throw new BadRequest('JSON inválido.');
  }
}

export class TooLarge extends Error {}

/** Converte erros conhecidos em respostas; o resto vira 500 sem detalhes internos. */
export function handleError(err: unknown): Response {
  if (err instanceof TooLarge) return json({ error: 'too_large', message: 'Projeto grande demais para a prévia.' }, 413);
  if (err instanceof BadRequest) return json({ error: 'bad_request', message: err.message }, 400);
  console.error(err);
  return json({ error: 'server_error', message: 'Erro inesperado. Tente de novo.' }, 500);
}
