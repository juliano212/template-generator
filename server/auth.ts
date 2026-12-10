// Sessão do usuário, sempre validada no servidor (cookie assinado + banco).
import { auth, authReady } from './authConfig.js';

export interface Session {
  userId: string;
  email: string;
  name: string;
}

export async function getSession(request: Request): Promise<Session | null> {
  if (!authReady()) return null;
  const s = await auth().api.getSession({ headers: request.headers });
  if (!s?.user) return null;
  return { userId: s.user.id, email: s.user.email, name: s.user.name };
}
