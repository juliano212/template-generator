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

O projeto fica salvo automaticamente no navegador. Para guardar ou mandar pra outra pessoa, use **Projeto → Salvar projeto (.json)** e depois **Abrir projeto**.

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

## Publicar o próprio gerador

O gerador também é um site estático:

```bash
npm run build
```

Depois publique a pasta `dist/` na Cloudflare Pages, seguindo o mesmo tutorial.

## Estrutura do código

- `src/presets.ts`: conteúdo padrão de cada nicho (para adicionar um nicho novo, crie um builder aqui)
- `src/render.ts`: monta o HTML do site a partir da configuração
- `src/siteStyles.ts` / `src/siteScript.ts`: CSS e JS do site gerado
- `src/exportZip.ts`: gera o `.zip`
- `src/tutorial.ts`: tutorial da Cloudflare (no app e no `.zip`)
- `src/main.ts` / `src/app.css`: interface do gerador
