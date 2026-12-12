/* ---- hand / foot illustrations: movements that are about a hand or foot show that, not a whole body ---- */
var WH=(function(){
var OUT='#1c1040',SK='#d8c4ff',SK2='#f1e6ff',GD='#ffd98a',R=Math.PI/180;
function P(a){return a.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1)}).join(' ')}
function line(pts,w){return{pts:pts,w:w}}
function rot(x,y,a,l){return[x+Math.sin(a*R)*l,y-Math.cos(a*R)*l]}
function chain(x,y,a,segs,bend){var pts=[[x,y]],c=a;segs.forEach(function(l,i){var n=rot(pts[pts.length-1][0],pts[pts.length-1][1],c,l);pts.push(n);c+=(bend&&bend[i])||0});return pts}
function arrowHead(x,y,ang,s){s=s||12;var a=ang*R,p1=[x-Math.cos(a)*s+Math.sin(a)*s*.6,y-Math.sin(a)*s-Math.cos(a)*s*.6],p2=[x-Math.cos(a)*s-Math.sin(a)*s*.6,y-Math.sin(a)*s+Math.cos(a)*s*.6];return'<polygon points="'+P([[x,y],p1,p2])+'" fill="'+GD+'"/>'}
function arrow(x1,y1,x2,y2){var ang=Math.atan2(y2-y1,x2-x1)/R;return'<line x1="'+x1+'" y1="'+y1+'" x2="'+(x2-Math.cos(ang*R)*6)+'" y2="'+(y2-Math.sin(ang*R)*6)+'" stroke="'+GD+'" stroke-width="5" stroke-linecap="round"/>'+arrowHead(x2,y2,ang)}
function arc(cx,cy,r,a0,a1){var s=[cx+Math.cos(a0*R)*r,cy+Math.sin(a0*R)*r],e=[cx+Math.cos(a1*R)*r,cy+Math.sin(a1*R)*r],lg=Math.abs(a1-a0)>180?1:0,sw=a1>a0?1:0;var tan=a1+(a1>a0?90:-90);return'<path d="M'+s[0].toFixed(1)+','+s[1].toFixed(1)+' A'+r+','+r+' 0 '+lg+','+sw+' '+e[0].toFixed(1)+','+e[1].toFixed(1)+'" fill="none" stroke="'+GD+'" stroke-width="5" stroke-linecap="round"/>'+arrowHead(e[0],e[1],tan)}
/* shapes drawn as one merged silhouette: dark outline layer then fill layer */
function body(shapes,extra,detail){var o='',f='',dots='',LV='#cdb9ff',PF='rgba(205,185,255,.16)';shapes.forEach(function(s){var d=s.poly?('M'+P(s.pts)+'Z'):('M'+P(s.pts).replace(/ /g,' L')),sw=s.poly?6:(s.thin?5:9);
  o+='<path d="'+d+'" fill="none" stroke="'+OUT+'" stroke-width="'+(sw+6)+'" stroke-linejoin="round" stroke-linecap="round"/>';
  f+='<path d="'+d+'" fill="'+(s.poly?PF:'none')+'" stroke="'+(s.col||LV)+'" stroke-width="'+sw+'" stroke-linejoin="round" stroke-linecap="round"/>';
  if(!s.nodots)s.pts.forEach(function(q,i){dots+='<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="'+(s.poly?5.5:(i==0||i==s.pts.length-1?5.5:6.5))+'" fill="'+GD+'" stroke="'+OUT+'" stroke-width="2"/>'})});
 return o+f+(detail||'')+dots+(extra||'')}
