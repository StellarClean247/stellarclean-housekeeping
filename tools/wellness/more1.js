/* Stellar Wellness: calm and care sections. General wellness education and quiet self-care, not treatment. */
var WEXTRA={};
var WSAFE988='<p class="w-note2"><b>If today feels like too much:</b> these are gentle tools, not treatment. If you are in the U.S. and need to talk to someone right now, call or text <b>988</b> (Suicide &amp; Crisis Lifeline). For an emergency, call <b>911</b>. A doctor or counselor can help with ongoing stress, sleep or anxiety.</p>';
/* ---- shared guided player: steps [{t,d,s,br,m}] ; s = seconds (omit for tap-to-continue) ---- */
function wGuide(host,steps,opt){opt=opt||{};var st={i:0,left:steps[0].s||0,run:false,tm:null,done:false};
 function stop(){if(st.tm)clearInterval(st.tm);st.tm=null}
 function fmt(n){return Math.floor(n/60)+':'+('0'+(n%60)).slice(-2)}
 function draw(){if(!host.isConnected){stop();return}
  if(st.done){host.innerHTML='<div class="wg wg-done"><div class="wg-mark">✦</div><h4>'+wEsc(opt.doneT||'Well done')+'</h4><p>'+wEsc(opt.done||'That was enough. Be kind to yourself the rest of the day.')+'</p><p class="w-btns"><button class="w-b" data-gr>Do it again</button></p></div>';host.querySelector('[data-gr]').onclick=function(){st={i:0,left:steps[0].s||0,run:false,tm:null,done:false};draw()};return}
  var s=steps[st.i],dots=steps.map(function(x,k){return'<i class="'+(k<st.i?'d':k===st.i?'c':'')+'"></i>'}).join('');
  var fig='';if(s.m&&WM[s.m]){try{fig='<div class="wg-fig">'+(WH.has(s.m)?WH.svg(WH.keys(s.m)[0]):WF.svg(WP[WM[s.m].f[0]]))+'</div>'}catch(e){}}
  host.innerHTML='<div class="wg"><div class="wg-prog" aria-hidden="true">'+dots+'</div><p class="wg-step">Step '+(st.i+1)+' of '+steps.length+'</p>'+(s.br?'<div class="wg-br'+(st.run?' on':'')+'" aria-hidden="true"><span>'+(st.run?'':'Ready')+'</span></div>':'')+fig+'<h4>'+wEsc(s.t)+'</h4><p class="wg-d">'+wEsc(s.d||'')+'</p>'+(s.s?'<div class="wg-time" id="wgt">'+fmt(st.left)+'</div>':'<div class="wg-time wg-tap">Take your time</div>')+
   '<p class="w-btns wg-btns"><button class="w-b" data-gb'+(st.i?'':' disabled')+'>Back</button><button class="w-b wg-go" data-gp>'+(st.run?'Pause':(s.s?'Start':'Next'))+'</button><button class="w-b" data-gn>Next</button></p></div>';
  host.querySelector('[data-gb]').onclick=function(){go(st.i-1)};host.querySelector('[data-gn]').onclick=function(){go(st.i+1)};
  host.querySelector('[data-gp]').onclick=function(){if(!s.s){go(st.i+1);return}st.run=!st.run;if(st.run)tick();else stop();draw()}}
 function go(k){stop();if(k>=steps.length){st.done=true;st.run=false;draw();try{WS.snd=true;wBeep();WS.snd=false}catch(e){}return}if(k<0)k=0;st.i=k;st.left=steps[k].s||0;var was=st.run;st.run=was&&!!steps[k].s;draw();if(st.run)tick()}
 function tick(){stop();st.tm=setInterval(function(){if(!host.isConnected){stop();return}st.left--;var t=host.querySelector('#wgt');if(t)t.textContent=fmt(Math.max(0,st.left));if(st.left<=0){go(st.i+1)}},1000)}
 draw();return{stop:stop}}
