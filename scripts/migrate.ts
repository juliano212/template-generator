// Roda no build da Vercel: cria/atualiza as tabelas do login. Sem banco configurado, só avisa.
import { getMigrations } from 'better-auth/db/migration';
import { authOptions } from '../server/authConfig.js';
import { db } from '../server/db.js';

if (!process.env.DATABASE_URL) {
  console.log('[migrate] DATABASE_URL ausente: tabelas não foram criadas (login fica desligado).');
  process.exit(0);
}
const { toBeCreated, toBeAdded, runMigrations } = await getMigrations(authOptions());
console.log(`[migrate] criar: ${toBeCreated.map((t) => t.table).join(', ') || 'nada'}; colunas novas em: ${toBeAdded.map((t) => t.table).join(', ') || 'nada'}`);
await runMigrations();
await db().end();
console.log('[migrate] ok');
