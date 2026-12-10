import { getSession } from '../server/auth.js';
import { json } from '../server/http.js';

// Download do .zip final, sem marca d'água. A ordem das verificações importa:
// 1. sessão válida (login com Google)                    -> senão 401
// 2. projeto salvo no banco pertence a esse usuário      -> senão 404
// 3. passe pago e não reembolsado cobre o projeto        -> senão 402 (regras em src/shared/plans.ts)
// 4. gera o .zip a partir da versão SALVA no servidor (nunca do que o navegador mandar)
// 5. registra o download (conta para a regra de reembolso) e entrega por link temporário
//
// O banco e o pagamento ainda não foram conectados. Sem sessão, ninguém passa do passo 1,
// e mesmo com sessão ninguém tem passe: o download fica fechado para todos.

export async function POST(request: Request): Promise<Response> {
  const session = await getSession(request);
  if (!session) return json({ error: 'login_required', message: 'Entre com sua conta Google para baixar o site.' }, 401);
  return json({ error: 'payment_required', message: 'Escolha um passe para baixar o site.' }, 402);
}