function wGuideCard(h,sub,steps,opt){return{h:h,sub:sub,steps:steps,opt:opt}}
/* ---- The Nervous System Sanctuary ---- */
var WPMR=['hands','forearms','upper arms','shoulders','face','chest and upper back','belly','thighs and hips','calves and feet'];
var WPMRTXT={'hands':'Make soft fists.','forearms':'Gently press the palms together or bend the wrists back.','upper arms':'Bend the elbows and gently tighten the upper arms.','shoulders':'Lift the shoulders toward the ears.','face':'Scrunch the face gently, then let the jaw hang loose.','chest and upper back':'Draw the shoulder blades together.','belly':'Gently draw the belly in.','thighs and hips':'Gently squeeze the thighs and seat.','calves and feet':'Press the heels down and curl the toes softly.'};
var WNSS={ground:{n:'5-4-3-2-1 grounding',d:'Use your senses to come back to the room you are in.',steps:[
 {t:'Arrive',d:'Plant both feet. Let the floor hold your weight. Take one slower breath out than in.'},
 {t:'Five things you can see',d:'Look slowly around and silently name five. Let the eyes rest on each for a moment.'},
 {t:'Four things you can feel',d:'Notice your feet on the floor, your clothes on your skin, the air on your face, something you are touching.'},
 {t:'Three things you can hear',d:'Near sounds, far sounds, and the quiet underneath them.'},
 {t:'Two things you can smell',d:'Or two smells you like. It is fine to imagine them.'},
 {t:'One good thing',d:'Name one thing that is okay right now, even if it is small. Take one more slow breath out.'}],done:'You are here. Take it one small thing at a time.'},
 senses:{n:'Sensory reset',d:'Five quiet ways to lower the volume when everything feels like too much.',steps:[
 {t:'Dim the input',d:'If you can, lower the lights, silence a notification or step away from noise for a minute.'},
 {t:'Soften your gaze',d:'Look at something far away or at a single color. Let the eyes go soft instead of focused.',s:20},
 {t:'Warmth',d:'Hold a warm cup, run warm water over your hands, or wrap your hands around your elbows. Notice the warmth.',s:25},
 {t:'Pressure',d:'Press your palms together, or press your feet into the floor, firmly and kindly. Hold, then release.',s:20},
 {t:'Slow sip',d:'Take a slow sip of water. Feel it, swallow, pause. Notice that you are cared for by this small act.',s:20},
 {t:'Quiet',d:'Close the eyes or lower them. Sixty seconds with nothing to do and nowhere to be.',s:30}],done:'Your senses have had a break. Notice if anything feels even slightly softer.'},
 pmr:{n:'Progressive muscle relaxation',d:'Tense gently, then release, one area at a time. About 3 minutes.',steps:[{t:'Get comfortable',d:'Sit or lie down. Tense only to about half effort, never to the point of pain. Skip any area that is injured or sore, and breathe normally throughout.'}].concat(WPMR.map(function(a){return{t:'Your '+a,d:WPMRTXT[a]+' Hold about 5 seconds, then release completely and notice the difference for 10 seconds.',s:16}})).concat([{t:'Rest',d:'Let your whole body be heavy. Breathe slowly. Nothing to do.',s:30}]),done:'Slowly wiggle fingers and toes and open your eyes when you are ready.'},
 breath:{n:'Gentle breathing',d:'Long, easy exhales. About 3 minutes. Stop if you feel lightheaded.',steps:[
 {t:'Settle',d:'Soften the shoulders and jaw. Let the breath be ordinary for a few moments.',s:20},
 {t:'Breathe in for 4, out for 6',d:'Breathe in through the nose as the circle grows, out slowly as it shrinks. There is no holding and no wrong way.',s:60,br:1},
 {t:'Hand on the belly',d:'Rest a hand low on the belly. Keep the same easy rhythm and let the belly rise and fall.',s:60,br:1},
 {t:'Let it go',d:'Let the breath return to ordinary. Notice how you feel without trying to change it.',s:30}],done:'Come back to the room slowly.'}};
