# Gerador de Sites por Nicho

Preencha as informações do negócio, veja o site ao vivo e baixe um `.zip` pronto para publicar de graça na Cloudflare Pages.

Visual de produto moderno: fundo escuro, gradientes, brilhos animados, vitrine de imagens rolando, grade "bento", efeito de luz nos cards e animações ao rolar a página. Tudo é original: nenhum texto, logo ou imagem de terceiros.

## Nichos incluídos

| Nicho | Modelo de exemplo |
|---|---|
| 💈 Barbearia | serviços com preço, clube de assinatura |
| 🏡 Hospedagem / Airbnb | acomodações por noite, comodidades, como reservar |
| 🪨 Marmoraria | produtos, processo (orçamento → instalação), projetos |
| 🍽️ Restaurante | destaques do cardápio, experiência, reservas |
| 🏋️ Academia | modalidades, planos, aula experimental |

Cada nicho já vem com textos, ícones, cores e fontes próprios. Você pode editar tudo.

## Como usar

```bash
npm install
```

```bash
npm run dev
```

Abra o endereço que aparecer (normalmente http://localhost:5173).

1. Escolha o **nicho** no topo.
2. Edite nas abas **Marca**, **Visual**, **Seções** e **Contato**. O preview atualiza sozinho e dá pra ver como fica no computador, tablet e celular.
3. Clique em **Baixar site (.zip)**. Logo depois aparece o tutorial de publicação na Cloudflare.

Por enquanto o projeto fica salvo no navegador. Para guardar ou mandar pra outra pessoa, use **Projeto → Salvar projeto (.json)** e depois **Abrir projeto**.

## O que vem no .zip

```
seu-negocio-site.zip
├── COMO-PUBLICAR.html     ← passo a passo para publicar na Cloudflare
├── projeto-gerador.json   ← reabra no gerador para editar depois
└── site/                  ← esta é a pasta que vai para a Cloudflare
    ├── index.html
    ├── 404.html
    ├── style.css
    ├── script.js
    ├── favicon.svg
    └── assets/            ← imagens enviadas
```

O site gerado é HTML, CSS e JS puros, sem dependências. Ele já vem com SEO básico (title, description, Open Graph, dados estruturados do negócio), botão flutuante de WhatsApp, mapa do Google e layout responsivo.

## Modelo de venda

- A prévia é grátis e sai **com marca d'água**, montada no servidor.
- Para baixar o `.zip` é preciso entrar com Google e ter um passe (regras em `src/shared/plans.ts`):

| Passe | Preço | Validade | Sites |
|---|---|---|---|
| Semanal | R$ 50 | 7 dias | 1 |
| Mensal | R$ 120 | 30 dias | até 5 |

  Pagamento único, sem renovação. Durante o passe: edição e downloads ilimitados. Depois: só download da última versão. Nicho travado por site. Reembolso integral em até 7 dias se nada foi baixado.
- Termos e privacidade: `public/termos.html` e `public/privacidade.html` (rascunhos: preencher os campos entre colchetes e revisar com advogado).

## Arquitetura

```
src/            interface do gerador (navegador)
src/shared/     tipos, modelos por nicho, ícones, regras dos passes, tutorial
server/site/    monta o site e o .zip  ← nunca vai para o navegador
server/         validação, sessão, utilitários HTTP
api/preview.ts  POST: prévia com marca d'água
api/download.ts POST: .zip final (exige login + passe)
public/         termos, privacidade
tests/          regras dos passes e segurança da API
```

A pasta `api/` segue o formato de funções da Vercel. Em desenvolvimento, `npm run dev` roda o gerador e a API juntos.

```bash
npm test
```

### Ainda falta conectar
1. **Login com Google**: `server/auth.ts` hoje não reconhece ninguém, então o download fica fechado para todos.
2. **Banco de dados**: usuários, projetos salvos e passes.
3. **Pagamento**: checkout e confirmação automática que libera o passe.
4. **Armazenamento de imagens**: fotos dos projetos salvos.

## Estrutura do código

- `src/shared/presets.ts`: conteúdo padrão de cada nicho
- `server/site/render.ts`: monta o HTML do site
- `server/site/siteStyles.ts` / `server/site/siteScript.ts`: CSS e JS do site gerado
- `server/site/exportZip.ts`: gera o `.zip`
- `server/validate.ts`: limpa e valida tudo que chega do navegador
- `src/main.ts` / `src/app.css`: interface do gerador
