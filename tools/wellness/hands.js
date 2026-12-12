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
 sh.push({poly:1,pts:[[112,140],[198,148],[194,232],[118,234],[106,196]],w:22});
 for(i=0;i<4;i++)sh.push(line(chain(bx[i],by[i],A[i]*k,[L[i]*.45,L[i]*.32,L[i]*.23]),24-(i==3?3:0)));
 sh.push(line(chain(113,198,thumbA,[46,38],[thumbB||0,0]),25));
 sh.push(line([[154,226],[154,270]],54));sh[sh.length-1].nodots=1;
 var det='';
 if(back){for(i=0;i<4;i++){var tp=chain(bx[i],by[i],A[i]*k,[L[i]*.45,L[i]*.32,L[i]*.23]);var e=tp[3];det+='<ellipse cx="'+e[0].toFixed(1)+'" cy="'+(e[1]+2).toFixed(1)+'" rx="7" ry="6" fill="'+SK2+'" stroke="'+OUT+'" stroke-width="2"/>';det+='<circle cx="'+bx[i]+'" cy="'+(by[i]+8)+'" r="3" fill="'+OUT+'" opacity=".5"/>'}}
 else det='';
 return det}
function frontOpen(k,ta,tb,back,arrows){var sh=[],det=frontHand(k,ta,tb,back);/* rebuild with shapes (frontHand only returns detail) */return''}
function H(k,ta,tb,back,arrows){var A=[-9,-3,3,10],bx=[127,148,169,189],by=[134,126,130,142],L=[76,86,76,60],sh=[],i;
 sh.push({poly:1,pts:[[112,140],[198,148],[194,232],[118,234],[106,196]],w:22});
 for(i=0;i<4;i++)sh.push(line(chain(bx[i],by[i],A[i]*k,[L[i]*.45,L[i]*.32,L[i]*.23]),24-(i==3?3:0)));
 sh.push(line(chain(113,198,ta,[46,38],[tb||0,0]),25));
 sh.push(line([[150,228],[150,270]],54));sh[sh.length-1].nodots=1;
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
function stand(up,arrows){var gy=240,sh,g='<line x1="20" y1="'+gy+'" x2="280" y2="'+gy+'" stroke="#8a74b8" stroke-width="3"/>';
 if(!up)sh=[line([[120,20],[120,216]],40),line([[120,222],[215,222]],30)];
 else sh=[line([[120,20],[132,170]],40),line([[136,176],[212,222]],30)];
 return g+body(sh,arrows)}
var F={
 footflat:function(){return stand(0,'')},
 heelup:function(){return stand(1,arrow(60,200,60,140))},
 open:function(){var c=function(x,y,a){return arrow(x,y,x+Math.sin(a*R)*30,y-Math.cos(a*R)*30)};return H(2.4,-62,12,0,c(104,92,-30)+c(196,96,30))},
 fist:function(){return fist(arrow(70,150,106,150)+arrow(230,150,196,150))},
 relaxed:function(){return H(.7,-34,0,0,'')},
 back:function(){return H(1.1,-46,6,1,'')},
 thumbtuck:function(){return H(.9,58,-22,0,arc(120,196,34,200,300).replace(/stroke-width="5"/,'stroke-width="5"'))},
 thumbwide:function(){return H(.9,-84,10,0,arrow(100,206,52,196))},
 wristneutral:function(){return side(0,'')},
 wristflex:function(){return side(42,arc(130,165,92,-4,40))},
 wristext:function(){return side(-42,arc(130,165,92,4,-40))},
 fingerpull:function(){return side(-55,arrow(220,60,196,100))},
 prayer:function(){return prayer(0,'')},
 prayerlow:function(){return prayer(1,arrow(150,40,150,84))},
 forearm1:function(){return forearm(96,'')},
 forearm2:function(){return forearm(196,arrow(110,222,214,222))},
 toespread:function(){return foot('spread',arrow(70,100,40,84)+arrow(236,70,262,54))},
 toecurl:function(){return foot('curl',arrow(150,178,150,214)+arrow(188,168,200,198))},
 ball1:function(){return ballFoot(116,arrow(160,268,208,268))},
 ball2:function(){return ballFoot(200,arrow(160,268,112,268))},
 flex:function(){return ankle(122,0,arc(130,110,70,38,124))},
 point:function(){return ankle(38,0,arc(130,110,70,124,38))},
 abc:function(){return ankle(70,1,'')},
 towel1:function(){return towel(14,'')},
 towel2:function(){return towel(-14,arrow(60,196,30,196))}
};
var M={handopen:['open','fist'],fingerext:['open','fist'],softgrip:['open','fist'],thumbopen:['thumbtuck','thumbwide'],wristcircle:['wristflex','wristext'],scrubstretch:['wristneutral','fingerpull'],handrecover:['open','back'],prayerstretch:['prayer','prayerlow'],forearmrelease:['forearm1','forearm2'],toespread:['toespread','toecurl'],ballroll:['ball1','ball2'],ankleabc:['point','abc'],towelcalf:['towel1','towel2'],footmob:['point','flex'],anklemob:['flex','point'],heelraise:['footflat','heelup']};
var CAP={heelraise:['Heels down','Rise onto the toes'],toespread:['Spread the toes wide','Curl them under'],toecurl:0,ballroll:['Roll the foot forward','Roll it back'],ankleabc:['Point the toes','Trace each letter'],towelcalf:['Loop the towel','Ease the toes toward you'],footmob:['Point the toes','Flex the toes'],anklemob:['Flex the toes','Point the toes'],handrecover:['Palm side','Back of the hand'],scrubstretch:['Wrist neutral','Gently draw fingers back'],forearmrelease:['Thumb at the wrist','Stroke toward the elbow'],prayerstretch:['Palms together','Lower the hands slowly'],thumbopen:['Thumb tucked in','Thumb stretched wide'],wristcircle:['Bend the wrist down','Bend it back']};
return{has:function(id){return!!M[id]},keys:function(id){return M[id]},svg:function(k,bg){return svg(F[k](),bg)},
 cap:function(id,i){var m=window.WM&&WM[id];return(CAP[id]&&CAP[id][i])||(m&&m.cap&&(m.cap[i]||m.cap[0]))||''},
 animate:function(el,id){var ks=M[id],t=null,on=0,n=0;el.innerHTML='<div class="wh-st"><div class="wh-f on">'+WH.svg(ks[0])+'</div><div class="wh-f">'+WH.svg(ks[1])+'</div></div>';
  var fs=el.querySelectorAll('.wh-f'),cap=el.parentNode&&el.parentNode.querySelector('.w-cap');if(cap)cap.textContent=WH.cap(id,0);
  t=setInterval(function(){if(!el.isConnected){clearInterval(t);return}on=1-on;fs[0].classList.toggle('on',on===0);fs[1].classList.toggle('on',on===1);if(cap)cap.textContent=WH.cap(id,on)},1700);
  return{stop:function(){clearInterval(t)}}}}
})();
