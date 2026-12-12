/* The Art of Housekeeper Wellness: collections, printable collectible cards, print system. General education only. */
var WSETS=[
 {k:'morning',n:'The Morning Ritual',t:'Awaken • Activate • Prepare',a:'#a8812f',d:'Wake the body gently before the day’s work begins.',ids:WBEFORE.slice(),when:'Before cleaning'},
 {k:'midday',n:'The Midday Reset',t:'Release • Realign • Restore',a:'#6f8662',d:'Quick breaks between homes, rooms and tasks.',ids:WDURING.concat(['twist','fold','hipflex','mountain','crescent','triangle']),when:'During cleaning'},
 {k:'evening',n:'The Evening Unwind',t:'Soften • Stretch • Recover',a:'#7a5f9a',d:'Let the body settle after a long, physical day.',ids:WAFTER.concat(['butterfly','savasana','footmob','handrecover','thread','lowlunge','restwalk']).filter(function(x,i,a){return a.indexOf(x)===i&&x!=='diaph'}),when:'After cleaning'},
 {k:'grounded',n:'The Grounded Housekeeper',t:'Tai Chi • Balance • Mindful movement',a:'#8b6a4c',d:'Slow, steady movement for balance and calm.',ids:['tc_open','cloud','mane','brushknee','rooster','ball','armswing','heavens','shift','tc_close','balance'],when:'Anytime'},
 {k:'strength',n:'Strength Behind the Sparkle',t:'Pilates • Stability • Core strength',a:'#9a4f68',d:'Core, hip and back strength for lifting, reaching and carrying.',ids:['pelvtilt','heelslide','bridge','clam','sideleg','birddog','deadbug','wallpush','heelraise','mermaid','chairsquat','hinge','bandrow','standside','w1','w2'],when:'Anytime'},
 {k:'breath',n:'The Sacred Breath',t:'Breathe • Center • Reconnect',a:'#4f8588',d:'Breath, stillness and quiet for the end of a hard day.',ids:['latbreath','diaph','pmr','bodyscan','jaw','legschair'],when:'Anytime'}];
var WTRAD={mountain:'Tadasana',catcow:'Marjaryasana–Bitilasana',w1:'Virabhadrasana I',w2:'Virabhadrasana II',triangle:'Trikonasana',thread:'Parsva Balasana',child:'Balasana',lowlunge:'Anjaneyasana',fold:'Uttanasana',butterfly:'Supta Baddha Konasana',savasana:'Śavāsana',tc_open:'Qǐ Shì',cloud:'Yún Shǒu',mane:'Yě Mǎ Fēn Zōng',brushknee:'Lǒu Xī Ào Bù',rooster:'Jīn Jī Dú Lì',tc_close:'Shōu Shì'};
function wSetOf(id){for(var i=0;i<WSETS.length;i++)if(WSETS[i].ids.indexOf(id)>-1)return WSETS[i];return WSETS[3]}
function wCatName(id){var m=WM[id];if(['latbreath','diaph','pmr','bodyscan','jaw'].indexOf(id)>-1)return'Breathwork';if(m.pr.indexOf('pilates')>-1)return'Pilates';if(m.c==='yoga'||m.pr.indexOf('yoga')>-1)return'Yoga';if(m.c==='taichi'||m.c==='qigong'||m.pr.indexOf('taichi')>-1||m.pr.indexOf('qigong')>-1)return'Tai Chi';if(m.c==='strength'||m.pr.indexOf('strength')>-1&&m.pr.indexOf('mobility')<0)return'Strength';if(m.pr.indexOf('mobility')>-1&&m.c==='reset'&&['shcircle','wristcircle','handopen','anklemob','march','shift'].indexOf(id)>-1)return'Mobility';return m.pr.indexOf('relax')>-1||m.c==='reset'||m.c==='recovery'?'Stretching':'Mobility'}
function wWhen(id){if(WBEFORE.indexOf(id)>-1&&WAFTER.indexOf(id)<0&&WDURING.indexOf(id)<0)return'Before cleaning';var a=[];if(WBEFORE.indexOf(id)>-1)a.push('before');if(WDURING.indexOf(id)>-1)a.push('during');if(WAFTER.indexOf(id)>-1)a.push('after');
 if(a.length===1)return a[0]==='during'?'During cleaning':a[0]==='after'?'After cleaning':'Before cleaning';if(a.length>1){var s=a.join(' or ');return s.charAt(0).toUpperCase()+s.slice(1)+' cleaning'}
 var s=wSetOf(id);return s.when!=='Anytime'?s.when:'Before or after cleaning, or on a rest day'}
