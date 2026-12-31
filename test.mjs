import {DatabaseSync} from 'node:sqlite'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import worker from './worker/index.js'
const db=new DatabaseSync(':memory:')
db.exec(fs.readFileSync('drizzle/0000_rooms.sql','utf8'))
let DB={prepare:q=>({bind:(...a)=>({run:()=>({meta:db.prepare(q).run(...a)}),first:()=>db.prepare(q).get(...a)})})}
let keys=Array.from({length:17},()=>crypto.randomUUID()),pin,rev
async function call(i,action,value){
let r=await (await worker.fetch(new Request('https://example.org/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key:keys[i],pin,action,value,rev})}),{DB})).json()
rev=r.rev??rev;return r}
pin=(await call(0,'create')).pin
for(let i=1;i<=2;i++)assert.equal((await call(i,'join','User'+i)).me,i-1)
await call(0,'launch','quiz');await call(1,'pick',0)
let r=await call(0,'start')
let bank=JSON.parse(fs.readFileSync('bank.json'))
for(let i=0;i<3;i++)r=await call(1,'answer',r.q.slice(1).findIndex(x=>x!==bank[0][1].find(a=>a[0]===r.q[0])[1]))
assert.equal(r.at,1);assert.equal(r.players[0].bad,3)
await call(2,'pick',3);r=await call(0,'start')
for(let i=0;i<20;i++)r=await call(2,'answer',r.q.slice(1).indexOf(bank[3][1].find(a=>a[0]===r.q[0])[1]))
assert.equal(r.phase,'done');assert.equal(r.players[1].bad,0)
await call(0,'again');await call(0,'menu')
for(let i=3;i<=15;i++)assert.equal((await call(i,'join','User'+i)).me,i-1)
assert.ok((await call(16,'join','extra')).error)
console.log('Passed',pin,r.players)