var WCALMACT=[['Hand on heart','Rest one hand on your chest, one on your belly. Feel the warmth of your own hands and take three slow breaths.'],['Name it kindly','Say, silently or out loud, “This is hard right now, and I am doing my best.”'],['Move to another room','A change of space is a small reset. Walk slowly and notice your footsteps.'],['Step outside for one minute','Feel the air, look at the sky or a tree, and let your eyes go wide and soft.'],['Wipe one surface slowly','Use your cleaning skills as a mindfulness tool: one counter, slow strokes, notice the texture.'],['Hum or sigh out loud','A long, low hum on the exhale gives the breath something to do and can feel soothing.'],['Choose one next step only','Write down the one next thing. The rest can wait until you have done that.'],['Text someone safe','“Having a heavy day, can I call you later?” Connection counts as self-care.']];
function wCalmTab(arg){var b=$('#wbody'),k=arg&&WNSS[arg]?arg:'';
 if(!k){b.innerHTML='<div class="w-panel"><h3>The Nervous System Sanctuary</h3><p class="w-d">Grounding exercises, sensory resets, progressive muscle relaxation, gentle breathwork and calming activities for overwhelming days. Pick whatever feels doable. One minute counts.</p><div class="ws-tiles">'+Object.keys(WNSS).map(function(x){return'<a class="ws-tile" href="#wellness/calm/'+x+'"><b>'+wEsc(WNSS[x].n)+'</b><span>'+wEsc(WNSS[x].d)+'</span></a>'}).join('')+'</div><h4>Calming activities</h4><ul class="ws-list">'+WCALMACT.map(function(a){return'<li><b>'+wEsc(a[0])+'.</b> '+wEsc(a[1])+'</li>'}).join('')+'</ul>'+WSAFE988+'</div>';return}
 var g=WNSS[k];b.innerHTML='<div class="w-panel"><p class="w-back"><a href="#wellness/calm">‹ The Nervous System Sanctuary</a></p><h3>'+wEsc(g.n)+'</h3><p class="w-d">'+wEsc(g.d)+'</p><div id="wguide"></div>'+WSAFE988+'</div>';wGuide($('#wguide'),g.steps,{done:g.done})}
WEXTRA.calm=wCalmTab;
/* ---- The 60-Second Sanctuary ---- */
var W60={between:{n:'Between clients',d:'Breath, shoulders, neck and hands before the next home.',steps:[{t:'Breathe',d:'In through the nose for 4, out slowly for 6.',s:20,br:1},{t:'Shoulder circles',d:'Slow, big circles backward. Let the shoulders drop.',s:15,m:'shcircle'},{t:'Neck release',d:'Ear toward shoulder, hold gently, then switch.',s:15,m:'neckrelease'},{t:'Shake out the hands',d:'Open, close, shake loosely.',s:10,m:'handopen'}]},
 rooms:{n:'Between rooms',d:'Stand tall, breathe, loosen wrists, wake the legs.',steps:[{t:'Stand tall',d:'Feet hip-width, soft knees, crown of the head reaching up.',s:12,m:'mountain'},{t:'Breathe',d:'In for 4, out for 6. Let the shoulders drop on each exhale.',s:20,br:1},{t:'Wrist circles',d:'Small, easy circles in both directions.',s:15,m:'wristcircle'},{t:'Heel raises',d:'Rise onto the toes and lower slowly. Hold a counter if you like.',s:13,m:'heelraise'}]},
 chores:{n:'Chore reset',d:'Hands, back and breath after a long task like scrubbing or vacuuming.',steps:[{t:'Open and close the hands',d:'Spread the fingers wide, then close softly.',s:12,m:'handopen'},{t:'Open the back',d:'Reach up, then fold gently forward with soft knees.',s:20,m:'backopen'},{t:'Breathe',d:'Long exhales. Shake out the arms.',s:18,br:1},{t:'Roll the shoulders',d:'Two big slow circles each way.',s:10,m:'shcircle'}]},
 walkin:{n:'Before you walk in',d:'A tiny ritual at the door of a client’s home.',steps:[{t:'Breathe',d:'Feel your feet on the ground. In for 4, out for 6.',s:20,br:1},{t:'Set one intention',d:'Something simple: “steady,” “kind,” or “one room at a time.” Say it silently.',s:20},{t:'Drop the shoulders',d:'Let the shoulders, jaw and hands soften. Smile if it comes naturally.',s:20}]},
 eyes:{n:'Eyes, jaw and breath',d:'For when your face is tight from concentrating.',steps:[{t:'Relax the jaw',d:'Let the teeth part and the tongue rest. Let the jaw hang loose.',s:20,m:'jaw'},{t:'Look far away',d:'Find something in the distance, or look out a window, and let the eyes go soft.',s:20},{t:'Breathe',d:'Slow breath in, longer breath out.',s:20,br:1}]}};
