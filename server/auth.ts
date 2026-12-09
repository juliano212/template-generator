// Sessão do usuário (login com Google).
// O provedor de login ainda não foi conectado ao projeto, então nenhuma requisição tem sessão:
// o resultado é que ninguém consegue baixar. Ao conectar o login, esta função passa a
// validar o cookie/token no servidor e devolver o usuário.

export interface Session {
  userId: string;
  email: string;
}

export async function getSession(_request: Request): Promise<Session | null> {
  return null;
}
