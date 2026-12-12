/* Stellar Wellness: illustrated figure renderer for printable cards.
   Uses the same joint solver as WF (guide figure) but draws a clothed, proportioned figure in a
   vintage anatomical-plate style: ivory skin tone, fitted oat top, plum leggings, fine plum linework,
   muted gold muscle highlights and thin movement arrows. Still a stylised illustration, not medical artwork. */
WF.ill=(function(){
 var OUT='#3a2760',SKIN='#ead2b8',SKIN2='#dcbfa2',TOP='#d8cbb4',TOP2='#c9baa0',LEG='#6b5a86',LEG2='#5a4a74',HAIR='#4a3426',GOLD='#c9a24a',FAR=.9;
 function rad(d){return d*Math.PI/180}
 function f1(n){return(Math.round(n*10)/10).toString()}
 function P(a){return f1(a[0])+' '+f1(a[1])}
 function sub(a,b){return[a[0]-b[0],a[1]-b[1]]}
 function add(a,b){return[a[0]+b[0],a[1]+b[1]]}
 function mul(a,k){return[a[0]*k,a[1]*k]}
 function len(a){return Math.sqrt(a[0]*a[0]+a[1]*a[1])||1}
 function nrm(a){var l=len(a);return[a[0]/l,a[1]/l]}
 function perp(a){return[-a[1],a[0]]}
 function lerp(a,b,k){return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]}
 /* tapered limb with a gentle muscle bulge, returned as a closed path */
 function limb(a,b,ra,rb,bulge){var d=nrm(sub(b,a)),n=perp(d),N=9,L=[],R=[],i,t,r,c;
  for(i=0;i<=N;i++){t=i/N;r=ra+(rb-ra)*t+(bulge||0)*Math.sin(Math.PI*t);c=lerp(a,b,t);L.push(add(c,mul(n,r)));R.push(add(c,mul(n,-r)))}
  var pts=L.concat(R.reverse());return'M'+pts.map(P).join('L')+'Z'}
 function disc(c,r){return'M'+f1(c[0]-r)+' '+f1(c[1])+'a'+f1(r)+' '+f1(r)+' 0 1 0 '+f1(2*r)+' 0a'+f1(r)+' '+f1(r)+' 0 1 0 '+f1(-2*r)+' 0Z'}
 function part(d,fill,op,w){op=op==null?1:op;return'<path d="'+d+'" fill="none" stroke="'+OUT+'" stroke-width="'+(w||1.3)+'" stroke-linejoin="round" opacity="'+op+'"/><path d="'+d+'" fill="'+fill+'" opacity="'+op+'"/>'}
 function bez(p0,p1,p2,t){var a=lerp(p0,p1,t),b=lerp(p1,p2,t);return lerp(a,b,t)}
 /* torso polygon between hip (P) and neck, along the solver's spine curve */
 function torsoPath(S,u0,u1,front){var p=S.p,N=14,A=[],B=[],i,u,c,dv,n,wf,wb,tt;
  for(i=0;i<=N;i++){u=u0+(u1-u0)*i/N;c=bez(S.P,S.mid,S.neck,u);
   var c2=bez(S.P,S.mid,S.neck,Math.min(1,u+.04)),c1=bez(S.P,S.mid,S.neck,Math.max(0,u-.04));dv=nrm(sub(c2,c1));n=perp(dv);
   if(p.v==='f'){var w=u<.4?5.0-(u/.4)*1.2:3.8+((u-.4)/.6)*(u<.85?1.0:0)+(u>=.85?(u-.85)/.15*1.6:0);wf=w;wb=w}
   else{wb=u<.35?3.8-(u/.35)*.9:2.9+Math.min(.7,(u-.35)*1.4)-(u>.85?(u-.85)*3:0);wf=u<.35?3.4-(u/.35)*.7:2.7+Math.min(1.5,(u-.35)*3.2)-(u>.85?(u-.85)*4:0)}
   A.push(add(c,mul(n,wf)));B.push(add(c,mul(n,-wb)))}
  return'M'+A.concat(B.reverse()).map(P).join('L')+'Z'}
 function footDir(leg,v){var sh=nrm(sub(leg[2],leg[1]));return v==='f'?sh:[sh[1],-sh[0]]}
 function footPath(leg,v,sc){var ank=leg[2],fd=footDir(leg,v),n=perp(fd),L=v==='f'?3.4:6.2;
  if(v==='f'){var c=add(ank,mul(fd,1.8));return disc(c,2.3)}
  var toe=add(ank,mul(fd,L)),heel=add(ank,mul(fd,-1.4));return limb(heel,toe,1.5,1.0,.3)+disc(heel,1.5)}
 function handPath(arm,v){var d=nrm(sub(arm[2],arm[1])),c=add(arm[2],mul(d,1.5));return disc(c,1.7)+limb(arm[2],add(arm[2],mul(d,3.2)),1.2,.8,.2)}
 /* props, drawn in the same quiet palette */
 function props(S){var p=S.p,k=p.prop,h='',Pp=S.P,g='#9a8fb4';
  h+='<path d="M-200 94.8H300" stroke="#b8a77a" stroke-width=".7" stroke-linecap="round"/>';
  if(k==='mat')h+='<rect x="6" y="94" width="88" height="2.8" rx="1.4" fill="#cdbfe4" stroke="'+OUT+'" stroke-width=".6"/>';
  if(k==='wall')h+='<rect x="88" y="6" width="6" height="88" fill="#efe6d4" stroke="#b8a77a" stroke-width=".6"/>';
  if(k==='chair'||k==='chairfront'){var sy=Pp[1]+2.5,sx=Pp[0]-9;h+='<path d="M'+f1(sx)+' '+f1(sy)+'H'+f1(sx+24)+'M'+f1(sx+2)+' '+f1(sy)+'V94M'+f1(sx+22)+' '+f1(sy)+'V94M'+f1(sx)+' '+f1(sy-20)+'V'+f1(sy)+'" stroke="#8a6d55" stroke-width="2.2" fill="none" stroke-linecap="round"/>'}
  if(k==='chairend')h+='<path d="M52 70H82M54 70V94M80 70V94" stroke="#8a6d55" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  if(k==='counter')h+='<rect x="62" y="56" width="32" height="4" rx="1.5" fill="#b9a58a" stroke="'+OUT+'" stroke-width=".5"/><path d="M66 60V94M90 60V94" stroke="#b9a58a" stroke-width="2"/>';
  if(k==='bolster')h+='<rect x="34" y="82" width="22" height="9" rx="4.5" fill="#cdbfe4" stroke="'+OUT+'" stroke-width=".6"/>';
  if(k==='door')h+='<path d="M10 8V94M90 8V94" stroke="#9a8fb4" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  if(k==='step')h+='<rect x="30" y="86" width="40" height="8" rx="1.5" fill="#cdbfe4" stroke="'+OUT+'" stroke-width=".5"/>';
  return h}
 /* muted gold muscle highlights */
 function hl(S,areas){var o='',p=S.p,f=p.v==='f';if(!areas||!areas.length)return'';
  function ell(c,rx,ry,ang){return'<ellipse cx="'+f1(c[0])+'" cy="'+f1(c[1])+'" rx="'+rx+'" ry="'+ry+'" transform="rotate('+f1(ang||0)+' '+f1(c[0])+' '+f1(c[1])+')" fill="'+GOLD+'" fill-opacity=".42" stroke="none"/>'}
  function ang(a,b){return Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI}
  var sp=function(u){return bez(S.P,S.mid,S.neck,u)};
  areas.forEach(function(a){
   if(a==='upperback')o+=ell(sp(.72),f?5:3,5.2,ang(S.P,S.neck)-90);
   if(a==='lowerback')o+=ell(sp(.22),f?4.2:3,4.4,ang(S.P,S.neck)-90);
   if(a==='hips'||a==='glutes')o+=ell(S.P,4.6,4.2,0);
   if(a==='shoulders'){o+=ell(S.sh1,3.2,3.2,0);if(f)o+=ell(S.sh2,3.2,3.2,0)}
   if(a==='neck')o+=ell(lerp(S.neck,S.head,.35),2.4,3.2,ang(S.neck,S.head)-90);
   if(a==='jaw')o+=ell(add(S.head,mul(nrm(sub(S.head,S.neck)),1.8)),3.4,2,ang(S.neck,S.head)-90+(f?0:0));
   if(a==='wrists'||a==='hands'){o+=ell(S.arm1[2],2.4,2.4,0);o+=ell(S.arm2[2],2.4,2.4,0)}
   if(a==='elbows'){o+=ell(S.arm1[1],2.4,2.4,0);o+=ell(S.arm2[1],2.4,2.4,0)}
   if(a==='knees'){o+=ell(S.leg1[1],2.9,2.9,0);o+=ell(S.leg2[1],2.9,2.9,0)}
   if(a==='calves'){[S.leg1,S.leg2].forEach(function(l){o+=ell(lerp(l[1],l[2],.35),2.2,4.6,ang(l[1],l[2])-90)})}
   if(a==='ankles'){o+=ell(S.leg1[2],2.4,2.4,0);o+=ell(S.leg2[2],2.4,2.4,0)}
   if(a==='feet'){[S.leg1,S.leg2].forEach(function(l){var fd=footDir(l,p.v);o+=ell(add(l[2],mul(fd,p.v==='f'?1.8:3)),p.v==='f'?2.4:4,2,ang([0,0],fd))})}
  });return o}
 /* thin movement arrows from the start pose to the finish pose */
 function arrows(SA,SB,max){var cands=[],pairs=[['wrist',SA.arm1[2],SB.arm1[2]],['wrist2',SA.arm2[2],SB.arm2[2]],['ankle',SA.leg1[2],SB.leg1[2]],['ankle2',SA.leg2[2],SB.leg2[2]],['head',SA.head,SB.head],['hip',SA.P,SB.P],['knee',SA.leg1[1],SB.leg1[1]]],o='';
  pairs.forEach(function(q){var d=len(sub(q[2],q[1]));if(d>7)cands.push([d,q[1],q[2]])});
  cands.sort(function(a,b){return b[0]-a[0]});
  var used=[];cands.slice(0,max||2).forEach(function(c){var a=c[1],b=c[2],m=lerp(a,b,.5),n=perp(nrm(sub(b,a))),ctrl=add(m,mul(n,Math.min(7,c[0]*.22))),d2=nrm(sub(b,ctrl)),n2=perp(d2),tip=b,base=sub(b,mul(d2,3.2)),w=1.7;
   o+='<path d="M'+P(a)+'Q'+P(ctrl)+' '+P(sub(b,mul(d2,2.6)))+'" fill="none" stroke="'+GOLD+'" stroke-width="1.15" stroke-linecap="round" stroke-dasharray="2.6 1.8"/><path d="M'+P(tip)+'L'+P(add(base,mul(n2,w)))+'L'+P(add(base,mul(n2,-w)))+'Z" fill="'+GOLD+'" stroke="'+OUT+'" stroke-width=".4"/>'});
  return o}
 function figure(S){var p=S.p,f=p.v==='f',o='',skinP,i;
  function legP(l,far){var c=far?LEG2:LEG,o2='';o2+=part(limb(l[0],l[1],3.9,2.9,.7),c,far?FAR:1)+part(limb(l[1],l[2],2.9,1.7,.6),c,far?FAR:1)+part(footPath(l,p.v),far?SKIN2:SKIN,far?FAR:1,1.1);return o2}
  function armP(a,far){var sleeveEnd=lerp(a[0],a[1],.42),o2='';
   o2+=part(limb(a[1],a[2],1.9,1.35,.25),far?SKIN2:SKIN,far?FAR:1,1.1);
   o2+=part(handPath(a,p.v),far?SKIN2:SKIN,far?FAR:1,1.0);
   o2+=part(limb(a[0],a[1],2.5,1.9,.3),far?SKIN2:SKIN,far?FAR:1,1.1);
   o2+=part(limb(a[0],sleeveEnd,2.8,2.45,0)+disc(a[0],2.8),far?TOP2:TOP,far?FAR:1,1.1);return o2}
  o+=props(S);
  /* far side first */
  if(f){o+=legP(S.leg2,true)+legP(S.leg1,true);} else o+=legP(S.leg2,true);
  o+=armP(S.arm2,true);
  /* neck + torso */
  var nk=limb(S.neck,lerp(S.neck,S.head,.8),1.9,1.7,0);o+=part(nk,SKIN2,1,1.1);
  var hv=nrm(sub(S.head,S.neck)),fv=perp(hv),hd=perp(hv);
  o+=part(torsoPath(S,0,1),TOP,1,1.3);
  o+=part(torsoPath(S,0,.2),LEG,1,1.2);
  /* near legs/arms */
  if(f){o+=legP(S.leg1,false);o+=legP(S.leg2,false)} else o+=legP(S.leg1,false);
  /* re-lay waistband over thighs for a clean fitted look */
  o+='<path d="'+torsoPath(S,0,.12)+'" fill="'+LEG+'"/>';
  /* head */
  var hc=S.head,hang=Math.atan2(hv[1],hv[0])*180/Math.PI+90,bunC,hairC;
  if(f){hairC=add(hc,mul(hv,.9));bunC=add(hc,mul(hv,6.2))}
  else{hairC=add(hc,add(mul(fv,-.9),mul(hv,.6)));bunC=add(hc,add(mul(fv,-3.6),mul(hv,4)))}
  o+=part(disc(bunC,2.3),HAIR,1,1.0);
  o+='<g transform="rotate('+f1(hang)+' '+f1(hairC[0])+' '+f1(hairC[1])+')"><ellipse cx="'+f1(hairC[0])+'" cy="'+f1(hairC[1])+'" rx="4.9" ry="5.5" fill="'+HAIR+'" stroke="'+OUT+'" stroke-width="1.1"/></g>';
  var face='M'+f1(hc[0]-4.3)+' '+f1(hc[1])+'a4.3 5 0 1 0 8.6 0a4.3 5 0 1 0 -8.6 0Z';
  var fc=f?hc:add(hc,mul(fv,.9));
  o+='<g transform="rotate('+f1(hang)+' '+f1(fc[0])+' '+f1(fc[1])+')"><path d="M'+f1(fc[0]-4.2)+' '+f1(fc[1]+.4)+'a4.2 4.8 0 1 0 8.4 0a4.2 4.8 0 1 0 -8.4 0Z" fill="'+SKIN+'" stroke="'+OUT+'" stroke-width="1.1"/>'+(f?'':'<path d="M'+f1(fc[0]+3.9)+' '+f1(fc[1]+.2)+'l1.3 1.3l-1.3 .8" fill="none" stroke="'+OUT+'" stroke-width=".7" stroke-linecap="round" stroke-linejoin="round"/>')+'<path d="M'+f1(fc[0]-4.2)+' '+f1(fc[1]-.6)+'a4.2 4.4 0 0 1 8.4 0c-2-2.6-5.6-3.2-8.4 0Z" fill="'+HAIR+'"/></g>';
  o+=armP(S.arm1,false);
  return o}
 function bbox(S){var pts=[S.P,S.neck,S.head,S.arm1[0],S.arm1[1],S.arm1[2],S.arm2[1],S.arm2[2],S.leg1[1],S.leg1[2],S.leg2[1],S.leg2[2]],k=S.p.prop,mx=1e9,Mx=-1e9,my=1e9,My=-1e9;
  pts.forEach(function(q){mx=Math.min(mx,q[0]-6);Mx=Math.max(Mx,q[0]+6);my=Math.min(my,q[1]-6);My=Math.max(My,q[1]+6)});
  [S.leg1[2],S.leg2[2]].forEach(function(q){Mx=Math.max(Mx,q[0]+9);mx=Math.min(mx,q[0]-4)});
  mx=Math.min(mx,S.head[0]-8);Mx=Math.max(Mx,S.head[0]+8);my=Math.min(my,S.head[1]-12);My=Math.max(My,95.5);
  if(k==='wall'){Mx=Math.max(Mx,95);my=Math.min(my,6)}if(k==='door'){mx=Math.min(mx,9);Mx=Math.max(Mx,91);my=Math.min(my,8)}if(k==='counter'){Mx=Math.max(Mx,95);my=Math.min(my,55)}
  if(k==='chair'||k==='chairfront'){mx=Math.min(mx,S.P[0]-12);Mx=Math.max(Mx,S.P[0]+17)}
  return[mx,my,Mx,My]}
 function fit(list){var a=[1e9,1e9,-1e9,-1e9];list.forEach(function(p){var b=bbox(WF.solve(p));a[0]=Math.min(a[0],b[0]);a[1]=Math.min(a[1],b[1]);a[2]=Math.max(a[2],b[2]);a[3]=Math.max(a[3],b[3])});
  var w=a[2]-a[0],h=a[3]-a[1],s=Math.max(w,h*1.0,40),cx=(a[0]+a[2])/2,bot=a[3];
  return[cx-s/2,bot-s+Math.min(0,(s-h)/2-(s-h)/2),s]}
 function panel(p,opt){opt=opt||{};var S=WF.solve(p),vb=opt.vb||fit([p]),x=vb[0],y=vb[1],s=vb[2],cx=x+s/2,cy=y+s/2,o='<svg viewBox="'+f1(x)+' '+f1(y)+' '+f1(s)+' '+f1(s)+'" class="wc-fig" role="img" aria-label="'+(opt.alt||'Movement illustration')+'" xmlns="http://www.w3.org/2000/svg">';
  var r=s*.46;
  o+='<g fill="none" stroke="#e3d6b3" stroke-width="'+f1(s*.004)+'" opacity=".9"><circle cx="'+f1(cx)+'" cy="'+f1(cy)+'" r="'+f1(r)+'"/><circle cx="'+f1(cx)+'" cy="'+f1(cy-r/2)+'" r="'+f1(r/2)+'"/><circle cx="'+f1(cx)+'" cy="'+f1(cy+r/2)+'" r="'+f1(r/2)+'"/><circle cx="'+f1(cx-r*.43)+'" cy="'+f1(cy-r/4)+'" r="'+f1(r/2)+'"/><circle cx="'+f1(cx+r*.43)+'" cy="'+f1(cy-r/4)+'" r="'+f1(r/2)+'"/><circle cx="'+f1(cx-r*.43)+'" cy="'+f1(cy+r/4)+'" r="'+f1(r/2)+'"/><circle cx="'+f1(cx+r*.43)+'" cy="'+f1(cy+r/4)+'" r="'+f1(r/2)+'"/></g>';
  o+=figure(S);o+=hl(S,opt.areas);if(opt.from)o+=arrows(WF.solve(opt.from),S,2);o+='</svg>';return o}
 function pair(a,b,areas){var vb=fit(b?[a,b]:[a]);return[panel(a,{vb:vb,areas:areas}),b?panel(b,{vb:vb,areas:areas,from:a}):'']}
 return{panel:panel,figure:figure,pair:pair,fit:fit}
})();