function wTitle(id){var m=WM[id],n=m.n;if(WTRAD[id])n=n.replace(/\s*\([^)]*\)\s*$/,'');return n}
function wShortTitle(m){return m.n}
function wCardHtml(id,mode,ix){var m=WM[id];if(!m)return'';var S=wSetOf(id),A=m.f[0],B=m.f[m.f.length>1?1:0],pr=[WF.svg(WP[A]),WF.svg(WP[B])],two=pr[1],
 muscles=m.ar.map(function(a){return WAREAS[a]}).filter(Boolean).join(' · ');
 var steps=m.st.slice(0,5).map(function(s,i){return'<li><i>'+(i+1)+'</i><span>'+wEsc(s)+'</span></li>'}).join('');
 var fig='<div class="wc-figs"><figure>'+pr[0]+'<figcaption>Begin'+(m.cap&&m.cap[0]?': '+wEsc(m.cap[0]):'')+'</figcaption></figure>'+(A!==B?'<figure>'+pr[1]+'<figcaption>Finish'+(m.cap&&m.cap[1]?': '+wEsc(m.cap[1]):'')+'</figcaption></figure>':'')+'</div>';
 var head='<header class="wc-hd"><span class="wc-brand">STELLARCLEAN HOUSEKEEPING</span><span class="wc-sub">The Art of Housekeeper Wellness</span></header><div class="wc-coll">'+wEsc(S.n)+' <em>'+wEsc(S.t)+'</em></div>',
 ttl='<h2 class="wc-t">'+wEsc(wTitle(id))+'</h2>'+(WTRAD[id]?'<p class="wc-trad">'+wEsc(WTRAD[id])+'</p>':''),
 meta='<div class="wc-meta"><span class="wc-cat">'+wCatName(id)+'</span><span><b>When to practice</b> '+wEsc(wWhen(id))+'</span><span><b>Duration</b> '+wEsc(m.dose)+'</span></div>',
 how='<div class="wc-main"><h3>How to move</h3><ol class="wc-st">'+steps+'</ol></div>',
 side='<div class="wc-side"><div class="wc-b"><h3>Breathe with intention</h3><p>'+wEsc(m.br)+'</p></div><div class="wc-b"><h3>What you’re working</h3><p>'+wEsc(m.mu)+'</p></div><div class="wc-b"><h3>The housekeeper’s benefit</h3><p>'+wEsc(m.why)+'</p></div></div>',
 mk='<div class="wc-mk"><h3>Make it yours</h3><p>'+wEsc(m.mod)+' <b>Safety:</b> '+wEsc(m.sf)+' Stop with pain, dizziness, numbness or tingling.</p></div>',
 ft='<footer class="wc-ft">StellarCleanMI.com • 517-201-2027 • Bonded &amp; Insured<br>General wellness education, not medical advice.</footer>';
 if(mode==='two')return'<section class="wc wc-two" style="--ac:'+S.a+'"><div class="wc-in">'+head+'<div class="wc-bd"><div class="wc-l">'+ttl+meta+fig+ft+'</div><div class="wc-r">'+how+side+mk+'</div></div></div></section>';
 return'<section class="wc wc-full" style="--ac:'+S.a+'"><div class="wc-in">'+head+ttl+meta+fig+'<div class="wc-cols">'+how+side+'</div>'+mk+ft+'</div></section>'}
/* mode: 'full' one card per page, 'two' two cards per sheet with a cutting guide */
function wFitCards(box){box.querySelectorAll('.wc').forEach(function(c){var inn=c.querySelector('.wc-in');if(!inn)return;var fs=c.classList.contains('wc-two')?10.5:13,min=6.2;c.style.fontSize=fs+'pt';
  var n=0;while(inn.scrollHeight>inn.clientHeight+1&&fs>min&&n<60){fs-=.2;c.style.fontSize=fs+'pt';n++}c.setAttribute('data-fit',fs.toFixed(1));if(inn.scrollHeight>inn.clientHeight+1)c.setAttribute('data-over','1')})}
function wBuildSheets(ids,mode){var h='';
 if(mode==='two'){for(var i=0;i<ids.length;i+=2){h+='<div class="wc-sheet wc-sheet-two">'+wCardHtml(ids[i],'two')+'<div class="wc-cut" aria-hidden="true"><span>✂</span></div>'+(ids[i+1]?wCardHtml(ids[i+1],'two'):'<div class="wc wc-two wc-empty"></div>')+'</div>'}}
 else ids.forEach(function(id){h+='<div class="wc-sheet wc-sheet-full">'+wCardHtml(id,'full')+'</div>'});return h}
