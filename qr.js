// Version 4-L, byte mode, mask 0
function qr(url){
 let bits=[],push=(x,n)=>{while(n--)bits.push(x>>n&1)}
 if(url.length>78)return ''
 push(4,4);push(url.length,8);for(let c of url)push(c.charCodeAt(0),8);push(0,4)
 let data=[];while(bits.length)data.push(parseInt(bits.splice(0,8).join(''),2))
 for(let i=0;data.length<80;i++)data.push(i%2?17:236)
 function mul(x,y){let z=0;while(y){if(y&1)z^=x;y>>=1;x=(x<<1)^(x&128?285:0)}return z}
 let g=[1],root=1
 for(let i=0;i<20;i++){g=[...g,0].map((v,j)=>v^mul(g[j-1]||0,root));root=mul(root,2)}
 let ecc=Array(20).fill(0)
 for(let x of data){let f=x^ecc.shift();ecc.push(0);ecc=ecc.map((e,j)=>e^mul(f,g[j+1]))}
 for(let x of data.concat(ecc))push(x,8)
 let m=Array.from({length:33},()=>Array(33).fill(null)),set=(x,y,b)=>{if(m[y]&&x>=0&&x<33)m[y][x]=b}
 for(let i=0;i<33;i++){set(i,6,1-i%2);set(6,i,1-i%2)}
 for(let [x,y] of [[3,3],[29,3],[3,29],[26,26]]){
 let a=x===26?2:4
 for(let i=-a;i<=a;i++)for(let j=-a;j<=a;j++){let d=Math.max(Math.abs(i),Math.abs(j));set(x+i,y+j,a===2?d!==1:d!==4&&d!==2)}
 }
 for(let i=0;i<15;i++){
 let b=0x77c4>>i&1
 if(i<8)set(8,i<6?i:i+1,b);else set(i===8?7:14-i,8,b)
 if(i<8)set(32-i,8,b);else set(8,18+i,b)
 }
 set(8,25,1)
 let k=0,up=true
 for(let x=32;x>0;x-=2){if(x===6)x--;for(let j=0;j<33;j++){
 let y=up?32-j:j
 for(let a of [x,x-1])if(m[y][a]===null)set(a,y,(bits[k++]||0)^((a+y)%2===0))
 }up=!up}
 return '<svg aria-label="Otağın QR kodu" viewBox="-4 -4 41 41" shape-rendering="crispEdges" style="background:white;width:min(52vw,245px);border-radius:16px"><path d="'+m.map((r,y)=>r.map((b,x)=>b?'M'+x+' '+y+'h1v1h-1z':'').join('')).join('')+'"/></svg>'
}