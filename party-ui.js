const avatars=Array.from('🐯🐼🦁🐸🐙🦄🦊🐨🐵🐧🐳🐝🐲🐺🐱')
let face=Math.floor(Math.random()*15),draft='',shown=false,audioCtx,sound=false
const modes={lie:['🎭','Kim yalan deyir?',3,'İnandırıcı yalan yaz, sonra doğru cavabı tap.'],spy:['🕵️','Casus',4,'Sual ver, məkanı gizli saxla və casusu tap.'],near:['🎯','Ən yaxın',2,'Rəqəmi təxmin et. Ən yaxın cavab qalib gəlir.'],who:['👀','Aramızda kim?',3,'Dostlarına anonim səs ver.'],quiz:['🏆','Bilik oyunu',1,'10 mövzu, 200 sual. Üçüncü səhvdə növbə keçir.']}
function faces(){return '<div class="faces">'+avatars.map((x,i)=>'<button type="button" aria-label="Avatar '+(i+1)+'" class="'+(face===i?'chosen':'')+'" onclick="face='+i+';this.parentNode.outerHTML=faces()">'+x+'</button>').join('')+'</div>'}
function soundButton(){return '<button class="link" onclick="toggleAudio(this)">'+(sound?'🔊 Səs açıq':'🔇 Səs bağlı')+'</button>'}
function toggleAudio(el){sound=!sound;if(sound){audioCtx??=new AudioContext();audioCtx.resume();beep()}el.outerHTML=soundButton()}
function beep(){if(!sound||!audioCtx)return;let o=audioCtx.createOscillator(),v=audioCtx.createGain(),t=audioCtx.currentTime;o.frequency.value=620;o.frequency.exponentialRampToValueAtTime(970,t+.09);v.gain.value=.06;v.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(v).connect(audioCtx.destination);o.start();o.stop(t+.17)}
const btn=(label,act,val,cl='wide')=>'<button class="'+cl+'" onclick="send(\''+act+'\','+(typeof val==='string'?"'"+val+"'":val)+')">'+label+'</button>'
const back=end=>end?btn('Oyun seçimi','menu',0,'ghost'):'<button class="ghost" onclick="confirmAct(\'Cari tur dayandırılsın?\',()=>send(\'menu\'))">Turu dayandır</button>'
const user=i=>avatars[s.players[i].face]+' '+esc(s.players[i].name)+(s.me===+i?' (sən)':'')
function ranking(){
 let ps=s.players
 return '<section class="panel ranks"><h2>Ümumi hesab · '+ps.length+'/15</h2>'+ps.map((p,i)=>i).sort((a,b)=>ps[b].score-ps[a].score).map((i,j)=>'<div class="row '+(j===0&&ps[i].score?'on':'')+'"><span>'+(j+1)+'</span><strong>'+user(i)+'</strong><span>'+ps[i].score+' xal</span></div>').join('')+(ps.length?'':'Oyunçular gözlənilir…')+'</section>'
}
function partyScreen(header,link){
 let {g,mode,host,me,players:ps,round}=s,n=ps.length,body=''
 if(s.phase==='menu'){
 let tiles=Object.entries(modes).map(([id,[icon,title,min,hint]])=>{
 let votes=s.votes.filter(v=>v===id).length
 return '<button class="tile '+(s.myVote===id?'selected':'')+'" '+(host&&n<min?'disabled':'onclick="send(\''+(host?'launch':'vote')+'\',\''+id+'\')"')+'><span class="symbol">'+icon+'</span><span><strong>'+title+'</strong><small>'+hint+'</small><small>'+min+'–15 nəfər · '+votes+' səs'+(s.myVote===id?' ✓':'')+'</small></span></button>'
 }).join('')
 let join=host?'<div class="panel"><div>Oyun PIN-i</div><div class="pin">'+pin+'</div>'+qr(link)+'<button class="link" onclick="navigator.clipboard?navigator.clipboard.writeText(location.href).then(()=>toast(\'Link kopyalandı\')).catch(()=>prompt(\'Dəvət linki\',location.href)):prompt(\'Dəvət linki\',location.href)">Dəvət linkini kopyala</button></div>':''
 body='<div class="hub"><div><h2>'+(host?'Oyun seç':'Nə oynayaq?')+'</h2><p>'+(host?'Başlamaq üçün oyuna toxun.':'Səs ver, aparıcı oyunu başladacaq.')+'</p><div class="tiles">'+tiles+'</div></div><aside>'+join+ranking()+'</aside></div>'
 }else{
 let {step,sent,secret,options,count,result}=g,end=step==='end'
 if(host)header+=back(end)
 body='<div class="tag">'+modes[mode][0]+' '+modes[mode][1]+' · Tur '+round+'</div><h2>'+esc(g.prompt||'Casus kimdir?')+'</h2>'
 if(end){
 let {out,pts,answer,spy,caught}=result
 if(mode==='spy')body+='<h2>'+user(spy)+' · '+(caught?'Casus tutuldu!':'Casus qaçdı!')+'</h2>'
 if(answer!==null)body+='<p class="tag">'+(mode==='spy'?'Məkan':'Düzgün cavab')+' · '+esc(answer)+'</p>'
 body+='<section class="panel">'+out.map(x=>{
 let a=mode==='lie'?esc(x.v)+' · '+(+x.id===-1?'✓ Doğru':user(x.id)):user(x.id)
 let b=mode==='near'?esc(x.v)+' · fərq '+Number(x.d.toFixed(4)):x.hits+' səs'
 let mark=mode==='near'?pts[x.id]:mode==='lie'?+x.id===-1:x.hits===out[0].hits
 return '<div class="row '+(mark?'on':'')+'"><strong>'+a+'</strong><span>'+b+'</span></div>'+(mode==='who'?'<div class="meter" style="width:'+100*x.hits/n+'%"></div>':'')
 }).join('')+'</section><p></p>'+pts.map((p,i)=>p?'<p>'+user(i)+' · +'+p+' xal</p>':'').join('')+(host?btn('Yeni tur','launch',mode):'')+ranking()
 }else if(step==='talk'){
 body+='<h2 id="watch"></h2><p>Bir-birinizə məkan haqqında sual verin. Məkanın adını deməyin. Casus kim olduğunu gizlətməlidir.</p><p>Casus təkbaşına ən çox səs toplasa, onu tapanlara 1000 xal verilir. Əks halda casus 1000 xal qazanır.</p>'
 body+=host?btn('Səsverməyə başla','advance',0):'<button class="wide" onclick="shown=!shown;render()">'+(shown?'Rolu gizlət':'Roluma bax')+'</button>'+(shown?'<h2>'+esc(secret)+'</h2>':'')
 body+=ranking()
 }else{
 let help=step==='write'?'İnandırıcı yanlış cavab yaz. Sənə inanan hər oyunçu üçün 500 xal qazanırsan.':step==='number'?'Ən yaxın təxminə 1000 xal. Bərabərlikdə hər qalib 1000 xal alır.':mode==='lie'?'Doğru cavabı tap və 1000 xal qazan.':mode==='spy'?'Səncə, casus kimdir?':'Anonim səs ver. Bu turda xal hesablanmır.'
 body+='<p>'+help+'</p><div class="tag">'+count+' / '+n+' cavab</div>'
 if(host)body+='<p>Oyunçular telefonlarında cavab verir…</p>'+(count?'<button class="ghost" onclick="confirmAct(\'Qalan cavabları gözləmədən davam edilsin?\',()=>send(\'advance\'))">Mərhələni bitir</button>':'')+(options?'<div class="panel">'+options.map(x=>'<div class="row">'+esc(x)+'</div>').join('')+'</div>':'')
 else if(sent)body+='<h2>✓ Cavabın qəbul edildi</h2><p>Digər oyunçuları gözlə.</p>'
 else if(step==='vote')body+='<div class="grid">'+(options||ps).map((x,i)=>i===(options?g.own:me)?'':btn(options?esc(x):user(i),'submit',i,'option')).join('')+'</div>'
 else body+='<form id="reply"><input required maxlength="70" autocomplete="off" placeholder="'+(step==='number'?'Təxminin':'Yalan cavabın')+'" '+(step==='number'?'inputmode="decimal"':'')+'><button>Göndər</button></form>'
 }
 }
 let focused=document.activeElement?.matches('#reply input'),pos=focused?document.activeElement.selectionStart:0
 main.innerHTML=header+body
 if($('#reply')){
 let input=$('#reply input');input.value=draft;input.oninput=()=>draft=input.value
 if(focused){input.focus({preventScroll:true});input.setSelectionRange(pos,pos)}
 $('#reply').onsubmit=e=>{e.preventDefault();send('submit',input.value)}
 }
 tick()
}