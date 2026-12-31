import {DatabaseSync} from 'node:sqlite'
import {createServer} from 'node:http'
import {networkInterfaces} from 'node:os'
import {execFile} from 'node:child_process'
import worker from './worker/index.js'
import fs from 'node:fs'
const db=new DatabaseSync(process.env.DB_PATH||'game.sqlite')
db.exec(fs.readFileSync('drizzle/0000_rooms.sql','utf8').replace('CREATE TABLE','CREATE TABLE IF NOT EXISTS'))
const DB={prepare:q=>({bind:(...a)=>({run:()=>({meta:db.prepare(q).run(...a)}),first:()=>db.prepare(q).get(...a)})})}
const port=Number(process.env.PORT||3877)
createServer(async(req,res)=>{
 try{
 req.setEncoding('utf8');let body=''
 for await(let c of req){body+=c;if(body.length>5000){res.writeHead(413);res.end();return}}
 let proto=process.env.RENDER?'https':'http'
 let response=await worker.fetch(new Request(proto+'://'+req.headers.host+req.url,{method:req.method,headers:req.headers,body:body||undefined}),{DB})
 res.writeHead(response.status,Object.fromEntries(response.headers));res.end(await response.text())
 }catch{res.writeHead(400);res.end()}
}).listen(port,'0.0.0.0',()=>{
 let ips=Object.values(networkInterfaces()).flat().filter(x=>x.family==='IPv4'&&!x.internal).map(x=>x.address)
 let urls=(ips.length?ips:['127.0.0.1']).map(ip=>'http://'+ip+':'+port+'/')
 console.log('Bilik Party',urls.join('  '))
 if(process.argv.includes('--open')&&process.platform==='win32')execFile('rundll32.exe',['url.dll,FileProtocolHandler',urls[0]])
})
