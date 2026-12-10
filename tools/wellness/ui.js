/* Stellar Wellness UI. Everything here works offline; nothing is sent anywhere. Journal data stays in this browser. */
var WS={cat:'yoga',sub:'before',open:{},fil:{time:0,when:'',pr:'',pos:'',area:'',eq:0,seat:0},ro:null,P:null,anims:[],snd:false,ph:'',orb:null,au:null};
function wEsc(s){return (typeof esc==='function')?esc(String(s==null?'':s)):String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function wToday(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function wLoad(){try{return JSON.parse(localStorage.getItem('stellar_well')||'{}')}catch(e){return{}}}
function wSave(o){try{localStorage.setItem('stellar_well',JSON.stringify(o));return true}catch(e){return false}}
function wDay(o,d){o.days=o.days||{};return o.days[d]=o.days[d]||{r:[],e:0,t:[],w:0,rest:0}}
var WTABS=[['practice','Practice'],['routines','Routines'],['body','Body Map'],['ergo','Ergonomics'],['breathe','Breathe'],['today','Today'],['journal','Journal'],['about','Sources']];
function wSeatable(m){return m.pos==='seat'||/seated|chair/i.test(m.mod)}
function wRoSecs(r){var n=r[5].length,per=Math.round(r[2]*60/n/5)*5;return Math.max(20,Math.min(180,per))}
function wRoById(id){for(var i=0;i<WR.length;i++)if(WR[i][0]===id)return WR[i];return null}
function wRoTags(r){var pr={},ar={},pos='',eq=true,seat=true,floor=false;
 r[5].forEach(function(id){var m=WM[id];m.pr.forEach(function(p){pr[p]=1});m.ar.forEach(function(a){ar[a]=1});if(m.pos==='floor')floor=true;if(m.eq!=='none')eq=false;if(!wSeatable(m))seat=false});
 return{pr:pr,ar:ar,floor:floor,eq:eq,seat:seat}}
function wStart(cat){return cat}
function wWhen(c){return c==='b'?'Before cleaning':c==='d'?'During cleaning':c==='a'?'After cleaning':'Rest day or recovery'}
/* figures */
function wFigs(root){WS.anims.forEach(function(a){try{a.stop()}catch(e){}});WS.anims=[];
 (root||document).querySelectorAll('.w-fig').forEach(function(el){var m=WM[el.getAttribute('data-m')];if(!m)return;
  var keys=m.f.map(function(k){return WP[k]});el.innerHTML='';WS.anims.push(WF.animate(el,keys,{hold:1100,move:1600}));
  var cap=el.parentNode.querySelector('.w-cap');if(cap)cap.textContent=m.cap[0]})}
/* movement detail */
function wMove(id,mini){var m=WM[id];if(!m)return'';var cat=m.c;
 var src=(WSRCBY[cat]||[]).map(function(i){return'<a href="'+WSRC[i][1]+'" target="_blank" rel="noopener">'+wEsc(WSRC[i][0])+'</a>'}).join('');
 var h='<div class="w-mv"><div class="w-figwrap"><div class="w-fig" data-m="'+id+'"></div><div class="w-cap"></div></div>';
 h+='<p class="w-meta"><b>'+wEsc(m.dose)+'</b> · '+(m.pos==='floor'?'Floor':m.pos==='seat'?'Seated':'Standing')+' · '+(m.eq==='none'?'No equipment':m.eq==='chair'?'Sturdy chair':m.eq==='wall'?'Wall or counter':m.eq==='band'?'Light resistance band':'Mat or towel')+'</p>';
 h+='<h4>Step by step</h4><ol>'+m.st.map(function(s){return'<li>'+wEsc(s)+'</li>'}).join('')+'</ol>';
 h+='<h4>Breathing</h4><p>'+wEsc(m.br)+'</p><h4>Muscles and joints</h4><p>'+wEsc(m.mu)+'</p><h4>How it relates to the work</h4><p>'+wEsc(m.why)+'</p>';
 h+='<h4>Modifications and alternatives</h4><p>'+wEsc(m.mod)+'</p><h4>Safety</h4><p>'+wEsc(m.sf)+' Stop if you feel pain, dizziness, numbness or tingling.</p>';
 h+='<h4>Potential benefit</h4><p>'+wEsc(m.ben)+'</p>';
 if(m.orig)h+='<h4>Where it comes from</h4><p>'+wEsc(m.orig)+'</p>';
 h+='<p class="w-src">'+src+'</p><p class="w-btns"><button class="w-b" data-print="'+id+'">Print card</button></p></div>';return h}
function wRow(id,key){var m=WM[id],k=(key||'')+id,open=WS.open[k];
 return'<div class="w-item'+(open?' on':'')+'"><button class="w-row" data-k="'+k+'" data-id="'+id+'" aria-expanded="'+(open?'true':'false')+'"><span>'+wEsc(m.n)+'</span><i>'+wEsc(m.dose)+'</i></button>'+(open?'<div class="w-det">'+wMove(id)+'</div>':'')+'</div>'}
function wRoCard(rid){var r=wRoById(rid);if(!r)return'';return'<button class="w-ro" data-ro="'+r[0]+'"><b>'+wEsc(r[1])+'</b><span>'+r[2]+' min · '+wEsc(r[4])+'</span></button>'}
/* shell */
function wellPage(tab,arg){tab=tab||'practice';
 if(tab==='play'){return wPlay(arg)}
 var nav=WTABS.map(function(t){return'<a class="w-tab'+(t[0]===tab?' on':'')+'" href="#wellness/'+t[0]+'">'+t[1]+'</a>'}).join('');
 app.innerHTML='<div class="wrap w-wrap"><div class="hero2 w-hero"><div class="rn">THE STELLAR ALMANAC</div><h1>Stellar Wellness</h1><p class="t">Mind, Body &amp; Magick</p><p class="d">Care for the body that cares for everything else. Gentle movement, rest and ergonomics for people who spend their days caring for other people’s homes.</p></div>'+
 '<nav class="w-tabs" aria-label="Stellar Wellness sections">'+nav+'</nav><div id="wbody"></div>'+
 '<p class="w-note"><b>General wellness education only.</b> Stellar Wellness is not medical advice, diagnosis, treatment or physical therapy, and StellarClean does not provide licensed medical or physical therapy services. These routines and illustrations have not yet been reviewed by a licensed physical therapist or qualified movement instructor. Please check with a clinician before starting if you have an injury, pain, a medical condition or are pregnant, and stop if you feel pain, dizziness, numbness or tingling.</p>'+
 '<p class="w-foot">Part of The Stellar Almanac by StellarClean Housekeeping · Ascend Beyond Clean · 517-201-2027 · StellarCleanMI.com · Bonded &amp; Insured</p></div>';
 var fn={practice:wPractice,routines:wRoutines,body:wBody,ergo:wErgo,breathe:wBreathe,today:wTodayTab,journal:wJournal,about:wAbout}[tab]||wPractice;
 fn(arg);try{window.scrollTo(0,0)}catch(e){}}
function wWire(root){
 (root||document).querySelectorAll('.w-row').forEach(function(b){b.onclick=function(){var k=b.getAttribute('data-k'),id=b.getAttribute('data-id'),it=b.parentNode;
  WS.open[k]=!WS.open[k];var d=it.querySelector('.w-det');
  if(WS.open[k]){it.classList.add('on');b.setAttribute('aria-expanded','true');if(!d){d=document.createElement('div');d.className='w-det';d.innerHTML=wMove(id);it.appendChild(d)}wFigs(d);wWire(d)}
  else{it.classList.remove('on');b.setAttribute('aria-expanded','false');if(d)d.remove()}}});
 (root||document).querySelectorAll('[data-print]').forEach(function(b){b.onclick=function(){wPrint([b.getAttribute('data-print')],'')}});
 (root||document).querySelectorAll('[data-ro]').forEach(function(b){b.onclick=function(){WS.ro=b.getAttribute('data-ro');location.hash='#wellness/routines/'+WS.ro}});
 (root||document).querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){location.hash=b.getAttribute('data-go')}})}
