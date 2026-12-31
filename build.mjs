import fs from 'node:fs'
let read=f=>fs.readFileSync(f,'utf8'),bank=read('bank.json')
let code='const topics='+JSON.stringify(JSON.parse(bank).map(b=>b[0]))+';\n'+read('qr.js')+'\n'+read('party-ui.js')+'\n'+read('client.js')
new Function(code)
let html=read('page.html').replace('/*code*/',()=>code).replace('</style>','.answers button:disabled{opacity:1}</style>')
let source='const bank='+bank+',html='+JSON.stringify(html)+';\n'+read('party.js')+'\n'+read('server.js')
fs.mkdirSync('dist/server',{recursive:true});fs.mkdirSync('dist/.openai',{recursive:true})
fs.writeFileSync('worker/index.js',source);fs.writeFileSync('dist/server/index.js',source)
if(fs.existsSync('.openai/hosting.json'))fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json')

