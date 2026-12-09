// JavaScript do site gerado (sem dependências).
export const SITE_JS = `(function(){
var nav=document.querySelector('.nav');
function onScroll(){nav&&nav.classList.toggle('scrolled',window.scrollY>20)}
onScroll();window.addEventListener('scroll',onScroll,{passive:true});

var burger=document.querySelector('.burger');
if(burger){burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
document.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false')})})}

var els=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});els.forEach(function(el){io.observe(el)})}
else{els.forEach(function(el){el.classList.add('in')})}

document.querySelectorAll('.spot').forEach(function(el){el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')})});

var lb=document.querySelector('.lightbox');
if(lb){var lbi=lb.querySelector('img');
document.querySelectorAll('[data-full]').forEach(function(f){f.addEventListener('click',function(){lbi.src=f.getAttribute('data-full');lb.hidden=false})});
lb.addEventListener('click',function(e){if(e.target!==lbi){lb.hidden=true}});
document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.hidden=true})}

var y=document.querySelector('[data-year]');if(y)y.textContent=new Date().getFullYear();
})();`;