/* practice */
var WCOL={yoga:['morn','btwyoga','hipsy','shoulders','groundflow','moonlight','sunday','rise'],taichi:['ground','houses','stillness','center','celestial','release','tai20'],strength:['built','core','strongscrub','align','foundation','tall','stability','strength10'],reset:['pre','bath','houses','unwind','wrist2','neck2','feet5','stand5'],recovery:['leave','moon','chaos','recroom','lunar','still','sunday','restday']};
var WORIG={yoga:'Yoga is a mind and body practice with historical origins in ancient Indian philosophy, and classical yoga includes spiritual and ethical teachings. Here we share only the gentle physical postures and breathing as general movement education, with respect for where they come from. Research reviews suggest yoga may help with some kinds of back pain and with stress, and results are modest and varied.',
 taichi:'Tai chi began in China as a martial art and is now widely practiced for health. Qigong is a family of Chinese breathing and movement practices developed over a very long time, and tai chi done for health is considered a form of it. Traditional ideas such as qi are part of those traditions; here we offer the gentle movements as general education, and research suggests tai chi may help balance in some groups.',
 strength:'Pilates was developed by Joseph Pilates in the early 20th century and was originally called Contrology. This section pairs Pilates-style control and breathing with simple functional strength. Public health guidance, for example from the NHS, recommends muscle-strengthening activity on at least two days a week for adults, and nothing here needs to be done every day.',
 reset:'Ergonomics is the science of fitting the job to the worker. Agencies such as NIOSH and OSHA identify force, repetition, awkward postures and long static positions as risk factors for work-related musculoskeletal problems. Short movement breaks can feel good, but they do not replace sensible workloads, good tools and rest, and no stretch can promise to prevent injury.',
 recovery:'Rest is part of the work. These practices are for winding down after a physical day: slow breathing, easy stretching and quiet. They are for comfort and relaxation, not treatment, and nothing here claims to heal, detoxify or treat any condition.'};
function wPractice(){var c=WS.cat,C=WCATS.filter(function(x){return x.k===c})[0],b=$('#wbody');
 var h='<div class="w-cats">'+WCATS.map(function(x){return'<button class="w-cat'+(x.k===c?' on':'')+'" data-c="'+x.k+'"><i>'+x.ic+'</i><b>'+x.n+'</b><span>'+x.s+'</span></button>'}).join('')+'</div>';
 h+='<div class="w-panel"><p class="w-d">'+wEsc(C.d)+'</p><details class="w-or"><summary>Origins and respect</summary><p>'+wEsc(WORIG[c])+'</p></details>';
 h+='<h3>Guided routines</h3><div class="w-ros">'+WCOL[c].map(wRoCard).join('')+'</div>';
 var list=Object.keys(WM).filter(function(k){return C.test(WM[k])});
 if(c==='reset'){
  h+='<div class="w-sub">'+[['before','Before'],['during','During'],['after','After']].map(function(s){return'<button class="w-chip'+(WS.sub===s[0]?' on':'')+'" data-s="'+s[0]+'">'+s[1]+' cleaning</button>'}).join('')+'</div>';
  var L=WS.sub==='before'?WBEFORE:WS.sub==='during'?WDURING:WAFTER;
  h+='<p class="w-d">'+(WS.sub==='before'?'The Pre-Clean Warm-Up, about 5 to 7 minutes. Gentle movement helps the body shift from rest into physical work, and it can simply feel better.':WS.sub==='during'?'The Mid-Clean Reset, 1 to 3 minutes. Quick breaks between rooms or after a repetitive task.':'The Housekeeper’s Unwind, about 8 to 12 minutes. Seated and standing alternatives are listed in each movement.')+'</p>';
  h+=L.map(function(i){return wRow(i,'r'+WS.sub)}).join('')+'<p class="w-d"><button class="w-b" data-go="#wellness/ergo">See ergonomics, hands, knees and feet</button></p>'}
 else{h+='<h3>Movements</h3>'+list.map(function(i){return wRow(i,'c')}).join('')}
 if(c==='recovery')h+=wEdu();
 h+='<p class="w-btns"><button class="w-b" data-printcat="1">Print all '+(c==='reset'?'reset':'these')+' cards</button></p></div>';
 b.innerHTML=h;
 b.querySelectorAll('.w-cat').forEach(function(x){x.onclick=function(){WS.cat=x.getAttribute('data-c');wPractice()}});
 b.querySelectorAll('[data-s]').forEach(function(x){x.onclick=function(){WS.sub=x.getAttribute('data-s');wPractice()}});
 b.querySelectorAll('[data-printcat]').forEach(function(x){x.onclick=function(){wPrint(c==='reset'?(WS.sub==='before'?WBEFORE:WS.sub==='during'?WDURING:WAFTER):list,C.n)}});
 wWire(b);wFigs(b);wSoundUI(b)}
