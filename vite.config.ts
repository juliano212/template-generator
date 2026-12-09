import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin, type ViteDevServer } from 'vite';

/**
 * Em desenvolvimento, roda as funções de /api (as mesmas que a Vercel roda em produção)
 * dentro do servidor do Vite: `npm run dev` já sobe o gerador e a API juntos.
 */
function apiRoutes(): Plugin {
  const handle = async (server: ViteDevServer, req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const url = new URL(req.url || '/', 'http://localhost');
    const match = /^\/api\/([a-z-]+)$/.exec(url.pathname);
    if (!match) return next();
    try {
      const mod = await server.ssrLoadModule(`/api/${match[1]}.ts`);
      const handler = mod[req.method || 'GET'];
      if (typeof handler !== 'function') {
        res.statusCode = 405;
        return res.end();
      }
      const chunks: Buffer[] = [];
      for await (const c of req) chunks.push(c as Buffer);
      const body = chunks.length ? Buffer.concat(chunks) : undefined;
      const headers = new Headers();
      for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers.set(k, v);
      const response: Response = await handler(new Request(url, { method: req.method, headers, body }));
      res.statusCode = response.status;
      response.headers.forEach((v, k) => res.setHeader(k, v));
      res.end(Buffer.from(await response.arrayBuffer()));
    } catch (err) {
      server.ssrFixStacktrace(err as Error);
      console.error(err);
      res.statusCode = 500;
      res.end();
    }
  };
  return {
    name: 'api-routes',
    configureServer(server) {
      server.middlewares.use((req, res, next) => void handle(server, req, res, next));
    },
  };
}

export default defineConfig({ base: '/', plugins: [apiRoutes()] });