function wSixtyTab(arg){var b=$('#wbody'),k=arg&&W60[arg]?arg:'';
 if(!k){b.innerHTML='<div class="w-panel"><h3>The 60-Second Sanctuary</h3><p class="w-d">Guided micro-breaks for between clients, rooms or chores, with animated breathing and movement timers. About a minute each. No equipment, no floor.</p><div class="ws-tiles">'+Object.keys(W60).map(function(x){return'<a class="ws-tile" href="#wellness/sixty/'+x+'"><b>'+wEsc(W60[x].n)+'</b><span>'+wEsc(W60[x].d)+'</span><i>About 1 minute</i></a>'}).join('')+'</div></div>';return}
 var g=W60[k];b.innerHTML='<div class="w-panel"><p class="w-back"><a href="#wellness/sixty">‹ 60-Second Sanctuary</a></p><h3>'+wEsc(g.n)+'</h3><p class="w-d">'+wEsc(g.d)+'</p><div id="wguide"></div><p class="w-d">Stop if anything hurts, and skip any move that does not feel right today.</p></div>';wGuide($('#wguide'),g.steps,{doneT:'Sixty seconds, done',done:'Back to your day, a little lighter.'})}
WEXTRA.sixty=wSixtyTab;
/* ---- The Daily Check-In ---- */
function wCheckTab(){var b=$('#wbody'),S=WS.ck=WS.ck||{e:'',s:'',x:'',o:'',areas:{}};
 function chips(key,arr){return arr.map(function(t){return'<button class="w-chip'+(S[key]===t[0]?' on':'')+'" data-ck="'+key+'" data-v="'+t[0]+'">'+t[1]+'</button>'}).join('')}
 var QF=[['wiped','Wiped out',{e:'low',s:'poor',x:'some',o:'some'}],['stress','Stressed',{e:'ok',s:'ok',x:'high',o:'none'}],['sore','Sore',{e:'ok',s:'ok',x:'some',o:'lots'}],['okay','Okay',{e:'ok',s:'ok',x:'some',o:'none'}],['good','Good',{e:'good',s:'good',x:'calm',o:'none'}]];
 var h='<div class="w-panel"><h3>The Daily Check-In</h3><p class="w-d">Totally optional, zero judgment. Tap whatever feels closest and get something gentle for today, based on how you are doing, not how much you think you should accomplish. Some days the win is doing less.</p><div class="ws-feel">'+QF.map(function(q){return'<button class="ws-fb" data-qf="'+q[0]+'">'+q[1]+'</button>'}).join('')+'</div><div id="wcres"></div>'+
 '<details class="ws-det"'+(S.e||S.s||S.x||S.o?' open':'')+'><summary>Tell me more (optional)</summary>'+
 '<h4>Energy</h4><div class="w-chips">'+chips('e',[['low','Low'],['ok','Okay'],['good','Good']])+'</div><h4>Sleep last night</h4><div class="w-chips">'+chips('s',[['poor','Rough'],['ok','Okay'],['good','Good']])+'</div><h4>Stress</h4><div class="w-chips">'+chips('x',[['high','High'],['some','Some'],['calm','Calm']])+'</div><h4>Soreness</h4><div class="w-chips">'+chips('o',[['none','None'],['some','Some'],['lots','A lot']])+'</div>'+
 (S.o&&S.o!=='none'?'<h4>Where?</h4><div class="w-chips">'+Object.keys(WAREAS).map(function(a){return'<button class="w-chip'+(S.areas[a]?' on':'')+'" data-ca="'+a+'">'+WAREAS[a]+'</button>'}).join('')+'</div>':'')+
 '<p class="w-btns"><button class="w-b" id="wcgo">Show my gentle plan</button></p></details></div>';
 b.innerHTML=h;b.querySelectorAll('[data-qf]').forEach(function(x){x.onclick=function(){var q=QF.filter(function(z){return z[0]===x.getAttribute('data-qf')})[0];S.e=q[2].e;S.s=q[2].s;S.x=q[2].x;S.o=q[2].o;S.areas={};$('#wcgo').onclick();$('#wcres').scrollIntoView({behavior:'smooth',block:'nearest'})}});
 b.querySelectorAll('[data-ck]').forEach(function(x){x.onclick=function(){S[x.getAttribute('data-ck')]=x.getAttribute('data-v');wCheckTab()}});
 b.querySelectorAll('[data-ca]').forEach(function(x){x.onclick=function(){var a=x.getAttribute('data-ca');S.areas[a]=!S.areas[a];wCheckTab()}});
 $('#wcgo').onclick=function(){var r=$('#wcres');if(!(S.e&&S.s&&S.x&&S.o)){r.innerHTML='<p class="w-d">Choose one answer in each row first. There are no wrong answers.</p>';return}
  var rest=(S.e==='low')+(S.s==='poor')+(S.o==='lots')+(S.x==='high'),good=(S.e==='good')+(S.s==='good')+(S.x==='calm')+(S.o==='none'),mode=rest>=2?'rest':good>=3?'steady':'gentle',msg,ros=[],mv=[],links=[];
  function pick(f,n){return WR.filter(f).sort(function(a,b){return a[2]-b[2]}).slice(0,n).map(function(r){return r[0]})}
  var ar=Object.keys(S.areas).filter(function(a){return S.areas[a]});
  if(mode==='rest'){msg='Today is a day for less. Doing less is allowed, and it still counts. Choose one small thing below, then rest.';ros=pick(function(r){return(r[3]==='r'||r[3]==='a')&&r[2]<=10},2);links.push(['The Nervous System Sanctuary','#wellness/calm'])}
  else if(mode==='steady'){msg='You are in a good place today. A short warm-up before cleaning is plenty, and you can stop any time.';ros=pick(function(r){return r[3]==='b'&&r[2]>=5&&r[2]<=10},2);links.push(['Strength Behind the Sparkle','#wellness/cards/strength'])}
  else{msg='A middle-of-the-road day. Something gentle and short will serve you well.';ros=pick(function(r){return(r[3]==='b'||r[3]==='d')&&r[2]<=7},2);links.push(['The 60-Second Sanctuary','#wellness/sixty'])}
  if(S.x==='high')links.push(['Gentle breathing','#wellness/calm/breath']);
  if(S.s==='poor')links.push(['Cosmic Wind Down tonight','#wellness/winddown']);
  if(ar.length){mv=Object.keys(WM).filter(function(id){var m=WM[id];return m.c!=='strength'&&m.ds<=70&&ar.some(function(a){return m.ar.indexOf(a)>-1})}).slice(0,3)}
  var o=wLoad(),d=wDay(o,wToday());d.e={low:2,ok:3,good:4}[S.e]||d.e;wSave(o);
  r.innerHTML='<div class="wc-out"><p class="wc-msg">'+wEsc(msg)+'</p>'+(ros.length?'<h4>A gentle routine</h4><div class="w-ros">'+ros.map(wRoCard).join('')+'</div>':'')+(mv.length?'<h4>For your '+ar.map(function(a){return WAREAS[a].toLowerCase()}).join(', ')+'</h4>'+mv.map(function(id){return wRow(id,'ck')}).join(''):'')+'<h4>Also nearby</h4><p class="ws-links">'+links.map(function(l){return'<a class="w-b" href="'+l[1]+'">'+wEsc(l[0])+'</a>'}).join(' ')+'</p><p class="w-d">If soreness is sharp, new, or comes with numbness, tingling or swelling, skip the movement and check with a clinician. Your check-in is saved only on this device.</p></div>';wWire(r);wFigs(r)}}
