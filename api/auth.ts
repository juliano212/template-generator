// Todas as rotas do login: /api/auth/* (o vercel.json manda todas para cá).
import { auth, authReady } from '../server/authConfig.js';
import { json } from '../server/http.js';

async function handle(request: Request): Promise<Response> {
  if (!authReady()) return json({ error: 'auth_not_configured' }, 503);
  // Na Vercel o pedido chega reescrito como /api/auth?__p=<resto>; refaz o caminho original.
  const url = new URL(request.url);
  const rest = url.searchParams.get('__p');
  if (rest !== null && url.pathname === '/api/auth') {
    url.searchParams.delete('__p');
    url.pathname = `/api/auth/${rest}`;
    request = new Request(url, request);
  }
  return auth().handler(request);
}

export const GET = handle;
export const POST = handle;