function svg(inner,bg){return'<svg viewBox="0 0 300 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">'+(bg?'<rect width="300" height="270" rx="18" fill="#2a1a5c"/>':'')+inner+'</svg>'}
/* front of the hand */
function frontHand(k,thumbA,thumbB,back){var A=[-9,-3,3,10],bx=[127,148,169,189],by=[134,126,130,142],L=[76,86,76,60],sh=[],i;
 sh.push({poly:1,pts:[[110,152],[124,138],[148,130],[171,134],[192,146],[197,192],[178,228],[126,230],[112,202]],w:0,nodots:1});
 for(i=0;i<4;i++)sh.push(line(chain(bx[i],by[i],A[i]*k,[L[i]*.45,L[i]*.32,L[i]*.23]),24-(i==3?3:0)));
 sh.push(line(chain(113,198,thumbA,[46,38],[thumbB||0,0]),25));
 sh.push(line([[154,226],[154,270]],54));sh[sh.length-1].nodots=1;
 var det='';
 if(back){for(i=0;i<4;i++){var tp=chain(bx[i],by[i],A[i]*k,[L[i]*.45,L[i]*.32,L[i]*.23]);var e=tp[3];det+='<ellipse cx="'+e[0].toFixed(1)+'" cy="'+(e[1]+2).toFixed(1)+'" rx="7" ry="6" fill="'+SK2+'" stroke="'+OUT+'" stroke-width="2"/>';det+='<circle cx="'+bx[i]+'" cy="'+(by[i]+8)+'" r="3" fill="'+OUT+'" opacity=".5"/>'}}
 else det='';
 return det}
function frontOpen(k,ta,tb,back,arrows){var sh=[],det=frontHand(k,ta,tb,back);/* rebuild with shapes (frontHand only returns detail) */return''}
function H(k,ta,tb,back,arrows,nostub){var A=[-9,-3,3,10],bx=[127,148,169,189],by=[134,126,130,142],L=[76,86,76,60],sh=[],i;
 sh.push({poly:1,pts:[[110,152],[124,138],[148,130],[171,134],[192,146],[197,192],[178,228],[126,230],[112,202]],w:0,nodots:1});
 for(i=0;i<4;i++)sh.push(line(chain(bx[i],by[i],A[i]*k,[L[i]*.45,L[i]*.32,L[i]*.23]),24-(i==3?3:0)));
 sh.push(line(chain(113,198,ta,[46,38],[tb||0,0]),25));
 if(!nostub){sh.push(line([[150,228],[150,270]],54));sh[sh.length-1].nodots=1}
 return body(sh,arrows,frontHand(k,ta,tb,back))}
function fist(arrows){var sh=[{poly:1,pts:[[112,170],[130,126],[196,126],[204,176],[196,226],[118,230]],w:0,nodots:1}],i,bx=[132,152,172,192];
 for(i=0;i<4;i++){var fl=line([[bx[i],128],[bx[i]+2,160],[bx[i]-4,190]],9);fl.nodots=1;sh.push(fl)}
 var th=line([[108,200],[138,206],[178,196],[198,186]],9);th.col='#fff0c8';sh.push(th);
 sh.push(line([[150,230],[150,270]],54));sh[sh.length-1].nodots=1;
 return body(sh,arrows,'')}
/* side view of hand and forearm */
function side(theta,arrows,pal){var px=130,py=165,sh=[line([[20,py],[px,py]],46)],a=(theta)*R,hx=px+Math.cos(a)*62,hy=py+Math.sin(a)*62,fx=hx+Math.cos(a)*62,fy=hy+Math.sin(a)*62;
 sh.push(line([[px,py],[hx,hy]],44));sh.push(line([[hx,hy],[fx,fy]],26));
 var th=[hx-Math.sin(a)*18,hy+Math.cos(a)*18];sh.push(line([th,[th[0]+Math.cos(a-.5)*38,th[1]+Math.sin(a-.5)*38]],18));
 return body(sh,arrows,'<circle cx="'+px+'" cy="'+py+'" r="5" fill="'+GD+'"/>')}
