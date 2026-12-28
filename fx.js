(function(){
var d=document,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 1) Instagram-style grid: 3 across, full rows only (max 9), the rest behind a button */
d.querySelectorAll('body:not([data-layout]) .pj .grid:not(.dk)').forEach(function(g){
  if(/--n:\s*1/.test(g.getAttribute('style')))return;
  var f=[].slice.call(g.querySelectorAll('figure')),n=f.length;
  g.classList.add('ig');
  var show=n<3?n:Math.min(9,n-n%3);
  if(show>=n)return;
  var extra=f.slice(show);
  var bt=d.createElement('button');bt.type='button';bt.className='more';bt.setAttribute('aria-expanded','false');
  function label(open){bt.innerHTML=open?'<t-en>Show less</t-en><t-ar lang="ar">عرض أقل</t-ar>':'<t-en>Show more (+'+extra.length+')</t-en><t-ar lang="ar">شوف الباقي (+'+extra.length+')</t-ar>'}
  function set(open){extra.forEach(function(x){x.hidden=!open});bt.setAttribute('aria-expanded',open);label(open)}
  set(false);
  bt.onclick=function(){var open=bt.getAttribute('aria-expanded')!=='true';set(open);if(!open)g.scrollIntoView({block:'end'})};
  g.after(bt);
});

/* 2) events + results: equal boxes, nothing cropped, no holes in any row */
d.querySelectorAll('body[data-layout=equal] .pj .grid').forEach(function(g){
  if(/--n:\s*1/.test(g.getAttribute('style')))return;
  var f=[].slice.call(g.querySelectorAll('figure')),n=f.length;
  var r=f.map(function(x){var i=x.querySelector('img');return i.getAttribute('width')/i.getAttribute('height')}).sort(function(a,b){return a-b})[n>>1];
  g.classList.add('eq');if(r>1.3)g.classList.add('land');
  g.style.setProperty('--r',r);
  f.forEach(function(x){x.style.setProperty('--img','url("'+x.querySelector('img').getAttribute('src')+'")')});
  var wide=n%3===1?(n>1?4:1):n%3===2?2:0;
  for(var i=n-wide;i<n;i++)f[i].classList.add('half');
  if(n===1)f[0].classList.add('solo');
  if(n%2)f[n-1].classList.add('mfull');
});

/* events: rows of equal height (no frame, no crop); a sentence fills any free place */
var TXT=[
 ['One day that brings the whole Zikola family together.','يوم واحد يجمع عيلة زيكولا كلها.'],
 ['From idea to stage: every detail speaks the brand.','من الفكرة للمسرح، كل تفصيلة بتتكلم بلغة البراند.'],
 ['A league with its own identity, down to the shirt.','دوري له هويته، لحد التيشيرت.'],
 ['Passion on the pitch, in Zikola orange.','الشغف في الملعب، بلون زيكولا.'],
 ['Ramadan warmth, designed around giving.','دفا رمضان، متصمم حوالين العطاء.'],
 ['Every contribution makes a difference.','كل مساهمة بتفرق.'],
 ['Small giveaways that make the opening memorable.','هدايا صغيرة تخلي الافتتاح ما يتنسيش.'],
 ['A nineties mood, planned before it was built.','روح التسعينات، اتخططت قبل ما تتنفذ.'],
 ['A day off that turned into shared memories.','يوم راحة اتحول لذكريات مشتركة.']];
var narrow=matchMedia('(max-width:700px)');
d.querySelectorAll('body[data-layout=rows] .pj .grid').forEach(function(g,gi){
  var f=[].slice.call(g.querySelectorAll('figure'));
  var ratio=function(x){var i=x.querySelector('img');return i.getAttribute('width')/i.getAttribute('height')};
  var med=f.map(ratio).sort(function(a,b){return a-b})[f.length>>1];
  function lay(){
    var cols=narrow.matches?2:3;g.textContent='';g.classList.add('jr');
    for(var i=0;i<f.length;i+=cols){
      var row=d.createElement('div');row.className='jrow';
      f.slice(i,i+cols).forEach(function(x){x.style.flex=ratio(x)+' 1 0';row.appendChild(x)});
      var free=cols-row.children.length;
      if(free&&TXT[gi]){var t=d.createElement('div');t.className='say';t.style.flex=free*med+' 1 0';
        t.innerHTML='<p><t-en>'+TXT[gi][0]+'</t-en><t-ar lang="ar">'+TXT[gi][1]+'</t-ar></p>';row.appendChild(t)}
      g.appendChild(row);
    }
  }
  lay();narrow.addEventListener('change',lay);
});

/* Instagram-style posts: likes and reposts floating up (decoration only, no numbers) */
(function(){
  var figs=[].slice.call(d.querySelectorAll('body:not([data-layout]) .pj .grid:not(.dk) figure'));
  if(!figs.length)return;
  var svg=function(p){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>'};
  var like=svg('<path d="M12 20s-8-4.9-8-11a4.3 4.3 0 0 1 8-2.4A4.3 4.3 0 0 1 20 9c0 6.100-8 11-8 11z"/>'),
      repost=svg('<path d="M17 3l3 3-3 3M20 6H8a3 3 0 0 0-3 3v2M7 21l-3-3 3-3M4 18h12a3 3 0 0 0 3-3v-2"/>');
  if(calm||!('IntersectionObserver' in window))return;
  var seen=new Set();
  var io=new IntersectionObserver(function(es){es.forEach(function(e){seen[e.isIntersecting?'add':'delete'](e.target)})},{threshold:.3});
  figs.forEach(function(f){f.style.position='relative';io.observe(f)});
  /* every post on screen has its own rhythm, so they all react */
  setInterval(function(){
    if(d.hidden||d.getElementById('lb'))return;
    var now=Date.now();
    seen.forEach(function(f){
      if(!f.n){f.n=1;f.next=now+Math.random()*500}
      if(now<f.next)return;
      f.next=now+900+Math.random()*600;
      var p=d.createElement('span'),re=++f.n%3===0;p.className='rise'+(re?' re':'');p.innerHTML=re?repost:like;
      p.style.setProperty('--x',(Math.random()*36-28)+'px');
      f.appendChild(p);setTimeout(function(){p.remove()},1800);
    });
  },150);
})();

/* 3) light that follows the mouse or finger */
if(!calm){
  var l=d.createElement('div');l.id='spot';l.setAttribute('aria-hidden','true');d.body.appendChild(l);
  var off,move=function(x,y){l.style.transform='translate('+x+'px,'+y+'px)';l.classList.add('on');clearTimeout(off)},
      hide=function(){off=setTimeout(function(){l.classList.remove('on')},700)},
      touch=function(e){move(e.touches[0].clientX,e.touches[0].clientY)};
  addEventListener('pointermove',function(e){if(e.pointerType==='mouse')move(e.clientX,e.clientY)},{passive:true});
  d.documentElement.addEventListener('mouseleave',hide);
  addEventListener('touchstart',touch,{passive:true});addEventListener('touchmove',touch,{passive:true});
  addEventListener('touchend',hide,{passive:true});addEventListener('touchcancel',hide,{passive:true});
}

if(calm)return;

/* 3) scroll reveal */
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){var k=0;es.forEach(function(e){
    if(!e.isIntersecting)return;
    e.target.style.transitionDelay=(k++%3)*.1+'s';e.target.classList.add('in');io.unobserve(e.target);
    setTimeout(function(){e.target.classList.remove('rv','in');e.target.style.transitionDelay=''},1200);
  })},{rootMargin:'0px 0px -8% 0px'});
  d.querySelectorAll('.pj .hd,.pj .grid figure,.hero .g>div>*,section .k,section h2,section .quote,section .mut,.stats>div,.grid3>*,.tl>li,.chips>*').forEach(function(el){el.classList.add('rv');io.observe(el)});
}

