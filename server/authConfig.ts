// Login com Google (Better Auth). Usuários e sessões ficam no nosso Postgres.
import { betterAuth, type BetterAuthOptions } from 'better-auth';
import { db } from './db.js';

export function authOptions(): BetterAuthOptions {
  return {
    appName: 'Gerador de Sites',
    database: db(),
    // Em produção vem de BETTER_AUTH_URL; em prévias e local, do próprio endereço do pedido.
    baseURL: process.env.BETTER_AUTH_URL || undefined,
    secret: process.env.BETTER_AUTH_SECRET,
    trustedOrigins: ['http://localhost:5173', 'https://*.vercel.app'],
    socialProviders: {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID || '',
        clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
        prompt: 'select_account',
      },
    },
    session: {
      expiresIn: 60 * 60 * 24 * 30,
      updateAge: 60 * 60 * 24,
      cookieCache: { enabled: true, maxAge: 5 * 60 },
    },
    rateLimit: { enabled: true, storage: 'database', window: 60, max: 60 },
    advanced: { useSecureCookies: process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL) },
  };
}

let instance: ReturnType<typeof betterAuth> | null = null;

export function auth() {
  if (!instance) instance = betterAuth(authOptions());
  return instance;
}

/** O login só funciona com o banco e as chaves do Google configurados. */
export function authReady(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.BETTER_AUTH_SECRET && process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
}