function prayer(low,arrows){var sh=[],y=low?150:100,i;
 [-1,1].forEach(function(s){var x=150+s*20;sh.push(line([[x,y+70],[x,y]],34));sh.push(line([[x,y],[x,y-52]],30));
  var ex=low?150+s*110:150+s*60,ey=low?y+80:y+150;sh.push(line([[x,y+70],[ex,ey]],38))});
 return body(sh,arrows,'<line x1="150" y1="'+(y-66)+'" x2="150" y2="'+(y+66)+'" stroke="'+OUT+'" stroke-width="3"/>')}
function forearm(x0,arrows){var sh=[line([[70,150],[270,150]],52),{poly:1,pts:[[10,122],[84,126],[84,178],[10,182]],w:14}];
 var th=line([[x0,66],[x0+8,126]],24);th.fill=SK2;sh.push(th);
 return body(sh,arrows,'<line x1="14" y1="150" x2="64" y2="150" stroke="'+OUT+'" stroke-width="2.5" opacity=".4"/>')}
/* feet */
function foot(kind,arrows){var sh=[{poly:1,pts:[[136,252],[116,206],[110,156],[124,126],[190,128],[200,168],[188,214],[172,252]],w:0,nodots:kind==='curl'?1:0}],i;
 var tx=kind==='spread'?[100,138,174,208,234]:[128,152,174,192,206],ty=kind==='spread'?[112,88,86,100,122]:[104,98,104,118,138],bx=[132,152,168,182,194],by=[132,130,132,136,142];
 if(kind==='curl'){tx=[134,154,172,188,200];ty=[146,144,148,158,168]}
 for(i=0;i<5;i++){var tl=line([[bx[i],by[i]],[tx[i],ty[i]]],9);if(kind==='curl')tl.nodots=1;sh.push(tl)}
 return body(sh,arrows,'')}
function ballFoot(bx,arrows){var sh=[line([[70,150],[220,162]],38),line([[84,150],[76,30]],40)];
 var ball='<circle cx="'+bx+'" cy="212" r="27" fill="'+GD+'" stroke="'+OUT+'" stroke-width="4"/><path d="M'+(bx-20)+',204 Q'+bx+',216 '+(bx+20)+',204" fill="none" stroke="'+OUT+'" stroke-width="2.5" opacity=".4"/><line x1="20" y1="240" x2="280" y2="240" stroke="#8a74b8" stroke-width="3"/>';
 return body(sh,arrows)+ball}
function ankle(theta,letters,arrows){var px=130,py=110,a=theta*R,fx=px+Math.cos(a)*92,fy=py+Math.sin(a)*92,sh=[line([[16,py],[px,py]],42),line([[px,py],[fx,fy]],34)];
 var det='<circle cx="'+px+'" cy="'+py+'" r="5" fill="'+GD+'"/>';
 if(letters)det+='<text x="'+(fx+14)+'" y="'+(fy+34)+'" font-family="Georgia,serif" font-size="30" fill="'+GD+'" opacity=".9">A·B·C</text>';
 return body(sh,arrows,det)}
function towel(tilt,arrows){var a=tilt*R,hx=150,hy=170,tx=hx+Math.sin(a)*76,ty=hy-Math.cos(a)*76,sh=[line([[20,hy],[hx,hy]],42),line([[hx,hy],[tx,ty]],34)];
 var hand=[34,224-(tilt<0?18:0)],t='<path d="M'+(tx+10)+','+(ty+8)+' Q'+(tx+22)+','+(ty+80)+' '+hand[0]+','+hand[1]+'" fill="none" stroke="#f5f0ff" stroke-width="9" stroke-linecap="round"/><circle cx="'+hand[0]+'" cy="'+hand[1]+'" r="20" fill="'+SK+'" stroke="'+OUT+'" stroke-width="4"/>';
 return body(sh,arrows)+t}

