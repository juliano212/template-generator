// JavaScript do site gerado (sem dependências).
export const SITE_JS = String.raw`(function(){
var nav=document.querySelector('.nav');
function onScroll(){nav&&nav.classList.toggle('scrolled',window.scrollY>24)}
onScroll();window.addEventListener('scroll',onScroll,{passive:true});

var burger=document.querySelector('.burger');
function closeMenu(){nav.classList.remove('open');burger&&burger.setAttribute('aria-expanded','false')}
if(burger){burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
document.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',closeMenu)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()})}

/* Carrosséis: setas e teclado */
function step(track,dir){var item=track.firstElementChild;if(!item)return;var w=item.getBoundingClientRect().width+16;track.scrollBy({left:dir*w,behavior:'smooth'})}
document.querySelectorAll('[data-prev],[data-next]').forEach(function(b){b.addEventListener('click',function(){var id=b.getAttribute('data-prev')||b.getAttribute('data-next');var t=document.getElementById(id);if(t)step(t,b.hasAttribute('data-prev')?-1:1)})});
document.querySelectorAll('.slides,.quotes').forEach(function(t){t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();step(t,1)}if(e.key==='ArrowLeft'){e.preventDefault();step(t,-1)}})});

/* Abas de diferenciais */
document.querySelectorAll('[data-tabs]').forEach(function(box){var tabs=box.querySelectorAll('[data-tab]'),panes=box.querySelectorAll('[data-pane]');
tabs.forEach(function(t){t.addEventListener('click',function(){var i=t.getAttribute('data-tab');
tabs.forEach(function(x){var on=x===t;x.classList.toggle('on',on);x.setAttribute('aria-selected',on)});
panes.forEach(function(p){p.classList.toggle('on',p.getAttribute('data-pane')===i)})})})});

/* Ampliar foto da galeria */
var lb=document.querySelector('.lightbox');
if(lb){var lbi=lb.querySelector('img');
document.querySelectorAll('[data-full]').forEach(function(f){f.addEventListener('click',function(){lbi.src=f.getAttribute('data-full');lb.hidden=false;lb.querySelector('button').focus()})});
lb.addEventListener('click',function(e){if(e.target!==lbi)lb.hidden=true});
document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.hidden=true})}

/* ---- Movimento: só com a opção ligada no gerador e sem "reduzir movimento" no aparelho ---- */
var root=document.documentElement;
var motion=root.hasAttribute('data-motion')&&!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
if(motion){root.classList.add('fx');
var vh=window.innerHeight;
function clamp(v,a,b){return v<a?a:v>b?b:v}
function all(sel){return Array.prototype.slice.call(document.querySelectorAll(sel))}
function inView(el){var r=el.getBoundingClientRect();return r.top<vh*.9}

/* Títulos e fotos se revelam quando entram na tela. O que já está na tela
   ao abrir (ou acima dela) aparece sem animação. */
var rv=all('[data-reveal]');
function show(el,instant){if(instant){el.classList.add('no-t');el.classList.add('in');setTimeout(function(){el.classList.remove('no-t')},50)}else el.classList.add('in')}
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){show(e.target);io.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px'}):null;
rv.forEach(function(el){if(!io||inView(el))show(el,true);else io.observe(el)});

/* Números dos destaques contam até o valor quando aparecem */
function fmt(n,dec,sep,thou){if(thou)return Math.round(n).toLocaleString('pt-BR');return n.toFixed(dec).replace('.',sep)}
function countUp(el){var m=el.textContent.match(/^(\D*?)(\d+(?:[.,]\d+)?)(.*)$/);if(!m)return;
var num=m[2],thou=/^\d{1,3}(\.\d{3})+$/.test(num),dec=thou?0:((num.split(/[.,]/)[1]||'').length),sep=num.indexOf(',')>-1?',':'.';
var end=thou?parseInt(num.replace(/\./g,''),10):parseFloat(num.replace(',','.'));if(!(end>0))return;
var t0=null,dur=1400;function tick(t){if(!t0)t0=t;var k=clamp((t-t0)/dur,0,1),e=1-Math.pow(1-k,3);el.textContent=m[1]+fmt(end*e,dec,sep,thou)+m[3];if(k<1)requestAnimationFrame(tick)}
requestAnimationFrame(tick)}
var cio=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){countUp(e.target);cio.unobserve(e.target)}})},{threshold:.6}):null;
all('[data-count]').forEach(function(el){if(cio&&!inView(el))cio.observe(el)});

/* Efeitos presos à rolagem */
var par=all('[data-parallax]'),depth=all('[data-depth]'),heroOut=document.querySelector('[data-hero-out]'),steps=all('[data-steps]'),rise=document.querySelector('[data-rise]'),slides=all('.slides');
var lastY=window.scrollY,ticking=false;
function frame(){ticking=false;vh=window.innerHeight;var y=window.scrollY;
rv.forEach(function(el){if(!el.classList.contains('in')&&el.getBoundingClientRect().bottom<0){show(el,true);if(io)io.unobserve(el)}});
par.forEach(function(el){var r=el.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;var sp=parseFloat(el.getAttribute('data-parallax'))||.3;var off=clamp((r.top+r.height/2-vh/2)*-sp,-r.height*.3,r.height*.3);el.style.transform='translate3d(0,'+off.toFixed(1)+'px,0)'});
depth.forEach(function(el){var r=el.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;var p=clamp((r.top+r.height/2-vh/2)/(vh/2+r.height/2),-1,1);var c=el.firstElementChild;if(c)c.style.transform='scale(1.16) translate3d(0,'+(p*6).toFixed(2)+'%,0)'});
if(heroOut){var hr=heroOut.parentNode.getBoundingClientRect();var hp=clamp(-hr.top/(hr.height*.65),0,1);heroOut.style.opacity=(1-hp).toFixed(3);heroOut.style.transform='translate3d(0,'+(hp*-60).toFixed(1)+'px,0)'}
steps.forEach(function(ol){var r=ol.getBoundingClientRect(),items=ol.children,n=items.length;var p=clamp((vh*.85-r.top)/(vh*.5),0,1);for(var i=0;i<n;i++){var f=clamp(p*n-i,0,1);items[i].style.setProperty('--f',f.toFixed(3));items[i].classList.toggle('done',f>=1)}});
if(rise){var rr=rise.getBoundingClientRect();var q=clamp((vh-rr.top)/(rr.height+vh*.2),0,1);rise.style.transform='translate3d(0,'+((1-q)*45).toFixed(1)+'%,0)';rise.style.opacity=(.15+q*.85).toFixed(3)}
if(nav&&!nav.classList.contains('open')){if(y>vh*.6&&y>lastY+6)nav.classList.add('away');else if(y<lastY-6||y<vh*.6)nav.classList.remove('away')}
lastY=y}
function req(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}
window.addEventListener('scroll',req,{passive:true});window.addEventListener('resize',req);frame();

/* Galeria: a foto em foco fica acesa, as vizinhas mais apagadas */
function focusSlides(track){var tr=track.getBoundingClientRect(),pad=parseFloat(getComputedStyle(track).paddingLeft)||0;
Array.prototype.forEach.call(track.children,function(s){var r=s.getBoundingClientRect();var d=Math.abs(r.left-(tr.left+pad))/r.width;s.style.opacity=clamp(1-d*.6,.38,1).toFixed(3)})}
slides.forEach(function(t){var tk=false;function go(){tk=false;focusSlides(t)}t.addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(go)}},{passive:true});window.addEventListener('resize',function(){focusSlides(t)});focusSlides(t)});
}

var y=document.querySelector('[data-year]');if(y)y.textContent=new Date().getFullYear();
})();`;
