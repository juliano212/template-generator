// Conta do usuário no navegador: só conversa com /api/auth. Quem decide o que
// cada um pode fazer é sempre o servidor.

export interface User {
  id: string;
  name: string;
  email: string;
  image?: string | null;
}

/** null = ninguém logado; undefined = login indisponível neste ambiente. */
export async function currentUser(): Promise<User | null | undefined> {
  try {
    const res = await fetch('/api/auth/get-session', { credentials: 'same-origin' });
    if (res.status === 503 || res.status === 404) return undefined;
    if (!res.ok) return null;
    const data = await res.json();
    return data?.user ?? null;
  } catch {
    return undefined;
  }
}

export async function signInWithGoogle(): Promise<void> {
  const res = await fetch('/api/auth/sign-in/social', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ provider: 'google', callbackURL: '/?entrou=1', errorCallbackURL: '/?entrou=erro' }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.url) throw new Error('Não foi possível abrir o login do Google agora. Tente de novo em instantes.');
  window.location.href = data.url;
}

export async function signOut(): Promise<void> {
  await fetch('/api/auth/sign-out', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: '{}' });
}
