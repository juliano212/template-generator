// Conexão com o Postgres (Neon, instalado pelo Marketplace da Vercel, que cria DATABASE_URL).
import { attachDatabasePool } from '@vercel/functions';
import { Pool } from 'pg';

let pool: Pool | null = null;

export function hasDatabase(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

export function db(): Pool {
  if (!pool) {
    if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL não configurada');
    pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 5, idleTimeoutMillis: 5_000 });
    // Na Vercel, fecha conexões paradas antes da função ser suspensa.
    attachDatabasePool(pool);
  }
  return pool;
}
