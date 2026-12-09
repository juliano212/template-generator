// CSS do site gerado. As variáveis (--p, --s, --bg, fontes, raio) são injetadas antes.
export const SITE_CSS = /* css */ `
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{background:var(--bg);color:#ecebf0;font-family:var(--fb);font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:hidden}
img{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
:root{--line:rgba(255,255,255,.09);--card:rgba(255,255,255,.035);--muted:rgba(236,235,240,.62);--grad:linear-gradient(110deg,var(--p),var(--s))}
::selection{background:var(--p);color:var(--on-p)}
.wrap{width:min(1200px,100% - 40px);margin-inline:auto}
h1,h2,h3{font-family:var(--fd);font-weight:600;line-height:1.05;letter-spacing:var(--ls);text-transform:var(--tt)}
h2{font-size:clamp(2rem,4.4vw,3.4rem)}
h3{font-size:1.25rem;line-height:1.25}
section{padding:clamp(72px,10vw,130px) 0;position:relative}
.grad{background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
.eyebrow{display:inline-block;font-size:.78rem;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--p);margin-bottom:14px}
.sec-head{max-width:720px;margin-bottom:56px}
.sec-head.center{text-align:center;margin-inline:auto}
.sec-head p{color:var(--muted);font-size:1.1rem;margin-top:16px}

/* Botões */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:14px 24px;border-radius:999px;font-weight:600;font-size:.98rem;border:1px solid transparent;transition:transform .25s,box-shadow .25s,background .25s;white-space:nowrap;cursor:pointer}
.btn svg{transition:transform .25s}
.btn:hover svg{transform:translateX(3px)}
.btn-primary{background:var(--grad);color:var(--on-p);box-shadow:0 10px 40px -10px color-mix(in srgb,var(--p) 70%,transparent),inset 0 1px 0 rgba(255,255,255,.25)}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 16px 50px -10px color-mix(in srgb,var(--p) 85%,transparent)}
.btn-ghost{background:rgba(255,255,255,.05);border-color:var(--line);backdrop-filter:blur(10px)}
.btn-ghost:hover{background:rgba(255,255,255,.1);transform:translateY(-2px)}
.btn-light{background:#fff;color:#0b0b0c}
.btn-light:hover{transform:translateY(-2px);box-shadow:0 16px 40px -12px rgba(255,255,255,.5)}
.btn-sm{padding:10px 18px;font-size:.9rem}
.btn-lg{padding:17px 30px;font-size:1.05rem}

/* Navegação */
.nav{position:fixed;inset:0 0 auto;z-index:50;padding:16px 0;transition:padding .3s,background .3s,border-color .3s;border-bottom:1px solid transparent}
.nav.scrolled{padding:10px 0;background:color-mix(in srgb,var(--bg) 72%,transparent);backdrop-filter:blur(18px) saturate(160%);border-color:var(--line)}
.nav-in{display:flex;align-items:center;gap:20px}
.brand{white-space:nowrap;display:flex;align-items:center;gap:12px;font-family:var(--fd);font-weight:600;font-size:1.2rem;letter-spacing:var(--ls);text-transform:var(--tt)}
.mono{display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:var(--grad);color:var(--on-p);font-family:var(--fb);font-weight:700;font-size:.95rem;letter-spacing:0}
.logo-img{height:40px;width:auto;max-width:140px;object-fit:contain}
.links{display:flex;gap:28px;margin-left:auto;font-size:.95rem;color:var(--muted)}
.links a{transition:color .2s;white-space:nowrap}
.links a:hover{color:#fff}
.burger{display:none;margin-left:auto;background:none;border:0;color:#fff;cursor:pointer;padding:6px}
.only-mobile{display:none}

/* Hero */
.hero{min-height:100svh;padding:150px 0 0;display:flex;flex-direction:column;justify-content:center;overflow:hidden;isolation:isolate}
.hero-img{position:absolute;inset:0;z-index:-2}
.hero-img img{width:100%;height:100%;object-fit:cover;opacity:.42}
.hero-img::after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 50% 30%,transparent 0,var(--bg) 75%),linear-gradient(to bottom,transparent 40%,var(--bg))}
.glow{position:absolute;z-index:-1;border-radius:50%;filter:blur(110px);opacity:.32;pointer-events:none}
.g1{width:520px;height:520px;background:var(--p);top:-220px;left:-180px;animation:float 14s ease-in-out infinite}
.g2{width:480px;height:480px;background:var(--s);top:80px;right:-220px;animation:float 18s ease-in-out infinite reverse}
@keyframes float{50%{transform:translate(60px,40px) scale(1.1)}}
.grid-bg{position:absolute;inset:0;z-index:-1;background-image:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);background-size:64px 64px;mask-image:radial-gradient(ellipse at 50% 30%,#000 10%,transparent 65%);-webkit-mask-image:radial-gradient(ellipse at 50% 30%,#000 10%,transparent 65%)}
.hero-in{text-align:center;display:flex;flex-direction:column;align-items:center}
.pill{display:inline-flex;align-items:center;gap:10px;padding:8px 16px;border-radius:999px;border:1px solid var(--line);background:rgba(255,255,255,.04);backdrop-filter:blur(10px);font-size:.88rem;color:var(--muted);margin-bottom:28px}
.pill i{width:8px;height:8px;border-radius:50%;background:var(--p);box-shadow:0 0 0 4px color-mix(in srgb,var(--p) 25%,transparent);animation:pulse 2s infinite}
@keyframes pulse{50%{box-shadow:0 0 0 8px color-mix(in srgb,var(--p) 0%,transparent)}}
.hero h1{font-size:clamp(2.7rem,7.6vw,6.4rem);max-width:15ch;font-weight:700}
.lead{max-width:620px;color:var(--muted);font-size:clamp(1.05rem,1.6vw,1.22rem);margin:26px auto 0}
.hero-cta{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;margin-top:38px}

/* Vitrine rolando (estilo galeria de produto) */
.showcase{margin-top:80px;padding-bottom:40px;mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);perspective:1200px}
.showcase-track{display:flex;gap:20px;width:max-content;animation:scroll 50s linear infinite;transform:rotateX(14deg)}
.show-card{width:clamp(200px,22vw,300px);aspect-ratio:3/4;border-radius:calc(var(--r) + 4px);overflow:hidden;border:1px solid var(--line);box-shadow:0 30px 60px -30px rgba(0,0,0,.8);flex-shrink:0}
.show-card:nth-child(even){transform:translateY(36px)}
.show-card img,.show-card .ph{width:100%;height:100%;object-fit:cover}
@keyframes scroll{to{transform:rotateX(14deg) translateX(-50%)}}

/* Placeholder de imagem */
.ph{position:relative;display:grid;place-items:center;align-content:center;gap:10px;width:100%;height:100%;min-height:160px;color:rgba(255,255,255,.75);background:radial-gradient(circle at var(--x) var(--y),color-mix(in srgb,var(--p) 55%,transparent),transparent 55%),radial-gradient(circle at calc(100% - var(--x)) calc(100% - var(--y)),color-mix(in srgb,var(--s) 50%,transparent),transparent 60%),linear-gradient(var(--r),#16151a,#0e0d11);overflow:hidden}
.ph::after{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.08) 1px,transparent 1px);background-size:14px 14px}
.ph span{font-size:.82rem;font-weight:500;letter-spacing:.04em;opacity:.8;z-index:1}
.ph svg{z-index:1;opacity:.9}

/* Faixa de tags */
.marquee{border-block:1px solid var(--line);background:rgba(255,255,255,.02);overflow:hidden;padding:20px 0}
.marquee-track{display:flex;gap:30px;width:max-content;animation:marq 40s linear infinite;align-items:center}
.marquee span{font-family:var(--fd);font-size:1.35rem;text-transform:var(--tt);letter-spacing:var(--ls);white-space:nowrap;color:rgba(255,255,255,.8)}
.marquee b{color:var(--p);font-size:.9rem}
@keyframes marq{to{transform:translateX(-50%)}}

/* Números */
.stats{padding:70px 0}
.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.stat{text-align:center;padding:10px}
.stat strong{display:block;font-family:var(--fd);font-size:clamp(2.2rem,4.5vw,3.6rem);line-height:1;letter-spacing:var(--ls)}
.stat span{display:block;color:var(--muted);margin-top:10px;font-size:.95rem}

/* Sobre */
.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:clamp(40px,6vw,90px);align-items:center}
.about-media{position:relative;border-radius:calc(var(--r) + 8px);overflow:hidden;aspect-ratio:4/5;border:1px solid var(--line)}
.about-media img,.about-media .ph{width:100%;height:100%;object-fit:cover}
.about-badge{position:absolute;left:20px;bottom:20px;right:20px;display:flex;gap:12px;align-items:center;padding:16px 18px;border-radius:var(--r);background:color-mix(in srgb,var(--bg) 60%,transparent);backdrop-filter:blur(16px);border:1px solid var(--line);font-weight:500}
.about-badge svg{color:var(--p);flex-shrink:0}
.about-text p{color:var(--muted);font-size:1.1rem;margin:22px 0 26px}
.checks{list-style:none;display:grid;gap:12px;margin-bottom:34px}
.checks li{display:flex;gap:12px;align-items:center;font-weight:500}
.checks svg{color:var(--on-p);background:var(--grad);border-radius:50%;padding:3px;width:22px;height:22px;flex-shrink:0}

/* Cards com spotlight */
.spot{position:relative;overflow:hidden}
.spot::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(420px circle at var(--mx,50%) var(--my,50%),color-mix(in srgb,var(--p) 16%,transparent),transparent 60%)}
.spot:hover::before{opacity:1}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.card{padding:30px;border-radius:calc(var(--r) + 4px);background:var(--card);border:1px solid var(--line);transition:transform .3s,border-color .3s;display:flex;flex-direction:column}
.card:hover{transform:translateY(-4px);border-color:color-mix(in srgb,var(--p) 40%,transparent)}
.card h3{margin:22px 0 10px}
.card p{color:var(--muted);flex:1}
.card-img{margin:-30px -30px 0;aspect-ratio:16/10;overflow:hidden}
.card-img img,.card-img .ph{width:100%;height:100%;object-fit:cover}
.ico{display:grid;place-items:center;width:52px;height:52px;border-radius:14px;color:var(--p);background:color-mix(in srgb,var(--p) 12%,transparent);border:1px solid color-mix(in srgb,var(--p) 30%,transparent)}
.price-row{display:flex;justify-content:space-between;align-items:center;margin-top:24px;padding-top:20px;border-top:1px solid var(--line)}
.price{font-family:var(--fd);font-size:1.5rem;letter-spacing:var(--ls)}
.price-row a{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;border:1px solid var(--line);transition:background .25s,color .25s}
.price-row a:hover{background:var(--p);color:var(--on-p)}

/* Bento */
.bento{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:minmax(220px,auto);gap:20px}
.tile{border-radius:calc(var(--r) + 4px);background:var(--card);border:1px solid var(--line);display:flex;flex-direction:column;justify-content:flex-end}
.tile-body{padding:28px;position:relative;z-index:1}
.tile h3{margin:18px 0 8px}
.tile p{color:var(--muted);font-size:.95rem}
.tile-big{grid-column:span 2;grid-row:span 2}
.tile-big h3{font-size:1.8rem}
.tile-visual{position:absolute;inset:0}
.tile-visual img,.tile-visual .ph{width:100%;height:100%;object-fit:cover}
.tile-visual::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,var(--bg) 10%,color-mix(in srgb,var(--bg) 40%,transparent) 55%,transparent)}

/* Galeria */
.gallery{display:grid;grid-auto-flow:dense;grid-template-columns:repeat(3,1fr);grid-auto-rows:260px;gap:16px}
.g-item{position:relative;border-radius:calc(var(--r) + 4px);overflow:hidden;border:1px solid var(--line);cursor:zoom-in}
.g-item:nth-child(6n+1){grid-row:span 2}
.g-item:nth-child(6n+4),.g-item:nth-child(6n+6){grid-column:span 2}
.g-item img,.g-item .ph{width:100%;height:100%;object-fit:cover;transition:transform .6s cubic-bezier(.2,.7,.2,1)}
.g-item:hover img,.g-item:hover .ph{transform:scale(1.06)}
.g-item figcaption{position:absolute;left:14px;bottom:14px;padding:7px 14px;border-radius:999px;font-size:.85rem;background:color-mix(in srgb,var(--bg) 60%,transparent);backdrop-filter:blur(10px);border:1px solid var(--line)}

/* Passos */
.steps{list-style:none;display:grid;grid-template-columns:repeat(var(--n),1fr);gap:24px;position:relative}
.steps::before{content:"";position:absolute;top:32px;left:10%;right:10%;height:1px;background:linear-gradient(90deg,transparent,var(--p),var(--s),transparent);opacity:.5}
.step{text-align:center;position:relative}
.step-num{display:flex;align-items:center;justify-content:center;gap:8px;width:fit-content;margin:0 auto 24px;padding:16px 22px;border-radius:999px;background:var(--bg);border:1px solid var(--line);color:var(--p)}
.step-num span{font-family:var(--fd);font-weight:700;color:#fff}
.step p{color:var(--muted);margin-top:8px}

/* Depoimentos */
.quotes{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.quote{padding:30px;border-radius:calc(var(--r) + 4px);background:var(--card);border:1px solid var(--line);display:flex;flex-direction:column;gap:20px}
.stars{display:flex;gap:2px;color:var(--p)}
.stars svg{fill:currentColor}
.quote blockquote{font-size:1.08rem;flex:1}
.quote figcaption{display:flex;gap:12px;align-items:center}
.quote small{display:block;color:var(--muted)}
.avatar{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--grad);color:var(--on-p);font-weight:700;overflow:hidden;flex-shrink:0}
.avatar img{width:100%;height:100%;object-fit:cover}

/* Planos */
.plans{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;align-items:stretch}
.plan{position:relative;padding:34px;border-radius:calc(var(--r) + 6px);background:var(--card);border:1px solid var(--line);display:flex;flex-direction:column}
.plan-hot{background:linear-gradient(var(--bg),var(--bg)) padding-box,var(--grad) border-box;border:1.5px solid transparent;box-shadow:0 30px 80px -30px color-mix(in srgb,var(--p) 60%,transparent)}
.badge{position:absolute;top:-13px;left:34px;padding:5px 14px;border-radius:999px;background:var(--grad);color:var(--on-p);font-size:.78rem;font-weight:700;letter-spacing:.04em}
.plan-price{display:flex;align-items:baseline;gap:6px;margin:18px 0 26px}
.plan-price strong{font-family:var(--fd);font-size:2.8rem;letter-spacing:var(--ls);line-height:1}
.plan-price span{color:var(--muted)}
.plan ul{list-style:none;display:grid;gap:12px;margin-bottom:30px;flex:1}
.plan li{display:flex;gap:10px;align-items:flex-start;color:rgba(236,235,240,.85)}
.plan li svg{color:var(--p);margin-top:4px;flex-shrink:0}

/* FAQ */
.faq-wrap{display:grid;grid-template-columns:1fr 1.4fr;gap:60px;align-items:start}
.faq-wrap .sec-head{position:sticky;top:120px}
.faq{display:grid;gap:12px}
.faq details{border:1px solid var(--line);border-radius:var(--r);background:var(--card);transition:border-color .3s}
.faq details[open]{border-color:color-mix(in srgb,var(--p) 40%,transparent)}
.faq summary{list-style:none;cursor:pointer;padding:22px 24px;font-weight:600;font-size:1.05rem;display:flex;justify-content:space-between;gap:20px;align-items:center}
.faq summary::-webkit-details-marker{display:none}
.faq summary i{position:relative;width:14px;height:14px;flex-shrink:0}
.faq summary i::before,.faq summary i::after{content:"";position:absolute;inset:6px 0 auto;height:2px;background:var(--p);border-radius:2px;transition:transform .3s}
.faq summary i::after{transform:rotate(90deg)}
.faq details[open] summary i::after{transform:rotate(0)}
.faq details p{padding:0 24px 22px;color:var(--muted)}

/* CTA */
.cta{position:relative;overflow:hidden;text-align:center;padding:clamp(56px,8vw,100px) 24px;border-radius:calc(var(--r) + 16px);background:linear-gradient(135deg,color-mix(in srgb,var(--p) 30%,#0b0b0c),color-mix(in srgb,var(--s) 35%,#0b0b0c));border:1px solid rgba(255,255,255,.14);isolation:isolate}
.cta-glow{position:absolute;inset:-40%;z-index:-1;background:conic-gradient(from 0deg,transparent,color-mix(in srgb,var(--p) 50%,transparent),transparent 30%,color-mix(in srgb,var(--s) 50%,transparent),transparent 60%);animation:spin 16s linear infinite;filter:blur(60px);opacity:.7}
@keyframes spin{to{transform:rotate(360deg)}}
.cta h2{max-width:16ch;margin:0 auto}
.cta p{max-width:540px;margin:18px auto 34px;color:rgba(255,255,255,.8);font-size:1.1rem}

/* Contato */
.contact{display:grid;grid-template-columns:1fr 1.2fr;gap:24px}
.contact.no-map{grid-template-columns:1fr;max-width:720px;margin-inline:auto}
.c-list{display:grid;gap:12px;align-content:start}
.c-row{display:flex;gap:16px;align-items:center;padding:18px 20px;border-radius:var(--r);background:var(--card);border:1px solid var(--line);transition:border-color .25s,transform .25s}
a.c-row:hover{border-color:color-mix(in srgb,var(--p) 45%,transparent);transform:translateX(4px)}
.c-row .ico{width:44px;height:44px;flex-shrink:0}
.c-row small{display:block;color:var(--muted);font-size:.8rem;text-transform:uppercase;letter-spacing:.1em}
.c-row strong{font-weight:500;word-break:break-word}
.map{border-radius:calc(var(--r) + 4px);overflow:hidden;border:1px solid var(--line);min-height:380px}
.map iframe{width:100%;height:100%;min-height:380px;border:0;filter:invert(.92) hue-rotate(180deg) saturate(.6)}

/* Rodapé */
.footer{border-top:1px solid var(--line);padding:60px 0 30px;margin-top:40px}
.foot-in{display:grid;grid-template-columns:1.4fr 1fr auto;gap:40px;align-items:start}
.foot-brand p{color:var(--muted);margin-top:16px;max-width:380px;font-size:.95rem}
.foot-links{display:grid;grid-template-columns:repeat(2,auto);gap:10px 30px;color:var(--muted);font-size:.95rem;justify-content:start}
.foot-links a:hover{color:#fff}
.socials{display:flex;gap:10px}
.socials a{display:grid;place-items:center;width:44px;height:44px;border-radius:12px;border:1px solid var(--line);transition:background .25s,color .25s}
.socials a:hover{background:var(--p);color:var(--on-p)}
.foot-bottom{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;margin-top:50px;padding-top:24px;border-top:1px solid var(--line);color:var(--muted);font-size:.85rem}

/* WhatsApp flutuante */
.wa-float{position:fixed;right:22px;bottom:22px;z-index:60;display:grid;place-items:center;width:60px;height:60px;border-radius:50%;background:#25d366;color:#fff;box-shadow:0 12px 30px -8px rgba(37,211,102,.7);transition:transform .25s}
.wa-float:hover{transform:scale(1.08)}

/* Lightbox */
.lightbox{position:fixed;inset:0;z-index:100;display:grid;place-items:center;background:rgba(0,0,0,.88);backdrop-filter:blur(8px);padding:30px}
.lightbox[hidden]{display:none}
.lightbox img{max-height:88vh;border-radius:var(--r)}
.lightbox button{position:absolute;top:20px;right:20px;background:rgba(255,255,255,.1);border:0;color:#fff;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;cursor:pointer}

/* Animação de entrada */
.reveal{opacity:0;transform:translateY(28px);transition:opacity .9s cubic-bezier(.2,.7,.2,1) var(--d,0ms),transform .9s cubic-bezier(.2,.7,.2,1) var(--d,0ms)}
.reveal.in,.preview .reveal{opacity:1;transform:none}
.preview .reveal{transition:none}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.reveal{opacity:1;transform:none}html{scroll-behavior:auto}}

/* Responsivo */
@media (max-width:980px){
  .cards,.quotes{grid-template-columns:repeat(2,1fr)}
  .bento{grid-template-columns:repeat(2,1fr)}
  .about-grid,.faq-wrap,.contact{grid-template-columns:1fr}
  .faq-wrap .sec-head{position:static}
  .stats-grid{grid-template-columns:repeat(2,1fr);row-gap:40px}
  .foot-in{grid-template-columns:1fr}
}
@media (max-width:1100px){
  .links{position:fixed;inset:0 0 0 auto;width:min(320px,85vw);flex-direction:column;gap:6px;padding:90px 28px 28px;background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(20px);border-left:1px solid var(--line);transform:translateX(100%);transition:transform .35s cubic-bezier(.2,.7,.2,1);font-size:1.15rem}
  .links a{padding:10px 0;color:#fff}
  .nav.open .links{transform:none}
  .burger{display:block;z-index:2;margin-left:0}
  .hide-mobile{margin-left:auto}
  .nav.open{backdrop-filter:none;-webkit-backdrop-filter:none;background:var(--bg)}
  .only-mobile{display:inline-flex;margin-top:16px}
}
@media (max-width:760px){
  .hide-mobile{display:none}
  .burger{margin-left:auto}
  .cards,.quotes,.gallery{grid-template-columns:1fr}
  .gallery{grid-auto-rows:240px}
  .g-item:nth-child(n){grid-row:auto;grid-column:auto}
  .bento{grid-template-columns:1fr}
  .tile-big{grid-column:auto;grid-row:auto;min-height:340px}
  .steps{grid-template-columns:1fr}
  .steps::before{display:none}
  .hero{padding-top:120px}
  .hero-cta .btn{width:100%}
  .showcase{margin-top:56px}
  .map,.map iframe{min-height:300px}
}
`;