WEXTRA.checkin=wCheckTab;
/* ---- The Cosmic Wind Down ---- */
var WPHASE=[[/new/i,{k:'new',t:'New moon: a quiet reset',l:'A dark, still sky. A good night for rest and a small, honest intention.',ref:'What do I want a little more of, or a little less of, in the days ahead?',grat:'Name three small things from today you are glad to have, big or tiny.',st:['hipflex','fig4','catcow']}],
 [/wax|first/i,{k:'wax',t:'Growing moon: gentle building',l:'The moon is growing. A good night to notice what is working and plan one small, kind step.',ref:'What went well today? What is one small step I could take tomorrow?',grat:'Name three people, places or moments that supported you today.',st:['catcow','child','calfstretch']}],
 [/full/i,{k:'full',t:'Full moon: gratitude and release',l:'A bright, full sky. A good night to be thankful and to set down what you do not need to carry.',ref:'What am I ready to set down tonight? What am I proud of from this week?',grat:'Name three things you are grateful for, including something about your own work or body.',st:['child','fig4','neckrelease']}],
 [/wan|last|third|dark|crescent/i,{k:'wane',t:'Waning moon: letting go',l:'The moon is shrinking. A good night to release tension, tidy the mind and rest early.',ref:'What did today ask of me? What can I let go of before bed?',grat:'Name three things that went a little easier than expected today.',st:['legschair','butterfly','neckrelease']}]];