function wPrint(ids,title,ro,mode){mode=mode||'full';ids=(ids||[]).filter(function(i){return WM[i]});if(!ids.length)return;
 var box=document.getElementById('pcard');if(box)box.remove();box=document.createElement('div');box.id='pcard';box.className='wc-root';box.innerHTML=wBuildSheets(ids,mode);document.body.appendChild(box);document.body.classList.add('wprint');
 var st=document.getElementById('wc-pagecss');if(st)st.remove();st=document.createElement('style');st.id='wc-pagecss';st.textContent='@page{size:8.5in 11in;margin:.4in}';document.head.appendChild(st);
 box.classList.add('wc-measure');wFitCards(box);box.classList.remove('wc-measure');
 function done(){document.body.classList.remove('wprint');var x=document.getElementById('pcard');if(x)x.remove();var y=document.getElementById('wc-pagecss');if(y)y.remove();window.removeEventListener('afterprint',done)}
 window.addEventListener('afterprint',done);setTimeout(function(){try{window.print()}catch(e){done()}},120)}
/* Printable Cards tab */
function wCardsTab(arg){WS.sel=WS.sel||{};var b=$('#wbody'),cur=arg||WSETS[0].k,S=WSETS.filter(function(x){return x.k===cur})[0]||WSETS[0];
 function sel(){return Object.keys(WS.sel).filter(function(k){return WS.sel[k]})}
 var h='<div class="w-panel"><h3>Printable cards</h3><p class="w-d">Collectible, pocket-ready movement cards in six collections. Print one, a few, or a whole collection, one card per page or two per sheet with a cutting guide. Choose “Save as PDF” in the print window to keep a copy.</p><div class="wc-sets">'+WSETS.map(function(s){return'<a class="wc-set'+(s.k===S.k?' on':'')+'" style="--ac:'+s.a+'" href="#wellness/cards/'+s.k+'"><b>'+wEsc(s.n)+'</b><span>'+wEsc(s.t)+'</span><i>'+s.ids.length+' cards</i></a>'}).join('')+'</div>'+
 '<h4 class="wc-h4" style="--ac:'+S.a+'">'+wEsc(S.n)+'</h4><p class="w-d">'+wEsc(S.d)+'</p><div class="wc-pick">'+S.ids.map(function(id){return'<label class="wc-ck"><input type="checkbox" data-sel="'+id+'"'+(WS.sel[id]?' checked':'')+'><span>'+wEsc(wTitle(id))+'<i>'+wEsc(WM[id].dose)+'</i></span></label>'}).join('')+'</div>'+
 '<p class="wc-act"><button class="w-b" data-cp="all">Select all in this collection</button> <button class="w-b" data-cp="none">Clear</button></p>'+
 '<div class="wc-prbox"><p class="wc-cnt" id="wc-cnt"></p><p class="wc-act"><button class="w-b" data-pm="sel-full">Print selected · full page</button> <button class="w-b" data-pm="sel-two">Print selected · 2 per page</button></p><p class="wc-act"><button class="w-b" data-pm="col-full">Print this whole collection · full page</button> <button class="w-b" data-pm="col-two">Whole collection · 2 per page</button></p><p class="w-d">Tip: on a phone, choose “Save as PDF” or your printer in the print window. US Letter. Your browser may add its own headers; switch them off in print options if it does.</p></div></div>';
 b.innerHTML=h;function cnt(){var n=sel().length;$('#wc-cnt').textContent=n?n+' card'+(n>1?'s':'')+' selected':'No cards selected yet'}cnt();
 b.querySelectorAll('[data-sel]').forEach(function(x){x.onchange=function(){WS.sel[x.getAttribute('data-sel')]=x.checked;cnt()}});
 b.querySelectorAll('[data-cp]').forEach(function(x){x.onclick=function(){var all=x.getAttribute('data-cp')==='all';S.ids.forEach(function(i){WS.sel[i]=all});wCardsTab(S.k)}});
 b.querySelectorAll('[data-pm]').forEach(function(x){x.onclick=function(){var m=x.getAttribute('data-pm').split('-'),ids=m[0]==='sel'?WSETS.reduce(function(a,s){return a.concat(s.ids.filter(function(i){return WS.sel[i]}))},[]):S.ids;ids=ids.filter(function(v,i,a){return a.indexOf(v)===i});
  if(!ids.length){$('#wc-cnt').textContent='Choose at least one card first.';return}wPrint(ids,S.n,null,m[1])}}) }
