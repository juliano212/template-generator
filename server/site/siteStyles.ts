// CSS do site gerado. As variáveis (--p, --s, --bg, fontes, raio) são injetadas antes.
// Direção: vitrine cinematográfica. Fundo preto, foto em primeiro plano, título largo e
// branco, a cor do negócio só em detalhes (botão, ícones, preço). Um movimento só: o zoom lento do topo.
export const SITE_CSS = /* css */ `
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--ink:#f3f2ef;--mute:rgba(243,242,239,.62);--line:rgba(243,242,239,.14);--surf:color-mix(in srgb,#fff 5%,var(--bg));--pad:max(20px,calc((100vw - 1240px)/2))}
html{scroll-behavior:smooth;scroll-padding-top:84px;-webkit-text-size-adjust:100%}
body{background:var(--bg);color:var(--ink);font-family:var(--fb);font-size:17px;line-height:1.55;-webkit-font-smoothing:antialiased;overflow-x:clip}
img{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
:focus-visible{outline:2px solid var(--p);outline-offset:3px;border-radius:6px}
::selection{background:var(--p);color:var(--on-p)}
.wrap{width:min(1240px,100% - 40px);margin-inline:auto}
.skip{position:absolute;left:12px;top:-60px;z-index:200;background:var(--ink);color:#000;padding:10px 16px;border-radius:999px}
.skip:focus{top:12px}

/* Tipografia */
h1,h2,.wordmark,.stat strong,.plan-price strong,.s-num{font-family:var(--fd);font-weight:var(--fw);font-stretch:var(--fs);text-transform:var(--tt);letter-spacing:var(--ls)}
h1{font-size:clamp(2.6rem,6.6vw,6.2rem);line-height:.95;text-wrap:balance}
h2{font-size:clamp(2rem,4.2vw,3.7rem);line-height:1;text-wrap:balance}
h3{font-size:1.12rem;font-weight:600;line-height:1.3}

/* Botões */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:12px 22px;border-radius:999px;font-weight:600;font-size:.95rem;border:1px solid transparent;white-space:nowrap;transition:background .2s,color .2s,border-color .2s}
.btn-solid{background:var(--p);color:var(--on-p)}
.btn-solid:hover{background:var(--ink);color:#000}
.btn-line{border-color:rgba(243,242,239,.35);color:var(--ink)}
.btn-line:hover{border-color:var(--ink);background:rgba(243,242,239,.08)}
.btn-sm{min-height:40px;padding:8px 18px;font-size:.9rem}
.btn-lg{min-height:52px;padding:15px 30px;font-size:1rem}
.btns{display:flex;flex-wrap:wrap;gap:12px}

/* Navegação: marca, links ao centro, ações à direita */
.nav{position:fixed;inset:0 0 auto;z-index:50;transition:background .3s,border-color .3s;border-bottom:1px solid transparent}
.nav.scrolled{background:color-mix(in srgb,var(--bg) 82%,transparent);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-color:var(--line)}
.nav-in{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:24px;padding:14px var(--pad)}
.brand{display:flex;align-items:center;gap:12px;font-weight:700;font-size:1.05rem;white-space:nowrap}
.mono{display:grid;place-items:center;width:38px;height:38px;border-radius:10px;background:var(--p);color:var(--on-p);font-weight:800;font-size:.9rem}
.logo-img{height:38px;width:auto;max-width:150px;object-fit:contain}
.links{display:flex;gap:28px;font-size:.92rem}
.links a{color:var(--mute);transition:color .2s;white-space:nowrap}
.links a:hover{color:var(--ink)}
.nav-cta{display:flex;justify-content:flex-end;align-items:center;gap:8px}
.burger{display:none;width:44px;height:44px;place-items:center}

/* Topo em tela cheia */
.hero{position:relative;min-height:max(640px,100svh);display:flex;flex-direction:column;justify-content:flex-end;padding:120px var(--pad) 40px;isolation:isolate;overflow:hidden}
.hero-bg{position:absolute;inset:0;z-index:-1}
.hero-bg img,.hero-bg .ph{width:100%;height:100%;object-fit:cover;animation:drift 32s ease-in-out infinite alternate}
.hero-bg .ph svg{display:none}
.hero-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,0,0,.55),transparent 30%,transparent 45%,var(--bg) 96%),radial-gradient(ellipse at 50% 70%,transparent 30%,rgba(0,0,0,.45))}
@keyframes drift{from{transform:scale(1)}to{transform:scale(1.12) translate(-1.5%,-1%)}}
.hero-in{display:flex;flex-direction:column;align-items:center;text-align:center;max-width:1000px;margin:0 auto}
.kicker{font-size:.95rem;color:var(--mute);margin-bottom:20px}
.hero h1{max-width:16ch}
.lead{max-width:56ch;color:rgba(243,242,239,.8);font-size:clamp(1.02rem,1.4vw,1.18rem);margin:24px 0 34px}
.hero .btns{justify-content:center}
.hero-in>*{animation:rise .9s cubic-bezier(.2,.7,.2,1) both}
.hero-in>:nth-child(2){animation-delay:.08s}.hero-in>:nth-child(3){animation-delay:.16s}.hero-in>:nth-child(4){animation-delay:.24s}
@keyframes rise{from{opacity:0;transform:translateY(24px)}}
.tags{list-style:none;display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:64px auto 0;max-width:1000px}
.tags li{padding:7px 14px;border:1px solid var(--line);border-radius:999px;font-size:.85rem;color:var(--mute);background:rgba(0,0,0,.25);backdrop-filter:blur(8px)}

/* Imagem reserva quando não há foto: luz das cores da marca + granulado */
.ph{position:relative;display:grid;place-items:center;width:100%;height:100%;min-height:200px;color:var(--ink);background:radial-gradient(60% 70% at var(--x) var(--y),color-mix(in srgb,var(--p) 42%,transparent),transparent 70%),radial-gradient(50% 60% at calc(100% - var(--x)) calc(100% - var(--y)),color-mix(in srgb,var(--s) 34%,transparent),transparent 70%),color-mix(in srgb,#fff 4%,var(--bg));overflow:hidden}
.ph::after{content:"";position:absolute;inset:0;opacity:.35;mix-blend-mode:overlay;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.ph svg{opacity:.28;width:18%;height:auto;max-width:96px;min-width:36px}

/* Seções */
.sec{padding:clamp(80px,10vw,140px) 0 0}
.head{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:8px 24px;margin-bottom:44px}
.head h2,.head p{grid-column:1}
.head p{color:var(--mute);font-size:1.08rem;max-width:56ch;margin-top:10px}
.head .arrows{grid-column:2;grid-row:1/span 2}
.arrows{display:flex;gap:8px}
.arrow{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;border:1px solid var(--line);transition:background .2s,border-color .2s}
.arrow:hover{background:var(--ink);color:#000;border-color:var(--ink)}

/* Carrossel grande */
.slides{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding-inline:var(--pad);scroll-padding-inline:var(--pad);scrollbar-width:none;outline-offset:-2px}
.slides::-webkit-scrollbar,.quotes::-webkit-scrollbar{display:none}
.slide{position:relative;flex:0 0 min(1240px,100vw - 40px);aspect-ratio:16/9;border-radius:calc(var(--r) + 6px);overflow:hidden;scroll-snap-align:start;cursor:zoom-in;background:var(--surf)}
.slide img,.slide .ph{width:100%;height:100%;object-fit:cover}
.slide figcaption{position:absolute;right:16px;bottom:16px;padding:8px 16px;border-radius:999px;background:var(--ink);color:#000;font-size:.88rem;font-weight:600}

/* Números */
.stats{padding-top:clamp(64px,8vw,110px)}
.stats-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr))}
.stat{padding:6px 24px;border-left:1px solid var(--line)}
.stat strong{display:block;font-size:clamp(2.2rem,4.4vw,3.6rem);line-height:1}
.stat span{display:block;color:var(--mute);margin-top:10px;font-size:.95rem}

/* Sobre */
.about-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:clamp(36px,6vw,96px);align-items:center}
.about-media{border-radius:calc(var(--r) + 6px);overflow:hidden;aspect-ratio:4/5}
.about-media img,.about-media .ph{width:100%;height:100%;object-fit:cover}
.about-text p{color:var(--mute);font-size:1.1rem;margin:22px 0 26px;max-width:52ch}
.checks{list-style:none;display:grid;gap:12px;margin-bottom:34px}
.checks li{display:flex;gap:12px;align-items:center}
.checks svg{color:var(--p);flex-shrink:0}

/* Serviços como tabela de preços */
.menu{list-style:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:clamp(32px,5vw,72px)}
.m-item{display:flex;gap:18px;align-items:flex-start;padding:24px 0;border-top:1px solid var(--line)}
.m-ico{display:grid;place-items:center;width:46px;height:46px;flex-shrink:0;border-radius:50%;border:1px solid var(--line);color:var(--p)}
.m-thumb{width:76px;height:76px;flex-shrink:0;border-radius:calc(var(--r) / 1.5 + 4px);overflow:hidden}
.m-thumb img,.m-thumb .ph{width:100%;height:100%;object-fit:cover;min-height:0}
.m-thumb .ph svg{display:none}
.m-body{flex:1;min-width:0}
.m-line{display:flex;align-items:baseline;gap:12px}
.m-line i{flex:1;border-bottom:1px dotted rgba(243,242,239,.3);transform:translateY(-5px);min-width:16px}
.m-price{font-weight:700;font-size:1.12rem;color:var(--p);white-space:nowrap}
.m-body p{color:var(--mute);margin-top:6px;font-size:.98rem}
.menu-cta{margin-top:36px}

/* Diferenciais em abas */
.tabs{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(28px,5vw,72px);align-items:start}
.tab-list{display:grid}
.tab{display:flex;gap:16px;text-align:left;padding:22px 0;border-top:1px solid var(--line);color:var(--mute);transition:color .2s}
.tab:last-child{border-bottom:1px solid var(--line)}
.tab:hover,.tab.on{color:var(--ink)}
.t-ico{display:grid;place-items:center;width:40px;height:40px;flex-shrink:0;border-radius:50%;border:1px solid var(--line);transition:background .25s,color .25s,border-color .25s}
.tab.on .t-ico{background:var(--p);color:var(--on-p);border-color:var(--p)}
.t-txt{display:grid;grid-template-rows:auto 0fr;transition:grid-template-rows .35s ease;padding-top:8px}
.t-txt strong{font-size:1.15rem;font-weight:600}
.t-txt>span{overflow:hidden;color:var(--mute)}
.tab.on .t-txt{grid-template-rows:auto 1fr}
.tab.on .t-txt>span{padding-top:8px}
.tab-media{position:sticky;top:96px;aspect-ratio:4/3;border-radius:calc(var(--r) + 6px);overflow:hidden;background:var(--surf)}
.pane{position:absolute;inset:0;opacity:0;transition:opacity .45s ease}
.pane.on{opacity:1}
.pane img,.pane .ph{width:100%;height:100%;object-fit:cover}

/* Passos: é uma sequência de verdade, então numera */
.steps{list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px 32px}
.steps li{padding-top:22px;border-top:1px solid var(--line)}
.s-num{display:block;font-size:3.2rem;line-height:1;color:var(--p);margin-bottom:18px}
.steps p{color:var(--mute);margin-top:8px}

/* Depoimentos em faixa rolável */
.quotes{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding-inline:var(--pad);scroll-padding-inline:var(--pad);scrollbar-width:none}
.quote{flex:0 0 min(440px,100vw - 60px);scroll-snap-align:start;display:flex;flex-direction:column;gap:22px;padding:30px;border-radius:calc(var(--r) + 6px);background:var(--surf);border:1px solid var(--line)}
.stars{display:flex;gap:3px;color:var(--p)}
.stars svg{fill:currentColor}
.quote blockquote{font-size:1.18rem;line-height:1.5;flex:1}
.quote figcaption{display:flex;gap:12px;align-items:center}
.quote small{display:block;color:var(--mute);font-size:.88rem}
.avatar{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--ink);color:#000;font-weight:700;font-size:.9rem;overflow:hidden;flex-shrink:0}
.avatar img{width:100%;height:100%;object-fit:cover}

/* Planos */
.plans{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;align-items:stretch}
.plan{display:flex;flex-direction:column;padding:32px;border-radius:calc(var(--r) + 6px);background:var(--surf);border:1px solid var(--line)}
.plan.hot{background:var(--ink);color:#000;border-color:var(--ink)}
.plan-top{display:flex;justify-content:space-between;align-items:center;gap:12px}
.badge{padding:5px 12px;border-radius:999px;background:var(--p);color:var(--on-p);font-size:.78rem;font-weight:700}
.plan-price{display:flex;align-items:baseline;gap:6px;margin:22px 0 26px}
.plan-price strong{font-size:2.8rem;line-height:1}
.plan-price span{opacity:.6}
.plan ul{list-style:none;display:grid;align-content:start;gap:12px;margin-bottom:30px;flex:1}
.plan li{display:flex;gap:10px;align-items:flex-start}
.plan li svg{color:var(--p);margin-top:4px;flex-shrink:0}
.plan.hot li svg{color:#000}
.plan.hot .btn-solid:hover{background:#000;color:#fff}

/* Dúvidas */
.faq-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:clamp(28px,5vw,80px);align-items:start}
.faq-grid .head{margin:0}
.faq-grid h2,.contact h2{font-size:clamp(1.9rem,3.2vw,3rem)}
.faq details{border-bottom:1px solid var(--line)}
.faq details:first-child{border-top:1px solid var(--line)}
.faq summary{list-style:none;cursor:pointer;padding:24px 0;font-weight:600;font-size:1.1rem;display:flex;justify-content:space-between;gap:24px;align-items:center}
.faq summary::-webkit-details-marker{display:none}
.faq summary i{position:relative;width:14px;height:14px;flex-shrink:0}
.faq summary i::before,.faq summary i::after{content:"";position:absolute;left:0;right:0;top:6px;height:2px;background:currentColor;transition:transform .25s}
.faq summary i::after{transform:rotate(90deg)}
.faq details[open] summary i::after{transform:rotate(0)}
.faq details p{padding:0 40px 24px 0;color:var(--mute)}

/* Chamada final sobre foto */
.cta{position:relative;margin-top:clamp(80px,10vw,140px);min-height:min(78vh,720px);display:grid;place-items:center;text-align:center;isolation:isolate;overflow:hidden}
.cta-bg{position:absolute;inset:0;z-index:-1}
.cta-bg img,.cta-bg .ph{width:100%;height:100%;object-fit:cover}
.cta-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(var(--bg),rgba(0,0,0,.45) 30%,rgba(0,0,0,.45) 70%,var(--bg))}
.cta-in{padding:100px 0;display:flex;flex-direction:column;align-items:center}
.cta h2{font-size:clamp(2.4rem,6vw,5.2rem);max-width:14ch}
.cta p{max-width:52ch;margin:20px 0 34px;color:rgba(243,242,239,.82);font-size:1.12rem}
.cta .btns{justify-content:center}

/* Contato */
.contact{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:clamp(28px,5vw,72px);align-items:start}
.contact.no-map{grid-template-columns:minmax(0,1fr)}
.c-list{display:grid}
.c-row{display:grid;grid-template-columns:7.5em minmax(0,1fr);gap:16px;padding:16px 0;border-top:1px solid var(--line)}
.c-row dt{color:var(--mute);font-size:.92rem;padding-top:2px}
.c-row dd{font-size:1.08rem;overflow-wrap:anywhere}
.c-row a{text-decoration:underline;text-decoration-color:var(--line);text-underline-offset:4px;transition:text-decoration-color .2s}
.c-row a:hover{text-decoration-color:var(--p)}
.map{border-radius:calc(var(--r) + 6px);overflow:hidden;aspect-ratio:4/3;background:var(--surf)}
.map iframe{width:100%;height:100%;border:0;filter:grayscale(1) invert(.9) contrast(.9)}

/* Rodapé com o nome gigante */
.footer{margin-top:clamp(80px,10vw,140px);border-top:1px solid var(--line);padding-top:56px;overflow:hidden}
.foot-top{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) auto;gap:40px;align-items:start}
.foot-brand p{color:var(--mute);margin-top:16px;max-width:42ch;font-size:.95rem}
.foot-links{display:grid;grid-template-columns:repeat(2,max-content);gap:10px 36px;font-size:.95rem;color:var(--mute)}
.foot-links a:hover{color:var(--ink)}
.socials{display:flex;gap:8px}
.socials a{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);transition:background .2s,color .2s}
.socials a:hover{background:var(--ink);color:#000}
.wordmark{margin-top:56px;text-align:center;white-space:nowrap;font-size:min(17rem,calc(118vw / var(--n)));line-height:.8;color:color-mix(in srgb,var(--ink) 10%,var(--bg));user-select:none}
.foot-bottom{display:flex;justify-content:space-between;gap:12px 24px;flex-wrap:wrap;padding:22px 0 28px;color:var(--mute);font-size:.86rem}

/* WhatsApp flutuante */
.wa-float{position:fixed;right:20px;bottom:20px;z-index:60;display:grid;place-items:center;width:58px;height:58px;border-radius:50%;background:#25d366;color:#fff;box-shadow:0 10px 30px -8px rgba(0,0,0,.6);transition:transform .2s}
.wa-float:hover{transform:scale(1.06)}

/* Lightbox */
.lightbox{position:fixed;inset:0;z-index:100;display:grid;place-items:center;background:rgba(0,0,0,.9);padding:24px}
.lightbox[hidden]{display:none}
.lightbox img{max-height:88vh;border-radius:var(--r)}
.lightbox button{position:absolute;top:16px;right:16px;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.12)}

.preview .hero-in>*{animation:none}
/* Movimento (a classe .fx só entra pelo script, com a opção ligada) */
html:not([data-motion]) .hero-bg img,html:not([data-motion]) .hero-bg .ph{animation:none}
.nav{transition:background .3s,border-color .3s,transform .45s cubic-bezier(.2,.7,.2,1)}
.fx .nav.away{transform:translateY(-105%)}
.fx .hero-bg,.fx .cta-bg,.fx [data-hero-out],.fx [data-rise]{will-change:transform}
.fx .cta-bg{inset:-32% 0}
.fx [data-reveal=text]>*{transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}
.fx [data-reveal=text]>:nth-child(2){transition-delay:.08s}.fx [data-reveal=text]>:nth-child(3){transition-delay:.16s}
.fx [data-reveal=text]:not(.in)>*{opacity:0;transform:translateY(.7em)}
.fx [data-reveal=media]{transition:clip-path 1.2s cubic-bezier(.65,0,.2,1)}
.fx [data-reveal=media]:not(.in){clip-path:inset(100% 0 0 0 round calc(var(--r) + 6px))}
.fx [data-reveal=media].in{clip-path:inset(0 0 0 0 round 0)}
.fx [data-reveal=media]:not([data-depth]) :is(img,.ph){transition:transform 1.8s cubic-bezier(.2,.7,.2,1)}
.fx [data-reveal=media]:not([data-depth]):not(.in) :is(img,.ph){transform:scale(1.18)}
.fx [data-depth]>*{transform:scale(1.16)}
.fx .slide{transition:opacity .35s}
.fx .stat strong{font-variant-numeric:tabular-nums}
.fx .steps li{position:relative}
.fx .steps li::before{content:"";position:absolute;left:0;right:0;top:-1px;height:2px;background:var(--p);transform:scaleX(var(--f,0));transform-origin:left}
.fx .steps .s-num{transition:color .4s}
.fx .steps li.done .s-num{color:var(--p)}
.fx [data-rise]{transform-origin:bottom}
.no-t,.no-t *{transition:none!important}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}html{scroll-behavior:auto}}

/* Responsivo */
@media (max-width:1020px){
  .nav-in{grid-template-columns:1fr auto}
  .links{position:fixed;inset:0 0 0 auto;width:min(340px,86vw);flex-direction:column;gap:4px;padding:96px 28px 28px;background:var(--bg);border-left:1px solid var(--line);transform:translateX(100%);transition:transform .3s ease;font-size:1.2rem;z-index:-1}
  .links a{padding:12px 0;color:var(--ink);border-bottom:1px solid var(--line)}
  .nav.open .links{transform:none}
  .nav.open{backdrop-filter:none;-webkit-backdrop-filter:none;background:var(--bg)}
  .burger{display:grid}
  .about-grid,.tabs,.faq-grid,.contact{grid-template-columns:minmax(0,1fr)}
  .tab-media{position:relative;top:0;order:-1}
  .foot-top{grid-template-columns:minmax(0,1fr)}
}
@media (max-width:700px){
  body{font-size:16px}
  .hide-sm{display:none}
  .nav-cta .btn{padding:8px 14px}
  .hero{padding-bottom:28px}
  .hero .btns .btn{flex:1 1 100%}
  .tags{margin-top:40px}
  .head{grid-template-columns:minmax(0,1fr)}
  .head .arrows{display:none}
  .slide{flex-basis:calc(100vw - 52px);aspect-ratio:4/5}
  .menu{grid-template-columns:minmax(0,1fr)}
  .stat{padding:6px 16px}
  .c-row{grid-template-columns:minmax(0,1fr);gap:2px}
}
`;
