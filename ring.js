/* turns the 3D ring on the home page; drag to spin it, tap to open the projects */
(function(){
var st=document.querySelector('.ringbox .stage');if(!st)return;
var ring=st.querySelector('.ring'),a=0,x=null,v=0,moved=0,prev=null,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function tick(t){
  var dt=prev===null?0:Math.min(50,t-prev);prev=t;
  if(x===null){if(!calm)a-=dt*.01;a+=v;v*=.93}
  ring.style.transform='translateZ('+(-ring.offsetWidth*2.35)+'px) rotateY('+a+'deg)';
  requestAnimationFrame(tick);
}
st.addEventListener('dragstart',function(e){e.preventDefault()});
st.addEventListener('pointerdown',function(e){x=e.clientX;v=0;moved=0;st.setPointerCapture(e.pointerId)});
st.addEventListener('pointermove',function(e){if(x===null)return;var d=e.clientX-x;x=e.clientX;moved+=Math.abs(d);v=d*.25;a+=v});
['pointerup','pointercancel'].forEach(function(n){st.addEventListener(n,function(){x=null})});
st.addEventListener('click',function(e){if(moved>6)e.preventDefault()});
requestAnimationFrame(tick);
})();
