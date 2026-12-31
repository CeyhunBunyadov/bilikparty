const $=s=>document.querySelector(s),main=$('main'),art=$('#art').innerHTML,icons=['🏔️','⚽','🎬','🔬','🌍','📱','💼','🌿','🍳','💡']
for(let i=0;i<36;i++)$('#deco').insertAdjacentHTML('beforeend','<i style="left:'+((i*37)%100)+'%;top:'+((i*57)%100)+'%;background:'+['#ffdc33','#55fcde','#ff549d','#b895ff'][i%4]+';transform:rotate('+i*41+'deg) scale('+(0.35+i%5*.14)+');opacity:.65"></i>')
let pin=new URLSearchParams(location.search).get('pin')||'',key=sessionStorage['bo'+pin]||Array.from(crypto.getRandomValues(new Uint8Array(18)),b=>b.toString(16).padStart(2,"0")).join(""),s,busy=false,originTime,timer,notice
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function toast(x){$('#msg').textContent=x;clearTimeout(notice);notice=setTimeout(()=>$('#msg').textContent='',3400)}
function confirmAct(text,fn){let d=$('dialog');$('dialog p').textContent=text;$('#yes').onclick=()=>{d.close();fn()};d.showModal()}
function home(){location.replace('/')}
function entry(){
 main.innerHTML=art+'<form>'+(pin?'<strong>Otaq PIN-i · '+esc(pin)+'</strong><input required autocomplete="nickname" maxlength="24" placeholder="Adınız" aria-label="Adınız">':'<input required inputmode="numeric" maxlength="6" pattern="[0-9]{6}" placeholder="Oyun PIN-i" aria-label="Oyun PIN-i">')+'<button>OYUNA QOŞUL</button></form>'+(pin?'<button class="ghost" onclick="home()">Ana səhifə</button>':'<button class="ghost" onclick="send(\'create\')">＋ &nbsp; Otaq yarat</button>')
 if(pin) $('form').insertAdjacentHTML('afterbegin',faces());$('form').onsubmit=e=>{e.preventDefault();let v=$('form input').value.trim();if(!pin)location.assign('/?pin='+v);else send('join',v)}
}
async function send(action,value){
 if(busy&&action!=='state')return
 if(action!=='state')busy=true
 try{
 let res=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,pin,key,face,stage:s?.g?.step,round:s?.round,rev:s?.rev,step:s?.players[s.at]?.n,turn:s?.at,value}),signal:AbortSignal.timeout(8000)})
 let a=await res.json()
 if(a.error){toast(a.error);if(!s&&action==='state')entry();if(a.error==='Otaq tapılmadı'&&s){s=null;entry()}return}
 if(action==='create'){pin=a.pin;sessionStorage['bo'+pin]=key;location.replace('/?pin='+pin);return}
 sessionStorage['bo'+pin]=key
 if(s&&s.rev>=a.rev)return
 if(s?.g?.step!==a.g?.step||s?.round!==a.round||s?.phase!==a.phase){draft="";shown=false;beep()}s=a;originTime=Date.now()-s.elapsed;render()
 }catch(e){toast('Əlaqə kəsildi. Yenidən cəhd edin.');if(!s)entry()}
 finally{if(action!=='state')busy=false}
}
async function poll(){if(s&&!busy&&!document.hidden)await send('state');setTimeout(poll,1100)}
function time(ms){let sec=Math.floor(ms/1000);return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')}
function tick(){if($('#watch'))$('#watch').textContent=time(Date.now()-originTime+s.g.since);if($('#clock'))$('#clock').textContent=time(Date.now()-originTime)}
setInterval(tick,250)
function render(){
 let {phase,host,me,players:ps,at,last,q}=s,p=ps[at],active=at===me,done=phase==='done',link=location.origin+'/?pin='+pin
 let header='<header><span>Bilik Oyunu &nbsp; <b>PIN '+pin+'</b></span><button class="link" onclick="confirmAct(\'Ana səhifəyə qayıdılsın? Otaq açıq qalacaq.\',home)">Ana səhifə</button></header>'
 header=header.replace('Bilik Oyunu','Bilik Party').replace('<button class="link"',soundButton()+'<button class="link"')
 if(phase==='menu'||phase==='party'){partyScreen(header,link);return}
 if(host)header+=back(done)
 let list=(done?[...ps].sort((a,b)=>Number(!!a.skipped)-Number(!!b.skipped)||(b.n-b.bad)-(a.n-a.bad)||a.ms-b.ms):ps).map((x,i)=>'<div class="row '+(!done&&i===at?'on':'')+'"><span>'+(i+1)+'</span><strong>'+esc(x.name)+(x===ps[me]?' (sən)':'')+'</strong><span>'+(x.skipped?'Keçildi':done||i<at?(x.n-x.bad)+' düz · '+time(x.ms):i===at?'Növbədə':'Gözləyir')+'</span></div>').join('')
 let queue='<section class="panel"><h2>Oyunçular · '+ps.length+'/15</h2>'+(list||'<p>Oyunçular gözlənilir…</p>')+'</section>'
 let skip=host&&p?'<button class="link" onclick="confirmAct(\'Bu oyunçunun növbəsi keçilsin?\',()=>send(\'skip\'))">Növbəni keç</button>':''
 let result=me>=0&&me<at?'<p>Turun bitdi · '+(ps[me].n-ps[me].bad)+' düzgün · '+ps[me].bad+' səhv · '+time(ps[me].ms)+'</p>':''
 let body=''
 if(done)body='<h1>Yekun nəticələr</h1>'+result+'<div class="panel">'+list+'</div>'+(host?'<button class="wide" onclick="send(\'again\')">Yenidən oyna</button>':'')
 else if(phase==='play'){
 let stats=['Vaxt','Cavab','Düzgün','Qalan səhv'].map((t,i)=>'<div>'+t+'<strong>'+['<span id="clock"></span>',p.n+'/20',p.n-p.bad,Math.max(0,2-p.bad)][i]+'</strong></div>').join('')
 body='<div>'+esc(p.name)+' · '+topics[p.topic]+'</div><div class="stats">'+stats+'</div><div class="feedback">'+(last?(last.ok?'✓ Düzgün cavab':'✕ Səhv cavab')+' · ':'')+(p.bad===2?'Son şans!':'3-cü səhvdə tur bitir')+'</div><h2>'+(p.n+1)+'. '+esc(q[0])+'</h2><div class="grid answers">'+q.slice(1).map((x,i)=>'<button style="--bg:'+['#cf1849','#125cd4','#08795e','#b44800'][i]+'" '+(active?'onclick="send(\'answer\','+i+')"':'disabled')+'><b>'+'ABCD'[i]+'</b>'+esc(x)+'</button>').join('')+'</div>'+skip+result
 }else if(host){
 body='<div class="lobby"><section class="panel">Oyun PIN-i<div class="pin">'+pin+'</div>'+qr(link)+'<div><button class="link" onclick="navigator.clipboard?navigator.clipboard.writeText(location.href).then(()=>toast(\'Link kopyalandı\')).catch(()=>toast(location.href)):prompt(location.href,location.href)">Dəvət linkini kopyala</button></div></section><div>'+queue+(p?'<p></p><h2>'+esc(p.name)+'</h2><p>'+(topics[p.topic]||'Mövzu seçir…')+'</p><button class="wide" '+(p.topic==null?'disabled':'')+' onclick="send(\'start\')">START</button>'+skip:'')+'</div></div>'
 }else if(active){
 body='<h2>'+esc(p.name)+', mövzu seç</h2><p>'+(p.topic==null?'20 sual · 3-cü səhvdə tur bitir':'Seçildi · Aparıcının START düyməsini basmasını gözlə')+'</p><div class="grid">'+topics.map((x,i)=>'<button class="'+(i===p.topic?'selected':'')+'" onclick="send(\'pick\','+i+')"><b>'+icons[i]+'</b>'+x+'</button>').join('')+'</div>'
 }else body=result+'<h2>'+esc(p.name)+' mövzu seçir</h2>'+queue
 main.innerHTML=header+body+(done?ranking():"");tick()
}
if(/^\d{6}$/.test(pin)&&sessionStorage['bo'+pin])send('state');else entry()
poll()