// JavaScript do site gerado (sem dependências).
export const SITE_JS = `(function(){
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

var y=document.querySelector('[data-year]');if(y)y.textContent=new Date().getFullYear();
})();`;