function G(inner,t){return'<g transform="'+t+'">'+inner+'</g>'}
function band(x1,y1,x2,y2,hw){var a=Math.atan2(y2-y1,x2-x1),nx=-Math.sin(a)*hw,ny=Math.cos(a)*hw;return{poly:1,pts:[[x1+nx,y1+ny],[x2+nx,y2+ny],[x2-nx,y2-ny],[x1-nx,y1-ny]],w:0,nodots:1}}
function pointRot(x,y,deg){var a=deg*R;return[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]}
function wristCircle(deg,rev){var h=G(H(.5,-48,8,0,'',1)+body([line([[150,226],[150,300]],54)],''),'rotate('+deg+' 150 236)');
 return body([band(150,226,150,290,22)],'')+h+arc(150,236,128,rev?-65:-115,rev?-115:-65)}
function prayerHands(low){var s0=.82,ty=low?64:-8,wy=s0*228+ty,A=H(.06,-6,3,0,'',1),s='',tx=148-112*s0;
 s+=G(A,'matrix('+s0+' 0 0 '+s0+' '+(152-112*s0)+' '+ty+')')+G(A,'matrix('+(-s0)+' 0 0 '+s0+' '+(148+112*s0)+' '+ty+')');
 var wx=[152+(150-112)*s0,148-(150-112)*s0],fa=low?[[270,wy+10],[30,wy+10]]:[[240,268],[60,268]];
 var fs=[line([[wx[0],wy],fa[0]],9),line([[wx[1],wy],fa[1]],9)];
 return body(fs,'')+s+(low?arrow(150,16,150,50):'')}
function handLeft(wx,wy,deg,sc){return G(H(.45,-58,8,0,'',1),'translate('+wx+' '+wy+') rotate('+deg+') scale('+(sc||.6)+') translate(-150 -228)')}
function foreRel(x0,arr){var s=body([band(132,150,278,150,19)],'')+handLeft(132,150,-90,.58);
 var th=line([[x0,62],[x0+4,128]],10);th.col='#fff0c8';s+=body([th],arr);return s}
function scrub(deg,arr){var s=body([band(136,170,278,170,19)],'')+handLeft(136,170,deg,.58);return s+arr}
var FOOT=[[-14,-6],[14,-8],[60,22],[88,34],[102,46],[96,56],[68,56],[30,50],[-4,54],[-16,40]];
function footL(){var t=line([[68,52],[100,50]],8);return body([{poly:1,pts:FOOT,w:0,nodots:1},t],'')+'<circle cx="0" cy="0" r="6.5" fill="'+GD+'" stroke="'+OUT+'" stroke-width="2"/>'}
function seated(r,extra){return body([{poly:1,pts:[[10,106],[126,112],[130,148],[10,154]],w:0,nodots:1}],'')+G(footL(),'translate(130 130) rotate('+r+')')+(extra||'')}
function standFoot(bx,rotA,arr){var gy=bx?188:222,ay=gy-56;var leg=body([{poly:1,pts:[[80,8],[120,8],[114,ay],[86,ay]],w:0,nodots:1}],'');
 var f=G(leg+G(footL(),'translate(100 '+ay+')'),rotA?'translate(46 0) rotate('+rotA+' 188 '+(ay+50)+')':'');
 var ball=bx?'<circle cx="'+bx+'" cy="'+(gy+26)+'" r="26" fill="'+GD+'" stroke="'+OUT+'" stroke-width="4"/><path d="M'+(bx-18)+','+(gy+18)+' Q'+bx+','+(gy+28)+' '+(bx+18)+','+(gy+18)+'" fill="none" stroke="'+OUT+'" stroke-width="2.5" opacity=".4"/>':'';
 return '<line x1="20" y1="'+(gy+(bx?52:3))+'" x2="280" y2="'+(gy+(bx?52:3))+'" stroke="#8a74b8" stroke-width="3"/>'+f+ball+(arr||'')}