function wPhaseNow(){var nm='';try{var m=moonFor(wToday());if(m)nm=m.name||''}catch(e){}var ph=WPHASE[1][1];for(var i=0;i<WPHASE.length;i++)if(WPHASE[i][0].test(nm)){ph=WPHASE[i][1];break}return{name:nm||'Tonight',ph:ph}}
function wWindTab(){var b=$('#wbody'),P=wPhaseNow(),ph=P.ph,moon='';try{var m=moonFor(wToday());if(m)moon=moonSVG(m.el,64,'')}catch(e){}
 var steps=[{t:'Arrive',d:'Dim the lights if you can. Put the phone down for these minutes. Let the day be over.',s:20},
  {t:'Stretch 1: '+wTitle(ph.st[0]),d:WM[ph.st[0]].st[0]+' '+WM[ph.st[0]].st[1],s:45,m:ph.st[0]},
  {t:'Stretch 2: '+wTitle(ph.st[1]),d:WM[ph.st[1]].st[0]+' '+WM[ph.st[1]].st[1],s:45,m:ph.st[1]},
  {t:'Stretch 3: '+wTitle(ph.st[2]),d:WM[ph.st[2]].st[0]+' '+WM[ph.st[2]].st[1],s:45,m:ph.st[2]},
  {t:'Slow breath',d:'In for 4, out for 6. Let each exhale be a little longer than the last.',s:60,br:1},
  {t:'Reflect',d:ph.ref+' Think about it, or write a line in your journal.'},
  {t:'Gratitude',d:ph.grat},
  {t:'Set it down',d:'Imagine the day as something you can gently put on a shelf. Whatever is unfinished can wait until tomorrow. Take one last slow breath out.',s:30}];
 b.innerHTML='<div class="w-panel ws-wind"><h3>The Cosmic Wind Down</h3><p class="w-d">Evening rituals inspired by the current lunar phase, with gentle stretching, reflection, gratitude and relaxation. About 8 minutes.</p><div class="ws-moonrow"><span class="ws-moon">'+moon+'</span><div><b>'+wEsc(P.name)+' · '+wEsc(ph.t)+'</b><span>'+wEsc(ph.l)+'</span></div></div><div id="wguide"></div><p class="w-d">The moon theme is just for atmosphere. The stretches and breathing are ordinary, gentle evening practices. Skip anything that hurts. <a href="#wellness/journal">Open the journal</a></p></div>';
 wGuide($('#wguide'),steps,{doneT:'Goodnight',done:'The day is done. Rest well.'})}
WEXTRA.winddown=wWindTab;
