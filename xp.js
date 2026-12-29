/* work experience: a career line that lights up with the scroll, 3D cards and a promotion ladder */
(function(){
var tl=document.querySelector('ul.tl');if(!tl)return;
var d=document,calm=matchMedia('(prefers-reduced-motion: reduce)').matches,items=[].slice.call(tl.children);
function el(tag,cls,html){var e=d.createElement(tag);e.className=cls;if(html)e.innerHTML=html;return e}
function both(en,ar){return '<t-en>'+en+'</t-en><t-ar lang="ar">'+ar+'</t-ar>'}
tl.classList.add('xp');var line=el('span','xline','<i></i>');tl.appendChild(line);
items.forEach(function(li){
  var date=li.children[0],card=li.children[1];card.classList.add('xcard');
  var txt=(date.querySelector('t-en')||date).textContent,m=txt.match(/(\d\d)\/(\d{4}).*?(\d\d)\/(\d{4})/),s=txt.match(/(\d\d)\/(\d{4})/),now=/present/i.test(txt);
  if(now){li.classList.add('now');card.appendChild(el('span','live',both('Current','حالياً')))}
  var mo=0,n=new Date();
  if(m)mo=(m[4]-m[2])*12+(m[3]-m[1]);else if(s&&now)mo=(n.getFullYear()-s[2])*12+(n.getMonth()+1-s[1]);
  if(mo>0){var y=mo/12|0,r=mo%12;
    date.appendChild(el('span','dur',both((y?y+' yr'+(y>1?'s ':' '):'')+(r?r+' mo'+(r>1?'s':''):''),
      [y?(y===1?'سنة':y===2?'سنتين':y+' سنين'):'',r?(r===1?'شهر':r===2?'شهرين':r+(r<11?' شهور':' شهر')):''].filter(Boolean).join(' و'))))}
  /* promotions become rising steps, oldest first */
  var prog=[].slice.call(card.querySelectorAll('.prog'));
  if(prog.length){
    var box=el('ol','ladder');card.insertBefore(box,prog[0]);
    prog.reverse().forEach(function(p,i){
      var step=el('li');step.style.setProperty('--s',i);
      var parts={};['t-en','t-ar'].forEach(function(t){var v=p.querySelector(t).textContent.split(' · ');parts[t]=v});
      step.innerHTML='<i></i><b>'+both(parts['t-en'][0].replace(' Social Media Specialist','').replace('Marketing ',''),parts['t-ar'][0].replace('أخصائي سوشيال ميديا ','').replace('فريق التسويق','الفريق').replace(/[()]/g,''))+'</b><span>'+parts['t-en'][1].split(' — ')[0]+'</span>';
      box.appendChild(step);p.remove()});
  }
  var bl=card.querySelector('.bl');
  if(bl&&bl.children.length>2){
    bl.classList.add('cut2');
    var b=el('button','more2');b.type='button';
    var set=function(o){b.innerHTML=o?both('Show less −','عرض أقل −'):both('Show all +','عرض الكل +');b.setAttribute('aria-expanded',o)};set(false);
    b.onclick=function(){var o=bl.classList.toggle('cut2');set(!o);update()};
    bl.after(b);
  }
  if(!calm&&matchMedia('(hover:hover)').matches){
    card.addEventListener('pointermove',function(e){var r=card.getBoundingClientRect();
      card.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*5+'deg');card.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*4+'deg')});
    card.addEventListener('pointerleave',function(){card.style.removeProperty('--rx');card.style.removeProperty('--ry')});
  }
});
function update(){
  var r=tl.getBoundingClientRect(),mid=innerHeight*.66,p=Math.min(1,Math.max(0,(mid-r.top)/r.height));
  line.firstChild.style.height=(calm?100:p*100)+'%';
  items.forEach(function(li){if(calm||li.getBoundingClientRect().top<mid+60)li.classList.add('on')});
}
var wait=false;
addEventListener('scroll',function(){if(wait)return;wait=true;requestAnimationFrame(function(){wait=false;update()})},{passive:true});
addEventListener('resize',update);update();
})();