function legsUp(breath){var chair=[{poly:1,pts:[[168,166],[280,166],[280,182],[168,182]],w:0,nodots:1},line([[176,182],[176,236]],9),line([[272,182],[272,236]],9),line([[276,166],[276,84]],9)];chair.forEach(function(c){c.nodots=1;c.col=c.col||'#9d86d9'});
 var s='<line x1="14" y1="236" x2="286" y2="236" stroke="#8a74b8" stroke-width="3"/>'+body(chair,'');
 var pil=body([{poly:1,pts:[[10,214],[58,214],[58,236],[10,236]],w:0,nodots:1}],'');pil=pil.replace(/#cdb9ff/g,'#9d86d9');
 var per=[line([[62,222],[140,222]],9),line([[140,222],[178,150]],9),line([[178,150],[262,158]],9),line([[262,158],[276,138]],9)];
 var head='<circle cx="38" cy="198" r="17" fill="#f1e6ff" stroke="'+OUT+'" stroke-width="3"/>';
 var d='<circle cx="42" cy="196" r="1.5" fill="'+OUT+'"/>';
 return s+pil+body(per,breath?arrow(102,212,102,176)+arrow(122,176,122,212):'')+head+d}
function stand(up,arrows){var gy=240,sh,g='<line x1="20" y1="'+gy+'" x2="280" y2="'+gy+'" stroke="#8a74b8" stroke-width="3"/>';
 if(!up)sh=[line([[120,20],[120,216]],40),line([[120,222],[215,222]],30)];
 else sh=[line([[120,20],[132,170]],40),line([[136,176],[212,222]],30)];
 return g+body(sh,arrows)}
var F={
 legsup:function(){return legsUp(0)},legsbreath:function(){return legsUp(1)},
 footflat:function(){return standFoot(0,0,'')},
 heelup:function(){return standFoot(0,-28,arrow(36,190,36,140))},
 open:function(){var c=function(x,y,a){return arrow(x,y,x+Math.sin(a*R)*30,y-Math.cos(a*R)*30)};return H(2.4,-62,12,0,c(104,92,-30)+c(196,96,30))},
 fist:function(){return fist(arrow(70,150,106,150)+arrow(230,150,196,150))},
 relaxed:function(){return H(.7,-34,0,0,'')},
 back:function(){return H(1.1,-46,6,1,'')},
 thumbtuck:function(){return H(.9,58,-22,0,arc(120,196,34,200,300).replace(/stroke-width="5"/,'stroke-width="5"'))},
 thumbwide:function(){return H(.9,-84,10,0,arrow(100,206,52,196))},
 wristneutral:function(){return side(0,'')},
 wcL:function(){return wristCircle(-26,0)},wcR:function(){return wristCircle(26,1)},scrubN:function(){return scrub(-90,'')},scrubE:function(){return scrub(-50,arrow(40,70,62,108))},
 wristflex:function(){return side(42,arc(130,165,92,-4,40))},
 wristext:function(){return side(-42,arc(130,165,92,4,-40))},
 fingerpull:function(){return side(-55,arrow(220,60,196,100))},
 prayer:function(){return prayerHands(0)},
 prayerlow:function(){return prayerHands(1)},
 forearm1:function(){return foreRel(120,arrow(226,100,226,128))},
 forearm2:function(){return foreRel(220,arrow(140,214,236,214))},
 toespread:function(){return foot('spread',arrow(70,100,40,84)+arrow(236,70,262,54))},
 toecurl:function(){return foot('curl',arrow(150,178,150,214)+arrow(188,168,200,198))},
 ball1:function(){return standFoot(132,0,arrow(110,276,160,276))},
 ball2:function(){return standFoot(176,0,arrow(190,276,140,276))},
 flex:function(){return seated(-125,arc(130,130,78,-160,-100))},
 point:function(){return seated(-40,arc(130,130,78,-70,-10))},
 abc:function(){var t=pointRot(98,48,-45);return seated(-45,'<text x="'+(130+t[0]+16)+'" y="'+(130+t[1]+6)+'" font-family="Georgia,serif" font-size="28" fill="'+GD+'">A B C</text>')},
 towel1:function(){var tip=pointRot(98,48,-100);return seated(-100,'<path d="M'+(130+tip[0])+','+(130+tip[1])+' Q'+(100)+',190 44,236" fill="none" stroke="#f5f0ff" stroke-width="8" stroke-linecap="round"/><circle cx="40" cy="238" r="18" fill="#d8c4ff" stroke="'+OUT+'" stroke-width="4"/>')},
 towel2:function(){var tip=pointRot(98,48,-125);return seated(-125,'<path d="M'+(130+tip[0])+','+(130+tip[1])+' Q'+(92)+',170 40,222" fill="none" stroke="#f5f0ff" stroke-width="8" stroke-linecap="round"/><circle cx="36" cy="224" r="18" fill="#d8c4ff" stroke="'+OUT+'" stroke-width="4"/>'+arrow(70,262,30,262))},
};
var M={handopen:['open','fist'],fingerext:['open','fist'],softgrip:['open','fist'],thumbopen:['thumbtuck','thumbwide'],wristcircle:['wcL','wcR'],scrubstretch:['scrubN','scrubE'],handrecover:['open','back'],prayerstretch:['prayer','prayerlow'],forearmrelease:['forearm1','forearm2'],toespread:['toespread','toecurl'],ballroll:['ball1','ball2'],ankleabc:['point','abc'],towelcalf:['towel1','towel2'],footmob:['point','flex'],anklemob:['flex','point'],heelraise:['footflat','heelup'],legschair:['legsup','legsbreath']};
var CAP={legschair:['Calves resting on the chair','Breathe slowly into the belly'],heelraise:['Heels down','Rise onto the toes'],toespread:['Spread the toes wide','Curl them under'],toecurl:0,ballroll:['Roll the foot forward','Roll it back'],ankleabc:['Point the toes','Trace each letter'],towelcalf:['Loop the towel','Ease the toes toward you'],footmob:['Point the toes','Flex the toes'],anklemob:['Flex the toes','Point the toes'],handrecover:['Palm side','Back of the hand'],scrubstretch:['Wrist neutral','Gently draw fingers back'],forearmrelease:['Thumb at the wrist','Stroke toward the elbow'],prayerstretch:['Palms together','Lower the hands slowly'],thumbopen:['Thumb tucked in','Thumb stretched wide'],wristcircle:['Tilt toward the thumb','Tilt toward the pinky']};
return{has:function(id){return!!M[id]},keys:function(id){return M[id]},svg:function(k,pr){var s=svg(F[k](),0);if(pr)s=s.replace(/rgba\(205,185,255,\.16\)/g,'#ece4ff').replace(/#f5f0ff/g,'#a99be0').replace(/#ffd98a/gi,'#e0a022').replace(/#fff0c8/g,'#ffe2a0').replace(/#f1e6ff/g,'#ffffff');return s},
 cap:function(id,i){var m=window.WM&&WM[id];return(CAP[id]&&CAP[id][i])||(m&&m.cap&&(m.cap[i]||m.cap[0]))||''},
 animate:function(el,id){var ks=M[id],t=null,on=0,n=0;el.innerHTML='<div class="wh-st"><div class="wh-f on">'+WH.svg(ks[0])+'</div><div class="wh-f">'+WH.svg(ks[1])+'</div></div>';
  var fs=el.querySelectorAll('.wh-f'),cap=el.parentNode&&el.parentNode.querySelector('.w-cap');if(cap)cap.textContent=WH.cap(id,0);
  t=setInterval(function(){if(!el.isConnected){clearInterval(t);return}on=1-on;fs[0].classList.toggle('on',on===0);fs[1].classList.toggle('on',on===1);if(cap)cap.textContent=WH.cap(id,on)},1700);
  return{stop:function(){clearInterval(t)}}}}
})();
