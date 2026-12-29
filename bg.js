/* home background: a 3D audience network, with red pulses spreading through it */
(function(){
var d=document,c=d.createElement('canvas');c.id='netbg';c.setAttribute('aria-hidden','true');d.body.prepend(c);
var x=c.getContext('2d'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,W,H,P=[],L=[],S=[],mx=0,my=0,tx=0,ty=0,fg,acc,read=0,prev=null,t=0;
var R=1000,F=900;
function colors(){var s=getComputedStyle(d.body);fg=s.getPropertyValue('--fg').trim()||'#fff';acc=s.getPropertyValue('--acc').trim()||'#C40123';
  if(acc.toLowerCase()===s.backgroundColor||d.documentElement.getAttribute('data-theme')==='crimson')acc='#0a0a0a'}
function build(){
  var k=Math.min(devicePixelRatio||1,2);W=innerWidth;H=Math.max(innerHeight,screen.height*.9);
  c.width=W*k;c.height=H*k;c.style.height=H+'px';x.setTransform(k,0,0,k,0,0);
  var n=W<700?42:90,seed=7,rnd=function(){seed=(seed*16807)%2147483647;return seed/2147483647};
  P=[];L=[];S=[];
  for(var i=0;i<n;i++)P.push({x:(rnd()-.5)*2*R,y:(rnd()-.5)*2*R,z:(rnd()-.5)*2*R,hot:rnd()<.12});
  P.forEach(function(a,i){P.map(function(b,j){return[j,(a.x-b.x)*(a.x-b.x)+(a.y-b.y)*(a.y-b.y)+(a.z-b.z)*(a.z-b.z)]})
    .sort(function(u,v){return u[1]-v[1]}).slice(1,4).forEach(function(q){if(q[0]>i)L.push([i,q[0]])})});
  for(var s=0;s<(W<700?4:8);s++)S.push({l:(rnd()*L.length)|0,p:rnd(),v:.25+rnd()*.45});
}
function draw(){
  x.clearRect(0,0,W,H);
  var ay=t*.03+mx*.35+scrollY*.00035,ax=Math.sin(t*.09)*.18+my*.25;
  var cy=Math.cos(ay),sy=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax),fit=Math.max(W,H)/1500;
  var Q=P.map(function(p){
    var X=p.x*cy+p.z*sy,Z=-p.x*sy+p.z*cy,Y=p.y*cx-Z*sx;Z=p.y*sx+Z*cx;
    var k=F/(F+Z+R*.9);return{x:W/2+X*k*fit*1.7,y:H/2+Y*k*fit*1.7,k:k,hot:p.hot}});
  /* two soft glows drifting behind */
  [[.82+Math.sin(t*.13)*.1,.18],[.12,.78+Math.cos(t*.11)*.1]].forEach(function(g){
    var gx=g[0]*W,gy=g[1]*H,r=Math.max(W,H)*.55,m=x.createRadialGradient(gx,gy,0,gx,gy,r);
    m.addColorStop(0,acc);m.addColorStop(1,'transparent');x.globalAlpha=.09;x.fillStyle=m;x.fillRect(0,0,W,H)});
  x.lineWidth=1;x.strokeStyle=fg;
  L.forEach(function(l){var a=Q[l[0]],b=Q[l[1]];x.globalAlpha=Math.min(.11,(a.k+b.k)*.045);x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()});
  Q.forEach(function(q){x.fillStyle=q.hot?acc:fg;x.globalAlpha=Math.min(.45,q.k*(q.hot?.55:.3));x.beginPath();x.arc(q.x,q.y,(q.hot?4:2)*q.k*1.4,0,7);x.fill()});
  S.forEach(function(s){var l=L[s.l],a=Q[l[0]],b=Q[l[1]],px=a.x+(b.x-a.x)*s.p,py=a.y+(b.y-a.y)*s.p,p0=Math.max(0,s.p-.35);
    x.strokeStyle=acc;x.lineWidth=1.4;x.globalAlpha=.55;x.beginPath();x.moveTo(a.x+(b.x-a.x)*p0,a.y+(b.y-a.y)*p0);x.lineTo(px,py);x.stroke();
    x.fillStyle=acc;x.globalAlpha=.7;x.beginPath();x.arc(px,py,2,0,7);x.fill()});
  x.globalAlpha=1;
}
function tick(now){
  var dt=prev===null?0:Math.min(.05,(now-prev)/1000);prev=now;t+=dt;
  if(now-read>500){read=now;colors()}
  mx+=(tx-mx)*.04;my+=(ty-my)*.04;
  S.forEach(function(s){s.p+=s.v*dt;if(s.p>1){s.p=0;var end=L[s.l][1],next=[];L.forEach(function(l,i){if(l[0]===end||l[1]===end)if(i!==s.l)next.push(i)});s.l=next.length?next[(Math.random()*next.length)|0]:(Math.random()*L.length)|0}});
  draw();
  if(!calm)requestAnimationFrame(tick);
}
addEventListener('pointermove',function(e){tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
var w0=innerWidth;addEventListener('resize',function(){if(innerWidth!==w0){w0=innerWidth;build();if(calm)draw()}});
colors();build();requestAnimationFrame(tick);
})();