function wEdu(){return'<h3>Sleep, hydration and rest</h3><div class="w-edu"><p><b>Sleep.</b> A regular wind-down and a consistent bedtime can make sleep easier for many people. Dim the lights, put down the phone, and use a slow breathing practice. If sleep problems last, talk to a clinician.</p><p><b>Hydration.</b> Drink water regularly through a physical workday, and more when it is hot or you sweat a lot. You do not need to hit a perfect number. Keep a water bottle where you can see it.</p><p><b>Rest days.</b> Rest is not laziness. Gentle walking or stretching can be a nice rest-day option, and doing nothing is also fine.</p></div><h3>Optional ambient sounds</h3><div class="w-snd"><p class="w-d">Original, simple sounds made right in your browser. They are for comfort only and do not do anything medical.</p><button class="w-b" data-snd="rain">Rainfall</button> <button class="w-b" data-snd="ocean">Ocean swell</button> <button class="w-b" data-snd="star">Starlight pad</button> <button class="w-b" data-snd="off">Stop</button></div>'}
/* routines */
function wRoutines(arg){var b=$('#wbody');if(arg){var r=wRoById(arg);if(r)return wRoDetail(r)}
 var F=WS.fil,areas=Object.keys(WAREAS);
 var h='<details class="w-fil" open><summary>Filters</summary><div class="w-chips"><span>Time</span>'+[0,2,5,10,15,20].map(function(t){return'<button class="w-chip'+(F.time===t?' on':'')+'" data-f="time" data-v="'+t+'">'+(t?t+' min':'Any')+'</button>'}).join('')+'</div>'+
 '<div class="w-chips"><span>When</span>'+[['','Any'],['b','Before'],['d','During'],['a','After'],['r','Rest day']].map(function(t){return'<button class="w-chip'+(F.when===t[0]?' on':'')+'" data-f="when" data-v="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div>'+
 '<div class="w-chips"><span>Practice</span>'+[['','Any'],['yoga','Yoga'],['taichi','Tai Chi'],['qigong','Qigong'],['pilates','Pilates'],['strength','Strength'],['mobility','Mobility'],['relax','Relaxation']].map(function(t){return'<button class="w-chip'+(F.pr===t[0]?' on':'')+'" data-f="pr" data-v="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div>'+
 '<div class="w-chips"><span>Body area</span><button class="w-chip'+(F.area===''?' on':'')+'" data-f="area" data-v="">Any</button>'+areas.map(function(a){return'<button class="w-chip'+(F.area===a?' on':'')+'" data-f="area" data-v="'+a+'">'+WAREAS[a]+'</button>'}).join('')+'</div>'+
 '<div class="w-chips"><span>Position</span>'+[['','Any'],['seat','Seated'],['stand','Standing, no floor']].map(function(t){return'<button class="w-chip'+(F.pos===t[0]?' on':'')+'" data-f="pos" data-v="'+t[0]+'">'+t[1]+'</button>'}).join('')+'<button class="w-chip'+(F.eq?' on':'')+'" data-f="eq" data-v="'+(F.eq?0:1)+'">No equipment</button><span class="w-chip on" style="cursor:default">Beginner</span></div></details>';
 var list=WR.filter(function(r){var t=wRoTags(r);
  if(F.time&&Math.abs(r[2]-F.time)>(F.time<=5?1:3))return false;if(F.when&&r[3]!==F.when)return false;if(F.pr&&!t.pr[F.pr])return false;if(F.area&&!t.ar[F.area])return false;
  if(F.pos==='seat'&&!t.seat)return false;if(F.pos==='stand'&&t.floor)return false;if(F.eq&&!t.eq)return false;return true}).sort(function(a,b){return a[2]-b[2]});
 h+='<p class="w-d">'+list.length+' routine'+(list.length===1?'':'s')+'</p><div class="w-ros">'+(list.length?list.map(function(r){return wRoCard(r[0])}).join(''):'<p class="w-d">Nothing matches all of those filters. Try loosening one.</p>')+'</div>';
 b.innerHTML=h;b.querySelectorAll('[data-f]').forEach(function(x){x.onclick=function(){var k=x.getAttribute('data-f'),v=x.getAttribute('data-v');F[k]=(k==='time'||k==='eq')?+v:v;wRoutines()}});wWire(b)}
function wRoDetail(r){var b=$('#wbody'),sec=wRoSecs(r),t=wRoTags(r);
 var h='<div class="w-panel"><p class="w-back"><a href="#wellness/routines">‹ All routines</a></p><h3>'+wEsc(r[1])+'</h3><p class="w-d">'+r[2]+' minutes · '+wWhen(r[3])+' · '+wEsc(r[4])+'</p><p class="w-d">'+(t.seat?'Every movement here has a seated option. ':'')+(t.eq?'No equipment needed. ':'')+(t.floor?'Includes floor work: choose a chair or bed alternative if the floor is uncomfortable.':'')+'</p>';
 h+='<p class="w-btns"><a class="w-b fill" href="#wellness/play/'+r[0]+'">Start guided routine</a> <button class="w-b" data-printro="'+r[0]+'">Print routine</button></p><h3>In this routine</h3>'+r[5].map(function(i,k){return wRow(i,'ro'+r[0])}).join('')+'</div>';
 b.innerHTML=h;b.querySelector('[data-printro]').onclick=function(){wPrint(r[5],r[1],r)};wWire(b);wFigs(b)}
/* player */
function wPlay(id){var r=wRoById(id);if(!r){location.hash='#wellness/routines';return}
 if(WS.P&&WS.P.timer)clearInterval(WS.P.timer);
 WS.P={r:r,i:0,left:0,paused:false,secs:wRoSecs(r),timer:null,reps:0};
 app.innerHTML='<div class="wrap w-wrap"><p class="w-back"><a href="#wellness/routines/'+r[0]+'">‹ '+wEsc(r[1])+'</a></p><div class="w-panel" id="wplay"></div><p class="w-note">Move gently and only within a comfortable range. Stop if you feel pain, dizziness, numbness or tingling. This is general wellness education, not medical advice.</p></div>';
 wPlayStep(0);try{window.scrollTo(0,0)}catch(e){}}
function wBeep(){if(!WS.snd)return;try{var c=wCtx(),o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=660;g.gain.value=.0001;o.connect(g);g.connect(c.destination);var t=c.currentTime;g.gain.exponentialRampToValueAtTime(.12,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+.5);o.start(t);o.stop(t+.55)}catch(e){}}
function wPlayStep(i){var P=WS.P,r=P.r;if(P.timer)clearInterval(P.timer);
 if(i>=r[5].length)return wPlayDone();if(i<0)i=0;P.i=i;P.reps=0;var id=r[5][i],m=WM[id];P.left=Math.min(P.secs,Math.max(20,m.ds||P.secs));P.left=P.secs;P.paused=false;
 var pct=Math.round(i/r[5].length*100);
 var h='<div class="w-prog"><i style="width:'+pct+'%"></i></div><p class="w-d">Move '+(i+1)+' of '+r[5].length+'</p><h3>'+wEsc(m.n)+'</h3><div class="w-figwrap"><div class="w-fig" data-m="'+id+'"></div><div class="w-cap"></div></div>'+
 '<div class="w-timer"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" class="w-tr0"/><circle cx="30" cy="30" r="26" class="w-tr1" id="wring"/></svg><b id="wleft">'+P.left+'</b></div>'+
 '<div class="w-ctl"><button class="w-b" id="wback" aria-label="Previous">⏮</button><button class="w-b fill" id="wpause">Pause</button><button class="w-b" id="wskip" aria-label="Next">⏭</button><button class="w-b" id="wrest">Restart</button></div>'+
 '<p class="w-meta"><b>'+wEsc(m.dose)+'</b></p><p><b>Breathe:</b> '+wEsc(m.br)+'</p><div class="w-ctl"><button class="w-b" id="wrep">Rep count: <span id="wrc">0</span> +1</button><button class="w-b'+(WS.snd?' fill':'')+'" id="wsnd">Sound cues: '+(WS.snd?'on':'off')+'</button></div>'+
 '<details open><summary>Steps</summary><ol>'+m.st.map(function(s){return'<li>'+wEsc(s)+'</li>'}).join('')+'</ol></details><details><summary>Seated, standing and other options</summary><p>'+wEsc(m.mod)+'</p></details><details><summary>Safety</summary><p>'+wEsc(m.sf)+'</p></details>';
 $('#wplay').innerHTML=h;wFigs($('#wplay'));wBeep();
 $('#wpause').onclick=function(){P.paused=!P.paused;this.textContent=P.paused?'Resume':'Pause'};
 $('#wskip').onclick=function(){wPlayStep(P.i+1)};$('#wback').onclick=function(){wPlayStep(P.i-1)};$('#wrest').onclick=function(){wPlayStep(P.i)};
 $('#wrep').onclick=function(){P.reps++;$('#wrc').textContent=P.reps};$('#wsnd').onclick=function(){WS.snd=!WS.snd;this.textContent='Sound cues: '+(WS.snd?'on':'off');this.classList.toggle('fill',WS.snd);if(WS.snd)wBeep()};
 var ring=$('#wring'),C=2*Math.PI*26;ring.style.strokeDasharray=C;ring.style.strokeDashoffset=0;var total=P.left;
 P.timer=setInterval(function(){if(P.paused)return;if(!$('#wleft')){clearInterval(P.timer);return}P.left--;$('#wleft').textContent=Math.max(0,P.left);ring.style.strokeDashoffset=C*(1-P.left/total);if(P.left<=0){clearInterval(P.timer);wPlayStep(P.i+1)}},1000)}
function wPlayDone(){var P=WS.P,r=P.r;$('#wplay').innerHTML='<div class="w-prog"><i style="width:100%"></i></div><h3>You did something kind for your body.</h3><p class="w-d">'+wEsc(r[1])+' is complete. Take a slow breath. There is no score and nothing to catch up on.</p><p class="w-btns"><button class="w-b fill" id="wlog">Log it in my private journal</button> <a class="w-b" href="#wellness/routines">More routines</a></p><p class="w-d" id="wlogm"></p>';
 $('#wlog').onclick=function(){var o=wLoad(),d=wDay(o,wToday());d.r.push(r[0]);var ok=wSave(o);$('#wlogm').textContent=ok?'Saved in this browser only.':'Could not save here. That is okay.'}}
/* body map */
function wBodySvg(view){var gold='#FFD98A';
 var sil='<g stroke="'+gold+'" stroke-width="1" fill="rgba(70,40,150,.35)" stroke-linejoin="round"><ellipse cx="100" cy="34" rx="17" ry="21"/><path d="M92 54h16v14H92z"/><path d="M66 76Q100 66 134 76L128 188Q100 202 72 188Z"/><g fill="none" stroke-linecap="round"><path d="M66 78Q44 120 40 200M134 78Q156 120 160 200M84 190L78 396M116 190L122 396" stroke="'+gold+'" stroke-width="15"/><path d="M66 78Q44 120 40 200M134 78Q156 120 160 200M84 190L78 396M116 190L122 396" stroke="#2c1a6e" stroke-width="13"/></g></g><g fill="none" stroke="'+gold+'" stroke-width=".4" opacity=".4"><circle cx="100" cy="150" r="60"/><circle cx="100" cy="150" r="104"/><circle cx="62" cy="150" r="42"/><circle cx="138" cy="150" r="42"/><circle cx="100" cy="98" r="42"/><circle cx="100" cy="202" r="42"/></g>';
 var F=[['jaw',100,50],['neck',100,66],['shoulders',66,84],['shoulders',134,84],['elbows',46,150],['elbows',154,150],['wrists',40,206],['wrists',160,206],['hands',36,226],['hands',164,226],['hips',84,186],['hips',116,186],['knees',80,290],['knees',120,290],['ankles',78,372],['ankles',122,372],['feet',76,394],['feet',124,394]];
 var B=[['neck',100,66],['shoulders',66,84],['shoulders',134,84],['upperback',100,104],['lowerback',100,158],['glutes',86,206],['glutes',114,206],['calves',80,330],['calves',120,330],['ankles',78,372],['ankles',122,372]];
 var pts=view==='back'?B:F;return'<svg viewBox="0 0 200 420" class="w-bsvg" role="group" aria-label="Interactive body map, '+view+' view">'+sil+pts.map(function(p){return'<g class="w-hot" data-a="'+p[0]+'" tabindex="0" role="button" aria-label="'+WAREAS[p[0]]+'"><circle cx="'+p[1]+'" cy="'+p[2]+'" r="10" class="w-hh"/><circle cx="'+p[1]+'" cy="'+p[2]+'" r="3.4" fill="'+gold+'"/></g>'}).join('')+'</svg>'}
function wBody(arg){var b=$('#wbody'),view=WS.view||'front',sel=WS.area||'';
 var h='<div class="w-panel"><h3>Where Are You Feeling It Today?</h3><p class="w-d">Tap an area to see general, educational ideas. This is not a diagnosis or treatment.</p><div class="w-sub"><button class="w-chip'+(view==='front'?' on':'')+'" data-v="front">Front</button><button class="w-chip'+(view==='back'?' on':'')+'" data-v="back">Back</button></div><div class="w-bmap">'+wBodySvg(view)+'</div><div class="w-chips">'+Object.keys(WAREAS).map(function(a){return'<button class="w-chip'+(sel===a?' on':'')+'" data-a="'+a+'">'+WAREAS[a]+'</button>'}).join('')+'</div><div id="warea"></div></div>';
 b.innerHTML=h;
 function pick(a){WS.area=a;b.querySelectorAll('[data-a]').forEach(function(x){if(x.tagName==='BUTTON')x.classList.toggle('on',x.getAttribute('data-a')===a)});b.querySelectorAll('.w-hot').forEach(function(x){x.classList.toggle('on',x.getAttribute('data-a')===a)});$('#warea').innerHTML=wAreaHTML(a);wWire($('#warea'))}
 b.querySelectorAll('[data-a]').forEach(function(x){x.onclick=function(){pick(x.getAttribute('data-a'))};x.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(x.getAttribute('data-a'))}}});
 b.querySelectorAll('[data-v]').forEach(function(x){x.onclick=function(){WS.view=x.getAttribute('data-v');wBody()}});
 if(sel)pick(sel)}
function wAreaHTML(a){var d=WBODY[a];if(!d)return'';var g=function(t,l){return l.length?'<h4>'+t+'</h4>'+l.map(function(i){return wRow(i,'ba'+a)}).join(''):''};
 return'<div class="w-area"><h3>'+WAREAS[a]+'</h3><h4>Muscles and joints</h4><p>'+wEsc(d.m)+'</p><h4>Housekeeping movements that place demands here</h4><p>'+wEsc(d.dem)+'</p>'+g('General mobility and gentle stretches',d.mob)+g('Appropriate strengthening',d.str)+g('Yoga poses',d.yoga)+g('Pilates exercises',d.pil)+g('Tai chi or qigong',d.tc)+'<h4>Ergonomic suggestions</h4><ul>'+d.erg.map(function(e){return'<li>'+wEsc(e)+'</li>'}).join('')+'</ul><h4>Safety and when to seek care</h4><p>'+wEsc(d.care)+' Stop any movement that increases pain, and ask a clinician about injuries or symptoms that last.</p></div>'}
/* ergonomics */
function wErgo(){var b=$('#wbody');
 var h='<div class="w-panel"><h3>Scrub Smarter, Not Harder</h3><p class="w-d">Ergonomics means fitting the job to the person. NIOSH and OSHA point to force, repetition, awkward postures and long static positions as the main risk factors, so the biggest wins are usually in your tools, your workload, how you set up the task and how much recovery you get. No posture or exercise can promise to remove every risk of injury.</p>';
 h+=WERGO.map(function(e,i){var open=WS.open['eg'+i];return'<div class="w-item'+(open?' on':'')+'"><button class="w-row" data-eg="'+i+'" aria-expanded="'+(open?'true':'false')+'"><span>'+wEsc(e[0])+'</span><i>+</i></button>'+(open?'<div class="w-det"><div class="w-pair"><div><div class="w-fgs" data-p="'+e[4]+'"></div><b class="ok">Easier on the body</b><p>'+wEsc(e[1])+'</p></div><div><div class="w-fgs" data-p="'+e[5]+'"></div><b class="hi">Higher strain</b><p>'+wEsc(e[2])+'</p></div></div><p><b>Tip:</b> '+wEsc(e[3])+'</p></div>':'')+'</div>'}).join('');
 h+='<h3>The Cleaning Lady’s Hands</h3><div class="w-edu"><p>Gentle moves: <a href="#wellness/routines/wrist2">Two-Minute Wrist Rescue</a>, wrist circles, finger extensions, forearm stretches, grip relaxation and the hand recovery practice. Tendon-gliding exercises are best learned from a hand therapist.</p><p><b>Skin and gloves.</b> Choose well-fitting gloves with some grip that are not too tight, change them if they get wet inside, and moisturize after work. Cracked, itchy or red skin that does not settle is worth a clinician’s check.</p><p><b>Tools.</b> Larger, cushioned handles can ask for less gripping force. Keep the wrist straight when you scrub.</p><p><b>See a clinician</b> for persistent pain, numbness or tingling, night symptoms, or a weakening grip.</p></div>';
 h+='<h3>Happy Knees &amp; Tired Feet</h3><div class="w-edu"><p><b>Kneeling.</b> Use good knee pads or a thick pad, alternate between kneeling and standing, or use a low stool or long-handled tools.</p><p><b>Footwear.</b> Choose supportive shoes with a grip that fit well, replace them when worn, and consider an anti-fatigue mat where you stand a lot.</p><p><b>Recovery.</b> Elevate the feet when you can: <a href="#wellness/routines/feet5">Five-Minute Tired Feet</a>, supported squats and heel raises are good places to start.</p></div></div>';
 b.innerHTML=h;
 b.querySelectorAll('[data-eg]').forEach(function(x){x.onclick=function(){var k='eg'+x.getAttribute('data-eg');WS.open[k]=!WS.open[k];wErgo()}});
 b.querySelectorAll('.w-fgs').forEach(function(el){el.innerHTML=WF.svg(WP[el.getAttribute('data-p')])})}
/* breathing */
var WPAT={gentle:['Gentle 4 in, 6 out',4,6],even:['Even 5 in, 5 out',5,5],long:['Long exhale 4 in, 8 out',4,8]};
function wBreathe(){var b=$('#wbody');
 var petals='';for(var i=0;i<8;i++)petals+='<ellipse cx="0" cy="-26" rx="12" ry="26" transform="rotate('+i*45+')"/>';
 b.innerHTML='<div class="w-panel"><h3>The Celestial Breath</h3><p class="w-d">Breathe with the glowing orb. There is no breath-holding and no wrong way. If you feel lightheaded, return to ordinary breathing.</p><div class="w-orb"><svg viewBox="-60 -60 120 120" aria-hidden="true"><g id="worb"><circle r="50" fill="rgba(120,80,255,.22)" stroke="#FFD98A" stroke-width=".8"/><g fill="rgba(255,217,138,.10)" stroke="#FFD98A" stroke-width=".5">'+petals+'</g><circle r="20" fill="rgba(255,233,184,.35)"/></g></svg><div class="w-ot" id="wot">Ready</div></div><div class="w-chips"><span>Pattern</span>'+Object.keys(WPAT).map(function(k){return'<button class="w-chip'+((WS.pat||'gentle')===k?' on':'')+'" data-pat="'+k+'">'+WPAT[k][0]+'</button>'}).join('')+'</div><div class="w-chips"><span>Pace</span><input type="range" id="wpace" min="70" max="160" value="'+(WS.pace||100)+'" aria-label="Breathing pace"><em id="wpl"></em></div><p class="w-btns"><button class="w-b fill" id="wgo">Begin</button></p><h3>Ambient sounds</h3><div class="w-snd"><button class="w-b" data-snd="rain">Rainfall</button> <button class="w-b" data-snd="ocean">Ocean swell</button> <button class="w-b" data-snd="star">Starlight pad</button> <button class="w-b" data-snd="off">Stop</button></div></div>';
 function lab(){$('#wpl').textContent=(WS.pace||100)+'% length'}lab();
 b.querySelectorAll('[data-pat]').forEach(function(x){x.onclick=function(){WS.pat=x.getAttribute('data-pat');wBreathe()}});
 $('#wpace').oninput=function(){WS.pace=+this.value;lab()};
 $('#wgo').onclick=function(){if(WS.orb){wOrbStop();this.textContent='Begin';return}this.textContent='Stop';wOrbStart()};wSoundUI(b)}
function wOrbStop(){if(WS.orb)cancelAnimationFrame(WS.orb);WS.orb=null;var t=$('#wot');if(t)t.textContent='Ready';var o=$('#worb');if(o)o.setAttribute('transform','scale(.7)')}
function wOrbStart(){var P=WPAT[WS.pat||'gentle'],k=(WS.pace||100)/100,tin=P[1]*k,tout=P[2]*k,tot=tin+tout,t0=null,o=$('#worb'),tx=$('#wot');
 function f(ts){if(!$('#worb')){WS.orb=null;return}if(!t0)t0=ts;var e=((ts-t0)/1000)%tot,s,lbl;
  if(e<tin){var x=e/tin;s=.55+.45*(x*x*(3-2*x));lbl='Breathe in'}else{var y=(e-tin)/tout;s=1-.45*(y*y*(3-2*y));lbl='Breathe out'}
  o.setAttribute('transform','scale('+s.toFixed(3)+')');if(tx.textContent!==lbl)tx.textContent=lbl;WS.orb=requestAnimationFrame(f)}
 WS.orb=requestAnimationFrame(f)}
/* sounds */
function wCtx(){if(!WS.ac){var C=window.AudioContext||window.webkitAudioContext;WS.ac=new C()}if(WS.ac.state==='suspended')WS.ac.resume();return WS.ac}
function wNoise(c,sec){var n=c.sampleRate*sec,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0),l=0;for(var i=0;i<n;i++){var w=Math.random()*2-1;l=(l+.02*w)/1.02;d[i]=(w*.5+l*3.5)*.5}return b}
function wSoundStop(){if(WS.au){try{WS.au.nodes.forEach(function(n){try{n.stop&&n.stop()}catch(e){}try{n.disconnect()}catch(e){}})}catch(e){}WS.au=null}}
function wSoundPlay(kind){wSoundStop();if(kind==='off')return;var c=wCtx(),nodes=[],out=c.createGain();out.gain.value=.0001;out.connect(c.destination);out.gain.exponentialRampToValueAtTime(.5,c.currentTime+2);nodes.push(out);
 function src(){var s=c.createBufferSource();s.buffer=wNoise(c,4);s.loop=true;nodes.push(s);return s}
 if(kind==='rain'){var s=src(),hp=c.createBiquadFilter(),lp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=700;lp.type='lowpass';lp.frequency.value=7000;s.connect(hp);hp.connect(lp);lp.connect(out);s.start();nodes.push(hp,lp)}
 else if(kind==='ocean'){var s2=src(),lp2=c.createBiquadFilter(),g=c.createGain(),lfo=c.createOscillator(),lg=c.createGain();lp2.type='lowpass';lp2.frequency.value=700;g.gain.value=.5;lfo.frequency.value=.09;lg.gain.value=.4;lfo.connect(lg);lg.connect(g.gain);s2.connect(lp2);lp2.connect(g);g.connect(out);s2.start();lfo.start();nodes.push(lp2,g,lfo,lg)}
 else{[220,277.18,329.63,440].forEach(function(f,i){var o=c.createOscillator(),g=c.createGain(),lf=c.createOscillator(),lg=c.createGain();o.type='sine';o.frequency.value=f;o.detune.value=(i-1.5)*4;g.gain.value=.08;lf.frequency.value=.05+i*.03;lg.gain.value=.05;lf.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(out);o.start();lf.start();nodes.push(o,g,lf,lg)})}
 WS.au={nodes:nodes,kind:kind}}
function wSoundUI(root){(root||document).querySelectorAll('[data-snd]').forEach(function(b){b.onclick=function(){try{wSoundPlay(b.getAttribute('data-snd'))}catch(e){}}})}
/* today */
function wTodayTab(){var b=$('#wbody'),d=new Date(),doy=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5),pool=Object.keys(WM).filter(function(k){return WM[k].c!=='recovery'||WM[k].ds<=100}),id=pool[doy%pool.length];
 var h='<div class="w-panel"><h3>Daily Stellar Movement</h3><p class="w-d">One gentle movement for today.</p><div class="w-det on">'+wMove(id)+'</div><h3>The Stellar Wellness Oracle</h3><p class="w-d">Choose a card. A gentle suggestion for today, with nothing to prove.</p><div class="w-cards">'+[0,1,2].map(function(i){return'<button class="w-card" data-c="'+i+'" aria-label="Face-down card"><span>✦</span></button>'}).join('')+'</div><p class="w-d" id="wor"></p><h3>The Stellar Hourglass</h3><p class="w-d">A quiet timer for a movement break or a rest.</p><div class="w-chips">'+[2,5,10,15,20].map(function(m){return'<button class="w-chip" data-hg="'+m+'">'+m+' min</button>'}).join('')+'</div><div class="w-timer big"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" class="w-tr0"/><circle cx="30" cy="30" r="26" class="w-tr1" id="hgring"/></svg><b id="hgt">0:00</b></div><p class="w-btns"><button class="w-b" id="hgstop">Stop</button></p></div>';
 b.innerHTML=h;wWire(b);wFigs(b);
 b.querySelectorAll('.w-card').forEach(function(x){x.onclick=function(){var c=WORACLE[Math.floor(Math.random()*WORACLE.length)];b.querySelectorAll('.w-card').forEach(function(y){y.classList.remove('on')});x.classList.add('on');x.innerHTML='<span>☾</span>';$('#wor').innerHTML='<b>'+wEsc(c[0])+'.</b> '+wEsc(c[1])}});
 var tm=null;function stop(){if(tm)clearInterval(tm);tm=null}
 b.querySelectorAll('[data-hg]').forEach(function(x){x.onclick=function(){stop();var tot=+x.getAttribute('data-hg')*60,left=tot,r=$('#hgring'),C=2*Math.PI*26;r.style.strokeDasharray=C;function upd(){$('#hgt').textContent=Math.floor(left/60)+':'+('0'+(left%60)).slice(-2);r.style.strokeDashoffset=C*(1-left/tot)}upd();
  tm=setInterval(function(){if(!$('#hgt')){stop();return}left--;upd();if(left<=0){stop();$('#hgt').textContent='Done';WS.snd=true;wBeep();WS.snd=false}},1000)}});
 $('#hgstop').onclick=function(){stop();$('#hgt').textContent='0:00'}}
