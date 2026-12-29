/* turns the 3D phone and moves the icons around it; drag to turn */
(function(){
var sc=document.querySelector('.social3d .scene');if(!sc)return;
var w=sc.querySelector('.world'),ph=sc.querySelector('.phone'),orbs=sc.querySelectorAll('.orb'),
    t=0,prev=null,x=null,drag=0,seen=true,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function tick(now){
  var dt=prev===null?0:Math.min(50,now-prev);prev=now;
  if(!calm)t+=dt/1000;
  if(x===null)drag*=.95;
  if(seen){
    var W=w.offsetWidth,H=w.offsetHeight;
    ph.style.transform='rotateY('+(Math.sin(t*.7)*24+drag)+'deg) rotateX(4deg)';
    for(var i=0;i<orbs.length;i++){
      var a=t*.55+drag*.02+i*Math.PI*2/orbs.length;
      var y=(i%3-1)*H*.29+Math.sin(t*1.4+i)*H*.025;
      orbs[i].style.transform='translate3d('+Math.cos(a)*W*.86+'px,'+y+'px,'+Math.sin(a)*W*.8+'px)';
    }
  }
  requestAnimationFrame(tick);
}
if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(sc);
sc.addEventListener('pointerdown',function(e){x=e.clientX;sc.setPointerCapture(e.pointerId)});
sc.addEventListener('pointermove',function(e){if(x===null)return;drag=Math.max(-60,Math.min(60,drag+(e.clientX-x)*.4));x=e.clientX});
['pointerup','pointercancel'].forEach(function(n){sc.addEventListener(n,function(){x=null})});
requestAnimationFrame(tick);
})();
