(function(){var h=document.documentElement,T=['noir','paper','crimson'],t='noir';
try{var q=new URLSearchParams(location.search).get('theme');t=T.indexOf(q)>-1?q:(localStorage.getItem('theme')||'noir')}catch(e){}
function set(x){h.setAttribute('data-theme',x);try{localStorage.setItem('theme',x)}catch(e){}
document.querySelectorAll('#sw button[data-t]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===x)})}
set(T.indexOf(t)>-1?t:'noir');
document.querySelectorAll('#sw button[data-t]').forEach(function(b){b.onclick=function(){set(b.dataset.t)}});
var g='en';try{var ql=new URLSearchParams(location.search).get('lang');g=(ql==='ar'||ql==='en')?ql:(localStorage.getItem('lang')||'en')}catch(e){}
function setL(x){x=x==='ar'?'ar':'en';h.setAttribute('lang',x);h.setAttribute('dir',x==='ar'?'rtl':'ltr');try{localStorage.setItem('lang',x)}catch(e){}
document.querySelectorAll('#sw button[data-l]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===x)})}
setL(g);document.querySelectorAll('#sw button[data-l]').forEach(function(b){b.onclick=function(){setL(b.dataset.l)}})})();(function(){function c(){var o=document.getElementById('lb');if(o)o.remove()}document.addEventListener('click',function(e){var t=e.target;if(t.closest&&t.closest('#lb')){c();return}if(t.tagName==='IMG'&&t.closest('.grid,.mas')){var o=document.createElement('div');o.id='lb';var i=new Image();i.src=t.src;o.appendChild(i);document.body.appendChild(o)}});document.addEventListener('keydown',function(e){if(e.key==='Escape')c()})})();