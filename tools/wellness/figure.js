/* Stellar Wellness: guide-figure engine. Simplified jointed figure, angles in degrees.
   Side view ('s'): facing right. Front view ('f'): facing the viewer, screen-right = a1/l1 side.
   Limb angles are measured from straight DOWN, positive toward screen-right (so 180 = straight up).
   Torso t is measured from straight UP, positive toward screen-right. */
var WF=(function(){
 var G=94,TH=19,SH=19,UA=13,FA=12,TO=28,HR=5.5,NK=3;
 function rad(d){return d*Math.PI/180}
 function dv(a){return[Math.sin(rad(a)),Math.cos(rad(a))]}
 function lerp(a,b,k){return a+(b-a)*k}
 var DEF={v:'s',t:0,n:0,c:0,tw:0,a:[4,6,2,4],l:[0,0,0,0],fx:48,prop:'',sw:7,hw:4};
 function fill(p){var o={},k;for(k in DEF)o[k]=DEF[k];for(k in p)o[k]=p[k];return o}
 function mix(A,B,k){var o={},key;A=fill(A);B=fill(B);
  for(key in A){var x=A[key],y=B[key];
   if(key==='a'||key==='l'){o[key]=x.map(function(v,i){return lerp(v,y[i],k)})}
   else if(typeof x==='number'&&typeof y==='number')o[key]=lerp(x,y,k);
   else o[key]=k<.5?x:y}
  if(A.px!=null||B.px!=null){o.px=lerp(A.px!=null?A.px:B.px,B.px!=null?B.px:A.px,k);o.py=lerp(A.py!=null?A.py:B.py,B.py!=null?B.py:A.py,k)}
  return o}
 function solve(p){p=fill(p);var f=p.v==='f',L=p.l,P;
  if(p.px!=null)P=[p.px,p.py];
  else{var hw=f?p.hw:0,fx=p.fx;
   var kn=[fx-SH*dv(L[1])[0],G-SH*dv(L[1])[1]];
   var hp=[kn[0]-TH*dv(L[0])[0],kn[1]-TH*dv(L[0])[1]];
   P=[hp[0]-(f?p.hw:0),hp[1]]}
  var tv=[Math.sin(rad(p.t)),-Math.cos(rad(p.t))];
  var neck=[P[0]+TO*tv[0],P[1]+TO*tv[1]];
  var bn=[-Math.cos(rad(p.t)),-Math.sin(rad(p.t))];
  var mid=[P[0]+TO/2*tv[0]+p.c*bn[0],P[1]+TO/2*tv[1]+p.c*bn[1]];
  var ha=p.t+p.n,hv=[Math.sin(rad(ha)),-Math.cos(rad(ha))];
  var head=[neck[0]+(NK+HR)*hv[0],neck[1]+(NK+HR)*hv[1]];
  var perp=[Math.cos(rad(p.t)),Math.sin(rad(p.t))];
  var sh1,sh2,hp1,hp2;
  if(f){var sw=p.sw*Math.cos(rad(p.tw));sh1=[neck[0]+sw*perp[0],neck[1]+sw*perp[1]];sh2=[neck[0]-sw*perp[0],neck[1]-sw*perp[1]];
   hp1=[P[0]+p.hw*perp[0],P[1]+p.hw*perp[1]];hp2=[P[0]-p.hw*perp[0],P[1]-p.hw*perp[1]]}
  else{var o=4*Math.sin(rad(p.tw));sh1=[neck[0]-o,neck[1]];sh2=[neck[0]+o,neck[1]];hp1=P;hp2=P}
  function limb(s,a,b,la,lb){var e=[s[0]+la*dv(a)[0],s[1]+la*dv(a)[1]];return[s,e,[e[0]+lb*dv(b)[0],e[1]+lb*dv(b)[1]]]}
  var A=p.a,arm1=limb(sh1,A[0],A[1],UA,FA),arm2=limb(sh2,A[2],A[3],UA,FA),
      leg1=limb(hp1,L[0],L[1],TH,SH),leg2=limb(hp2,L[2],L[3],TH,SH);
  return{p:p,P:P,neck:neck,mid:mid,head:head,arm1:arm1,arm2:arm2,leg1:leg1,leg2:leg2,sh1:sh1,sh2:sh2}}
 function pt(a){return a[0].toFixed(1)+' '+a[1].toFixed(1)}
 function line(j,col,w,op){return'<path d="M'+pt(j[0])+'L'+pt(j[1])+'L'+pt(j[2])+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" opacity="'+op+'"/>'}
 function prop(S){var p=S.p,k=p.prop,h='',P=S.P,g='#8c80b0';
  h+='<path d="M4 '+(G+1.5)+'H96" stroke="rgba(255,217,138,.35)" stroke-width="1"/>';
  if(k==='mat')h+='<rect x="6" y="'+(G+.5)+'" width="88" height="2.6" rx="1.3" fill="rgba(157,108,255,.55)"/>';
  if(k==='wall')h+='<rect x="88" y="6" width="6" height="'+(G-4)+'" fill="rgba(255,217,138,.16)" stroke="rgba(255,217,138,.5)" stroke-width=".6"/>';
  if(k==='chair'||k==='chairfront'){var sy=P[1]+2.5,sx=P[0]-9;h+='<path d="M'+(sx)+' '+sy+'H'+(sx+24)+'M'+(sx+2)+' '+sy+'V'+G+'M'+(sx+22)+' '+sy+'V'+G+'M'+(sx)+' '+(sy-20)+'V'+sy+'" stroke="'+g+'" stroke-width="2.2" fill="none" stroke-linecap="round"/>'}
  if(k==='chairend'){h+='<path d="M52 70H82M54 70V94M80 70V94" stroke="'+g+'" stroke-width="2.2" fill="none" stroke-linecap="round"/>'}
  if(k==='counter')h+='<rect x="62" y="56" width="32" height="4" rx="1.5" fill="'+g+'"/><path d="M66 60V94M90 60V94" stroke="'+g+'" stroke-width="2" opacity=".6"/>';
  if(k==='bolster')h+='<rect x="34" y="82" width="22" height="9" rx="4.5" fill="rgba(157,108,255,.5)" stroke="#FFD98A" stroke-width=".6"/>';
  if(k==='door')h+='<path d="M10 8V94M90 8V94" stroke="'+g+'" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  if(k==='step')h+='<rect x="30" y="86" width="40" height="8" rx="1.5" fill="rgba(157,108,255,.4)" stroke="#FFD98A" stroke-width=".5"/>';
  return h}
 function draw(S){var p=S.p,gold='#FFD98A',plum='#1a0a45',out='',H=S.head;
  var farC='#C9B5FF',op=.62;
  function both(j,c,o){return line(j,plum,5.2,o)+line(j,c,2.7,o)}
  out+=prop(S);
  out+=both(S.leg2,farC,op)+both(S.arm2,farC,op);
  var sp='M'+pt(S.P)+'Q'+pt(S.mid)+' '+pt(S.neck);
  out+='<path d="'+sp+'" fill="none" stroke="'+plum+'" stroke-width="6.4" stroke-linecap="round"/><path d="'+sp+'" fill="none" stroke="'+gold+'" stroke-width="3.6" stroke-linecap="round"/>';
  out+='<circle cx="'+H[0].toFixed(1)+'" cy="'+H[1].toFixed(1)+'" r="'+HR+'" fill="#2a1466" stroke="'+gold+'" stroke-width="1.5"/>';
  if(p.v==='s'){var hv=[Math.sin(rad(p.t+p.n)),-Math.cos(rad(p.t+p.n))];out+='<circle cx="'+(H[0]+2.2*Math.cos(rad(p.t+p.n))+hv[0]*0).toFixed(1)+'" cy="'+(H[1]+2.2*Math.sin(rad(p.t+p.n))).toFixed(1)+'" r=".9" fill="'+gold+'"/>'}
  out+=both(S.leg1,'#F4EAFF',1)+both(S.arm1,'#F4EAFF',1);
  [S.arm1,S.arm2,S.leg1,S.leg2].forEach(function(j,i){out+='<circle cx="'+j[1][0].toFixed(1)+'" cy="'+j[1][1].toFixed(1)+'" r="1.5" fill="'+gold+'"/>'});
  out+='<circle cx="'+S.P[0].toFixed(1)+'" cy="'+S.P[1].toFixed(1)+'" r="1.8" fill="'+gold+'"/>';
  return out}
 function svg(p){return'<svg viewBox="0 0 100 100" class="wfig" role="img" aria-label="Guide figure">'+draw(solve(p))+'</svg>'}
 function animate(el,keys,opts){opts=opts||{};var reduce=false;try{reduce=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)}catch(e){}
  var cur=0,st=0,raf=0,dead=false,hold=opts.hold||900,mv=opts.move||1400;
  function show(p){el.innerHTML='<svg viewBox="0 0 100 100" class="wfig" role="img" aria-label="Guide figure">'+draw(solve(p))+'</svg>'}
  show(keys[0]);
  if(reduce||keys.length<2)return{stop:function(){},set:function(i){show(keys[i%keys.length])}};
  var from=keys[0],to=keys[1],ph=0,t0=0;
  function ease(x){return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2}
  function step(ts){if(dead)return;if(!el.isConnected){dead=true;return}
   if(!t0)t0=ts;var e=ts-t0,tot=mv+hold;
   if(e<mv)show(mix(from,to,ease(e/mv)));else if(e<tot)show(to);else{t0=ts;cur=(cur+1)%keys.length;from=keys[cur];to=keys[(cur+1)%keys.length]}
   raf=requestAnimationFrame(step)}
  raf=requestAnimationFrame(step);
  return{stop:function(){dead=true;cancelAnimationFrame(raf)},set:function(i){show(keys[i%keys.length])}}}
 return{svg:svg,solve:solve,mix:mix,animate:animate,fill:fill}
})();
