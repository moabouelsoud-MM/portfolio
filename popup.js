/* free consultation popup: once per visit, after 8 seconds */
(function(){
var d=document,K='consult-popup';
try{if(sessionStorage.getItem(K))return}catch(e){}
var css=d.createElement('style');
css.textContent='#cp{position:fixed;inset:0;z-index:90;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(0,0,0,.72);animation:cpf .3s}'+
'#cp .bx{position:relative;width:100%;max-width:420px;padding:40px 26px 28px;text-align:center;background:var(--bg);color:var(--fg);border:1px solid var(--line);border-top:5px solid #C40123;border-radius:14px;animation:cpu .35s}'+
'#cp h2{font-size:42px;margin-bottom:12px}#cp p{color:var(--mut);margin-bottom:22px}'+
'#cp .btn{display:block;background:#C40123;border-color:#C40123;color:#fff}'+
'[data-theme=crimson] #cp .btn{background:#0a0a0a;border-color:#0a0a0a}'+
'#cp .x{position:absolute;top:6px;inset-inline-end:8px;width:44px;height:44px;border:0;background:none;color:var(--fg);font-size:30px;cursor:pointer}'+
'html[lang=ar] #cp h2{font-size:30px;line-height:1.4}'+
'@keyframes cpf{from{opacity:0}}@keyframes cpu{from{transform:translateY(30px)}}'+
'@media(prefers-reduced-motion:reduce){#cp,#cp .bx{animation:none}}';
function open(){
  if(d.getElementById('lb')){setTimeout(open,3000);return}
  try{sessionStorage.setItem(K,'1')}catch(e){}
  var o=d.createElement('div');o.id='cp';
  o.innerHTML='<div class="bx" role="dialog" aria-modal="true" aria-labelledby="cpt"><button class="x" type="button" aria-label="Close">×</button>'+
  '<h2 id="cpt"><t-en>Free consultation</t-en><t-ar lang="ar">استشارة مجانية</t-ar></h2>'+
  '<p><t-en>Have a marketing challenge? Book a free consultation and let\'s talk about your project.</t-en><t-ar lang="ar">عندك تحدي في التسويق؟ احجز استشارة مجانية وخلينا نتكلم عن مشروعك.</t-ar></p>'+
  '<a class="btn" href="https://wa.me/message/IBVVAZQYBU3RE1" target="_blank" rel="noopener"><t-en>Book on WhatsApp</t-en><t-ar lang="ar">احجز على واتساب</t-ar></a></div>';
  function close(){o.remove();d.removeEventListener('keydown',esc)}
  function esc(e){if(e.key==='Escape')close()}
  o.onclick=function(e){if(e.target===o||e.target.closest('.x,.btn'))close()};
  d.addEventListener('keydown',esc);
  d.head.appendChild(css);d.body.appendChild(o);o.querySelector('.x').focus();
}
setTimeout(open,8000);
})();