/* journal + reminders */
function wJournal(){var b=$('#wbody'),o=wLoad(),d=wDay(o,wToday()),mon=wToday().slice(0,7),n=0,rest=0;
 Object.keys(o.days||{}).forEach(function(k){if(k.indexOf(mon)===0){if((o.days[k].r||[]).length)n++;if(o.days[k].rest)rest++}});
 var h='<div class="w-panel"><h3>The Stellar Wellness Journal</h3><p class="w-d">Private, optional and kind. It stays only in this browser on this device, nothing is sent anywhere, and there are no streaks, scores or goals you can fail.</p>'+
 '<h4>Energy today</h4><div class="w-chips">'+[1,2,3,4,5].map(function(i){return'<button class="w-chip'+(d.e===i?' on':'')+'" data-e="'+i+'">'+['Low','Easing','Okay','Good','Bright'][i-1]+'</button>'}).join('')+'</div>'+
 '<h4>Where I felt tension</h4><div class="w-chips">'+Object.keys(WAREAS).map(function(a){return'<button class="w-chip'+((d.t||[]).indexOf(a)>-1?' on':'')+'" data-t="'+a+'">'+WAREAS[a]+'</button>'}).join('')+'</div>'+
 '<h4>Water</h4><p class="w-btns"><button class="w-b" data-w="-1">−</button> <b>'+(d.w||0)+' glass'+(d.w===1?'':'es')+'</b> <button class="w-b" data-w="1">+</button></p>'+
 '<h4>Rest</h4><p><button class="w-chip'+(d.rest?' on':'')+'" data-rest="1">Today is a rest day</button></p>'+
 '<h4>A wellness goal in my own words</h4><textarea id="wgoal" rows="2" maxlength="200" placeholder="For example: stretch my hands after bathrooms">'+wEsc(o.goal||'')+'</textarea>'+
 '<h4>Routines I have done today</h4><p class="w-d">'+((d.r||[]).length?d.r.map(function(r){var x=wRoById(r);return wEsc(x?x[1]:r)}).join(', '):'Log one from any guided routine when you finish.')+'</p>'+
 '<p class="w-d">'+(n?'This month you moved on '+n+' day'+(n===1?'':'s')+(rest?' and rested on '+rest:'')+'. That is plenty.':'Nothing to show yet, and that is fine.')+'</p><p class="w-btns"><button class="w-b" id="wclear">Erase my journal</button></p>'+
 '<h3>Optional daily movement reminder</h3><p class="w-d">Websites cannot reliably send reminders while closed, so this makes a calendar reminder file you can add to your phone’s calendar. It repeats on its own.</p><div class="w-chips"><span>Time</span><input type="time" id="rt" value="07:30"></div><div class="w-chips"><span>Days</span><button class="w-chip on" data-rd="d">Every day</button><button class="w-chip" data-rd="w">Weekdays</button></div><div class="w-chips"><span>Note</span><input type="text" id="rm" maxlength="60" value="Stellar movement break"></div><p class="w-btns"><button class="w-b fill" id="rgo">Download reminder (.ics)</button></p></div>';
 b.innerHTML=h;
 function save(){wSave(o)}
 b.querySelectorAll('[data-e]').forEach(function(x){x.onclick=function(){d.e=d.e===+x.getAttribute('data-e')?0:+x.getAttribute('data-e');save();wJournal()}});
 b.querySelectorAll('[data-t]').forEach(function(x){x.onclick=function(){var a=x.getAttribute('data-t'),i=d.t.indexOf(a);if(i>-1)d.t.splice(i,1);else d.t.push(a);save();wJournal()}});
 b.querySelectorAll('[data-w]').forEach(function(x){x.onclick=function(){d.w=Math.max(0,(d.w||0)+(+x.getAttribute('data-w')));save();wJournal()}});
 b.querySelector('[data-rest]').onclick=function(){d.rest=d.rest?0:1;save();wJournal()};
 $('#wgoal').onchange=function(){o.goal=this.value;save()};
 $('#wclear').onclick=function(){if(confirm('Erase everything in your wellness journal on this device?')){try{localStorage.removeItem('stellar_well')}catch(e){}wJournal()}};
 var rd='d';b.querySelectorAll('[data-rd]').forEach(function(x){x.onclick=function(){rd=x.getAttribute('data-rd');b.querySelectorAll('[data-rd]').forEach(function(y){y.classList.toggle('on',y===x)})}});
 $('#rgo').onclick=function(){var t=($('#rt').value||'07:30').split(':'),dt=new Date(),ymd=dt.getFullYear()+('0'+(dt.getMonth()+1)).slice(-2)+('0'+dt.getDate()).slice(-2),hm=t[0]+t[1]+'00',msg=($('#rm').value||'Stellar movement break').replace(/[\r\n,;]/g,' ');
  var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//StellarClean//Stellar Wellness//EN','BEGIN:VEVENT','UID:wellness-'+Date.now()+'@stellarcleanmi.com','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART:'+ymd+'T'+hm,'DURATION:PT10M','RRULE:FREQ=DAILY'+(rd==='w'?';BYDAY=MO,TU,WE,TH,FR':''),'SUMMARY:'+msg,'DESCRIPTION:Open stellarcleanmi.com#wellness for a gentle movement.','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+msg,'TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='stellar-wellness-reminder.ics';document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},500)}}
/* sources */
function wAbout(){$('#wbody').innerHTML='<div class="w-panel"><h3>Sources and safety</h3><p class="w-d">These movements are common, gentle exercises described in general terms. We checked the general guidance and research summaries below. We did not invent medical benefits, and research summaries about yoga and tai chi are modest and varied. Exercise descriptions are not individualized instruction.</p><ul class="w-src2">'+WSRC.map(function(s){return'<li><a href="'+s[1]+'" target="_blank" rel="noopener">'+wEsc(s[0])+'</a></li>'}).join('')+'</ul><h4>What this is and is not</h4><p>Stellar Wellness offers general wellness education. It does not diagnose, treat or prevent any condition. It is not licensed physical therapy, and stretching or exercise alone does not guarantee that you will avoid injury. Sensible workloads, good tools, rest and recovery matter most.</p><h4>Review status</h4><p>The exercise instructions and the simplified guide figures have not yet been reviewed by a licensed physical therapist or qualified movement instructor. Treat them as an educational draft.</p><h4>Stop and get help</h4><p>Stop if you feel pain, dizziness, numbness or tingling. See a clinician for existing injuries, symptoms that last, or medical conditions. In an emergency, call 911.</p></div>'}
/* print */
function wPrint(ids,title,ro){var h='';ids.forEach(function(id){var m=WM[id];if(!m)return;
  h+='<section class="pc"><div class="pch"><b>StellarClean Housekeeping</b><span>Ascend Beyond Clean</span></div><h2>'+wEsc(m.n)+'</h2><p class="pm">'+wEsc(m.dose)+' · '+(m.pos==='floor'?'Floor':m.pos==='seat'?'Seated':'Standing')+'</p><div class="pf">'+WF.svg(WP[m.f[0]])+(m.f.length>1?WF.svg(WP[m.f[m.f.length>2?1:1]]):'')+'</div><p class="pm">Left: '+wEsc(m.cap[0])+(m.cap[1]?' · Right: '+wEsc(m.cap[1]):'')+'. Simplified guide figure.</p><ol>'+m.st.map(function(s){return'<li>'+wEsc(s)+'</li>'}).join('')+'</ol><p><b>Breathing.</b> '+wEsc(m.br)+'</p><p><b>Muscles.</b> '+wEsc(m.mu)+'</p><p><b>Modifications.</b> '+wEsc(m.mod)+'</p><p><b>Safety.</b> '+wEsc(m.sf)+' Stop with pain, dizziness, numbness or tingling.</p><div class="pfoot">StellarCleanMI.com · 517-201-2027 · Bonded &amp; Insured<br>General wellness education, not medical advice or physical therapy.</div></section>'});
 var box=document.getElementById('pcard');if(box)box.remove();box=document.createElement('div');box.id='pcard';box.innerHTML=h;document.body.appendChild(box);document.body.classList.add('wprint');
 function done(){document.body.classList.remove('wprint');var x=document.getElementById('pcard');if(x)x.remove();window.removeEventListener('afterprint',done)}
 window.addEventListener('afterprint',done);setTimeout(function(){try{window.print()}catch(e){done()}},60)}
