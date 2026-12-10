import { esc } from './util.js';

/** Passos do tutorial de publicação na Cloudflare Pages (upload direto, plano gratuito). */
export function tutorialSteps(projectSlug: string): { title: string; body: string }[] {
  const slug = esc(projectSlug);
  return [
    {
      title: 'Descompacte o arquivo .zip',
      body: `Clique com o botão direito no arquivo baixado e escolha <b>Extrair tudo</b> (Windows) ou dê dois cliques (Mac). Dentro dele há a pasta <code>site</code>: é ela que vai ser publicada.`,
    },
    {
      title: 'Crie uma conta grátis na Cloudflare',
      body: `Acesse <a href="https://dash.cloudflare.com/sign-up" target="_blank" rel="noopener">dash.cloudflare.com/sign-up</a>, cadastre e-mail e senha e confirme o e-mail. Não precisa de cartão de crédito.`,
    },
    {
      title: 'Abra “Workers & Pages”',
      body: `No menu lateral do painel, clique em <b>Workers &amp; Pages</b> (às vezes dentro de <b>Compute</b> ou <b>Build</b>). Depois clique em <b>Create application</b> (Criar aplicação).`,
    },
    {
      title: 'Escolha subir os arquivos',
      body: `Na aba <b>Pages</b>, clique em <b>Get started</b> na opção <b>Drag and drop your files</b> (Arrastar e soltar arquivos). Se aparecer “Upload assets”, é a mesma coisa.`,
    },
    {
      title: 'Dê um nome ao projeto',
      body: `Digite um nome, por exemplo <code>${slug}</code>. Ele vira o endereço do site: <b>${slug}.pages.dev</b>. Clique em <b>Create project</b>.`,
    },
    {
      title: 'Arraste a pasta “site”',
      body: `Arraste a pasta <code>site</code> (a que tem o <code>index.html</code> dentro) para a área de upload, ou clique em <b>select from computer</b>. Espere terminar e clique em <b>Deploy site</b>.`,
    },
    {
      title: 'Pronto, o site está no ar! 🎉',
      body: `Em poucos segundos o site estará disponível em <b>https://${slug}.pages.dev</b>, com HTTPS (cadeado) incluso. É só compartilhar o link.`,
    },
    {
      title: 'Usar um domínio próprio (opcional)',
      body: `No projeto, abra a aba <b>Custom domains</b> → <b>Set up a custom domain</b>, digite seu domínio (ex: <code>www.seunegocio.com.br</code>) e siga as instruções de DNS que a Cloudflare mostrar. Se o domínio foi comprado no Registro.br, você pode apontar o DNS para a Cloudflare ou criar o registro CNAME indicado.`,
    },
    {
      title: 'Como atualizar o site depois',
      body: `Gere o site de novo no gerador, baixe o novo .zip e descompacte. Na Cloudflare, abra o projeto → <b>Create deployment</b> (Criar implantação) → arraste a nova pasta <code>site</code>. O endereço continua o mesmo.`,
    },
  ];
}

export const TUTORIAL_TIPS = [
  'O plano gratuito da Cloudflare Pages é suficiente para sites como este: sem limite de visitas e com HTTPS grátis.',
  'O arquivo <code>index.html</code> precisa estar na raiz do que você enviar: por isso envie a pasta <code>site</code>, e não a pasta de fora.',
  'Os nomes dos menus da Cloudflare podem mudar um pouco com o tempo; procure sempre por “Pages” e “upload” ou “drag and drop”.',
];

export function tutorialHtml(projectSlug: string, siteName: string): string {
  const steps = tutorialSteps(projectSlug);
  return `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Como publicar ${esc(siteName)} na Cloudflare</title>
<style>
body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#0d0d10;color:#e9e9ee;margin:0;line-height:1.6}
.w{max-width:760px;margin:0 auto;padding:48px 22px}
h1{font-size:2rem;line-height:1.2;margin:0 0 8px}.sub{color:#a3a3ad;margin:0 0 36px}
ol{list-style:none;padding:0;margin:0;counter-reset:s}
li{counter-increment:s;position:relative;padding:20px 22px 20px 74px;margin-bottom:12px;background:#17171c;border:1px solid #26262e;border-radius:14px}
li::before{content:counter(s);position:absolute;left:22px;top:20px;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#f6821f,#fbad41);color:#111;font-weight:700}
h2{font-size:1.08rem;margin:4px 0 6px}p{margin:0;color:#c4c4cc}
code{background:#26262e;padding:2px 7px;border-radius:6px;font-size:.92em}a{color:#fbad41}
.tips{margin-top:30px;padding:20px 22px;border-radius:14px;background:#1b1710;border:1px solid #3b2f17}.tips h2{margin-top:0}.tips ul{margin:0;padding-left:20px;color:#c4c4cc}
</style></head><body><div class="w">
<h1>Como publicar seu site na Cloudflare</h1>
<p class="sub">Passo a passo para colocar <b>${esc(siteName)}</b> no ar de graça, em cerca de 5 minutos.</p>
<ol>${steps.map((s) => `<li><h2>${s.title}</h2><p>${s.body}</p></li>`).join('')}</ol>
<div class="tips"><h2>💡 Dicas</h2><ul>${TUTORIAL_TIPS.map((t) => `<li>${t}</li>`).join('')}</ul></div>
</div></body></html>`;
}
