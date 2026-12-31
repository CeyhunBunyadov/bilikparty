import {DatabaseSync} from 'node:sqlite'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import worker from './worker/index.js'
const db=new DatabaseSync(':memory:')
db.exec(fs.readFileSync('drizzle/0000_rooms.sql','utf8'))
const DB={prepare:q=>({bind:(...a)=>({run:()=>({meta:db.prepare(q).run(...a)}),first:()=>db.prepare(q).get(...a)})})}
let html=await (await worker.fetch(new Request('https://example.org/'))).text()
const el={innerHTML:'',insertAdjacentHTML(){}}
let view=new Function('document','sessionStorage','location','setInterval','setTimeout',html.split('<script>')[1].split('</script>')[0]+`
return a=>{s=a;pin=a.pin;render();for(let m of main.innerHTML.matchAll(/onclick="([^"]+)"/g))new Function(m[1])}`)({querySelector:q=>q==='#reply'||q==='#watch'||q==='#clock'?null:el},{},{origin:'https://example.org',search:''},()=>{},()=>{})
let keys=Array.from({length:5},()=>crypto.randomUUID()),pin,r
async function call(i,action='state',value){
 let res=await worker.fetch(new Request('https://example.org/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key:keys[i],pin,action,value,rev:r?.rev,stage:r?.g?.step,round:r?.round})}),{DB})
 let a=await res.json();assert.ok(!a.error,a.error);pin=a.pin;r=a;if(a.players)view(a);return a
}
await call(0,'create')
for(let i=1;i<=4;i++)await call(i,'join','Dost'+i)
await call(1,'vote','near');assert.deepEqual(r.votes,['near'])
await call(0,'launch','near')
for(let i=1;i<=4;i++)await call(i,'submit','2,5')
assert.ok(r.g.result.pts.every(v=>v===1000))
await call(0,'menu');await call(0,'launch','spy');assert.equal(r.g.secret,null)
let spy
for(let i=1;i<=4;i++)if((await call(i)).g.secret==='Sən casussan!')spy=i-1
assert.ok(spy>=0)
await call(0,'advance')
for(let i=1;i<=4;i++)await call(i,'submit',i-1===spy?(spy+1)%4:spy)
assert.ok(r.g.result.caught)
await call(0,'menu');await call(0,'launch','who')
for(let i=1;i<=4;i++)await call(i,'submit',i%4)
assert.ok(r.g.result.out.every(x=>x.hits===1));assert.ok(!r.g.in)
await call(0,'menu');await call(0,'launch','lie')
for(let i=1;i<=4;i++)await call(i,'submit','Uydurma '+i)
await call(0);assert.equal(r.g.own,undefined)
let truth=r.g.options.findIndex(x=>!x.startsWith('Uydurma')),fake=r.g.options.indexOf('Uydurma 1')
for(let i=1;i<=4;i++)await call(i,'submit',i===1?truth:fake)
assert.equal(r.g.result.pts[0],2500)
let score=r.players[0].score;await call(0,'menu');assert.equal(r.players[0].score,score)
console.log('4 games, 4 players, same room, cumulative score OK')