/* 4) 3D tilt on posts (mouse only) */
if(matchMedia('(hover: hover) and (pointer: fine)').matches){
  d.querySelectorAll('.pj .grid img').forEach(function(im){
    im.addEventListener('pointermove',function(e){
      var r=im.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      im.style.transform='perspective(800px) rotateY('+x*10+'deg) rotateX('+-y*10+'deg) scale(1.02)';
    });
    im.addEventListener('pointerleave',function(){im.style.transform=''});
  });
}

/* 5) numbers count up when they come into view */
if('IntersectionObserver' in window){
  var cn=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;cn.unobserve(e.target);
    var b=e.target,m=b.dataset.v.match(/^(\D*)([\d.]+)(.*)$/),to=+m[2],dec=(m[2].split('.')[1]||'').length,t0;
    requestAnimationFrame(function step(t){t0=t0||t;var p=Math.min(1,(t-t0)/1600),v=to*(1-Math.pow(1-p,3));
      b.textContent=m[1]+v.toFixed(dec)+m[3];if(p<1)requestAnimationFrame(step);else b.textContent=b.dataset.v});
  })},{threshold:.6});
  d.querySelectorAll('.stats b').forEach(function(b){
    if(!/\d/.test(b.textContent))return;b.dataset.v=b.textContent;b.textContent=b.textContent.replace(/[\d.]+/,'0');cn.observe(b);
  });
}
})();

/* header: contact button on every screen, menu button on phones */
(function(){
  var nav=document.querySelector('nav'),wrap=nav&&nav.querySelector('.wrap'),ul=wrap&&wrap.querySelector('ul');
  if(!ul)return;
  var a=document.createElement('a');a.className='talk';a.href='https://wa.me/message/IBVVAZQYBU3RE1';a.target='_blank';a.rel='noopener';
  a.innerHTML='<t-en>Let\'s talk</t-en><t-ar lang="ar">كلمني</t-ar>';
  var b=document.createElement('button');b.type='button';b.className='burger';b.setAttribute('aria-label','Menu');b.setAttribute('aria-expanded','false');
  b.innerHTML='<i></i><i></i>';
  ul.id='menu';b.setAttribute('aria-controls','menu');
  wrap.appendChild(a);wrap.appendChild(b);nav.classList.add('v2');
  function set(open){nav.classList.toggle('open',open);b.setAttribute('aria-expanded',open)}
  b.onclick=function(){set(!nav.classList.contains('open'))};
  document.addEventListener('click',function(e){if(!nav.contains(e.target))set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
})();
