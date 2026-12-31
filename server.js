const shuffle=a=>{for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const fail=m=>{throw m}, ttl=21600000
async function game(b,db){
 let {pin,key,action,rev,value}=b, now=Date.now(),sql=(q,...args)=>db.prepare(q).bind(...args)
 if(typeof key!='string'||!/^[a-f0-9-]{36}$/.test(key))fail("Yenidən qoşulun")
 if(action=='create'){
 await sql('DELETE FROM rooms WHERE expiry<?',now).run()
 for(let i=0;i<8;i++){
 pin=String(100000+Math.floor(Math.random()*900000))
 let r={host:key,players:[],at:0,phase:'menu',round:0,votes:{},bags:{}}
 if((await sql('INSERT OR IGNORE INTO rooms VALUES(?,?,?,?)',pin,0,JSON.stringify(r),now+ttl).run()).meta.changes)return {pin}
 }fail('Yenidən cəhd edin')
 }
 if(!/^\d{6}$/.test(pin))fail('6 rəqəmli PIN daxil edin')
 for(let i=0;i<18;i++){
 let row=await sql('SELECT * FROM rooms WHERE pin=? AND expiry>?',pin,now).first()
 if(!row)fail('Otaq tapılmadı')
 let r=JSON.parse(row.data),ps=r.players,h=key===r.host,me=ps.findIndex(p=>p.key===key),p=ps[r.at],active=me===r.at,phase=r.phase
 if(action=='join'&&me<0&&!h){
 if(phase!=='menu')fail('Növbəti tur üçün əsas menyunu gözləyin');let name=String(value||'').trim().normalize()
 if(!name||name.length>24)fail('Ad 1–24 simvol olmalıdır')
 if(ps.length>=15)fail('Otaq doludur')
 if(ps.some(x=>x.name.toLocaleLowerCase('az')===name.toLocaleLowerCase('az')))fail('Bu ad artıq istifadə olunur')
 ps.push({name,key,score:0,face:Number.isInteger(b.face)&&b.face>=0&&b.face<15?b.face:ps.length,n:0,bad:0,ms:0})
 if(phase==='done')r.phase='choose'
 }else{
 if(!h&&me<0)fail('Otağa yenidən qoşulun')
 if(action==='state'||action==='join'||(rev!==row.rev&&!['submit','vote'].includes(action)&&!(action==="answer"&&active&&phase==="play"&&b.step===p.n&&b.turn===r.at))){
 let q
 if(phase==='play'){
 let [id,...order]=r.deck[p.n],a=bank[p.topic][1][id]
 q=[a[0],...order.map(j=>a[j])]
 }
 return {pin,mode:r.mode,round:r.round,votes:Object.values(r.votes),myVote:r.votes[me],g:snapshot(r,me),rev:row.rev,me,host:h,phase,at:r.at,players:ps.map(({key,...rest})=>rest),q,elapsed:phase==='play'?now-p.start:0,last:r.last}
 }
 if(action==='menu'&&h){r.phase='menu';delete r.g;delete r.deck;r.votes={};r.mode=null}
 else if(action==='vote'&&phase==='menu'&&me>=0&&Object.hasOwn(minimum,value)&&r.round===b.round)r.votes[me]=value
 else if(action==='launch'&&h&&(phase==='menu'||r.g?.step==='end'))launch(r,value)
 else if(action==='submit'&&phase==='party'&&b.round===r.round&&b.stage===r.g.step)submit(r,me,value)
 else if(action==='advance'&&h&&phase==='party'&&r.g.step!=='end')advance(r)
 else if(action==='pick'&&active&&phase==='choose'&&Number.isInteger(value)&&bank[value])p.topic=value
 else if(action==='start'&&h&&phase==='choose'&&p?.topic!=null){
 r.deck=shuffle(bank[p.topic][1].map((_,i)=>[i,...shuffle([1,2,3,4])]))
 p.start=now;r.phase='play';r.last=null
 }else if((action==='answer'&&active&&phase==='play'&&Number.isInteger(value)&&value>=0&&value<4)||(action==='skip'&&h&&p)){
 if(action==='skip')p.skipped=true
 else{
 let ok=r.deck[p.n][value+1]===1
 p.n++;if(!ok)p.bad++
 r.last={ok,who:r.at,n:p.n}
 }
 p.ms=p.start?now-p.start:0
 if(p.skipped||p.bad===3||p.n===r.deck.length){if(!p.skipped)p.score+=(p.n-p.bad)*100;
 r.at++;r.phase=r.at===ps.length?'done':'choose';delete r.deck
 }
 }else if(action==='again'&&h&&phase==='done'){
 launch(r,'quiz')
 }else fail('Bu əməliyyat mümkün deyil')
 }
 if((await sql('UPDATE rooms SET data=?,rev=rev+1,expiry=? WHERE pin=? AND rev=?',JSON.stringify(r),now+ttl,pin,row.rev).run()).meta.changes)action='state'
 }
 fail('Yenidən cəhd edin')
}
export default {async fetch(req,env){
 let u=new URL(req.url)
 if(u.pathname==='/api'){
 if(req.method!=='POST'||req.headers.get('content-type')!=='application/json'||(req.headers.get('origin')&&req.headers.get('origin')!==u.origin))return new Response('',{status:403})
 try{return Response.json(await game(await req.json(),env.DB))}
 catch(e){if(typeof e!='string')console.error(e);return Response.json({error:typeof e==='string'?e:'Serverlə əlaqə alınmadı'})}
 }
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store'}})
}}
