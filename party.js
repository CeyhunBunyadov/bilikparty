const packs={
spy:'Hava limanı|Xəstəxana|Toy məclisi|Məktəb|Stadion|Kinoteatr|Bərbərxana|Yanacaqdoldurma məntəqəsi|Avtoservis|Kitabxana|Çimərlik|Muzey|Bakı metrosu|Gəmi|Otel|Çay evi|Zooloji bağ|Aptek|Bazar|İdman zalı|Dəmiryol vağzalı|Sirk|Şahdağ|Restoran|Bank|Televiziya studiyası|Təyyarə|Qatar|Universitet|Çörək sexi'.split('|'),
who:'Kim bir gün məşhur olar?|Kim səyahətə çıxanda pasportunu evdə unudar?|Kim ad günü sürprizini ağzından qaçırar?|Kim bir həftə telefonsuz yaşaya bilər?|Kim restoranda həmişə başqasının yeməyindən dadar?|Kim liftdə yad adamla dostlaşar?|Kim ilk milyonunu daha tez qazanar?|Kim zombi hücumundan sağ çıxar?|Kim öz toyuna gecikər?|Kim səhrada belə internet tapar?|Kim gizli agent ola bilər?|Kim filmə baxarkən ilk beş dəqiqədə yatar?|Kim ən yaxşı aparıcı olar?|Kim səhv qatara minib başqa şəhərə gedər?|Kim lotereyada udsa, bunu heç kimə deməz?|Kim bir gecəyə yeni biznes qurar?|Kim ən yaxşı kababı bişirər?|Kim yolunu itirsə də, kömək istəməz?|Kim ən qəribə bəhanəni tapar?|Kim mahnının sözlərini bilməsə də, oxuyar?|Kim bir gün hər şeyi qoyub kəndə köçər?|Kim ən yaxşı hədiyyəni seçər?|Kim yadplanetlilərlə ilk əlaqəni qurar?|Kim qrupda mesajları oxuyub cavab yazmaz?|Kim zarafat edəndə hamıdan çox özü gülər?'.split('|'),
near:[
['Bir həftədə neçə dəqiqə var?',10080],['Standart şahmat taxtasında bütün ölçülərdə neçə kvadrat var?',204],['İlk insan kosmosa neçənci ildə uçub?',1961],['100-dən 999-a qədər neçə tam ədəd var?',900],['Bir sutkada neçə saniyə var?',86400],['Azərbaycanın ilk süni peyki neçənci ildə orbitə buraxılıb?',2013],['Klassik pianoda neçə dillə (klavişlə) ifa etmək olur?',88],['Marafon məsafəsi neçə metrdir?',42195],['Bir kubmetrdə neçə litr var?',1000],['Azərbaycan Xalq Cümhuriyyəti neçənci ildə qurulub?',1918],['12 nəfər bir-biri ilə bir dəfə əl sıxsa, cəmi neçə əl sıxma olar?',66],['Bir mil neçə metrdir? Tam ədədə yuvarlaqlaşdır.',1609],['Dörd standart zərin bütün üzlərində cəmi neçə nöqtə var?',84],['Şahmatda hər iki tərəfin başlanğıcda cəmi neçə piyadası var?',16],['İlk müasir Olimpiya Oyunları neçənci ildə keçirilib?',1896],['25-in kubu neçədir?',15625],['Bir çevrədə neçə bucaq dəqiqəsi var?',21600],['Bakı metrosu neçənci ildə açılıb?',1967],['Dörd həftədə neçə saat var?',672],['Üç rəqəmli ən böyük sadə ədəd neçədir?',997],['Bir saatda saniyə əqrəbi neçə dərəcə dönür?',21600],['Bir düym neçə millimetrdir?',25.4],['Bir qros neçə ədəddir?',144],['1-dən 100-ə qədər ədədlərin cəmi neçədir?',5050],['Bir futbol matçının əsas vaxtı neçə saniyədir?',5400]],
lie:[
['Yağışdan sonra torpaqdan gələn qoxuya nə deyilir?','Petrixor'],['Arı yetişdirən insana nə deyilir?','Arıçı'],['Yaponların kağız qatlama sənəti necə adlanır?','Oriqami'],['Qədim sikkələri öyrənən elm necə adlanır?','Numizmatika'],['Xəritə hazırlamaq elmi necə adlanır?','Kartoqrafiya'],['Hansı planet öz oxu ətrafında ən sürətlə fırlanır?','Yupiter'],['Hansı məməli aktiv uçuş qabiliyyətinə malikdir?','Yarasa'],['Suyun ən dərin okean çökəkliyi hansıdır?','Marian çökəkliyi'],['Göbələkləri öyrənən elm nə adlanır?','Mikologiya'],['Şəkərli diabet zamanı çatışmaya bilən mədəaltı vəzi hormonu hansıdır?','İnsulin'],['Dünyanın sahəsinə görə ən böyük adası hansıdır?','Qrenlandiya'],['Bayraqları öyrənən sahə necə adlanır?','Veksillologiya'],['Küləyin sürətini ölçən cihaz necə adlanır?','Anemometr'],['Atın balası necə adlanır?','Dayça'],['Qızılın latınca adı nədir?','Aurum'],['Quşları öyrənən elm necə adlanır?','Ornitologiya'],['Dünyanın ən kiçik müstəqil dövləti hansıdır?','Vatikan'],['Məktub markaları toplamaq necə adlanır?','Filateliya'],['Hansı ölkənin paytaxtı Timphudur?','Butan'],['Həşəratları öyrənən elm nə adlanır?','Entomologiya'],['Zəlzələ dalğalarını qeydə alan cihaz necə adlanır?','Seysmoqraf'],['Yuxuları öyrənən elm necə adlanır?','Oneyrologiya'],['Üzümdən qurudularaq alınan məhsul necə adlanır?','Kişmiş'],['Dünyanın ən böyük balıq növü hansıdır?','Balina köpəkbalığı'],['Sümükləri öyrənən anatomiya bölməsi necə adlanır?','Osteologiya']]}
const minimum={quiz:1,near:2,who:3,lie:3,spy:4}
function launch(r,mode){
 if(!Object.hasOwn(minimum,mode)||r.players.length<minimum[mode])fail('Oyunçu sayı kifayət etmir')
 r.mode=mode;r.round++;r.at=0;r.last=null;r.votes={};r.players=r.players.map(({name,key,score,face})=>({name,key,score,face,n:0,bad:0,ms:0}))
 if(mode==='quiz'){r.phase='choose';return}
 let bag=r.bags[mode]
 if(!bag?.length)bag=r.bags[mode]=shuffle(packs[mode].map((_,i)=>i))
 r.phase='party'
 r.g={step:mode==='lie'?'write':mode==='spy'?'talk':mode==='near'?'number':'vote',item:packs[mode][bag.pop()],spy:Math.floor(Math.random()*r.players.length),since:Date.now(),in:{},lies:{}}
}
function advance(r){
 let g=r.g,m=r.mode,ps=r.players,ins=Object.entries(g.in)
 if(g.step==='talk'){g.step='vote';return}
 if(!ins.length)fail('Ən azı bir cavab gözləyin')
 if(g.step==='write'){
 g.lies=g.in;g.in={};g.options=shuffle([...ins,['-1',g.item[1]]]);g.step='vote';return
 }
 let pts=ps.map(()=>0),count=ps.map(()=>0),out=[]
 if(m==='near'){
 let best=Math.min(...ins.map(([,v])=>Math.abs(v-g.item[1])))
 out=ins.map(([id,v])=>{let d=Math.abs(v-g.item[1]);if(Math.abs(d-best)<1e-8)pts[id]=1000;return {id,v,d}}).sort((a,b)=>a.d-b.d)
 }else if(m==='lie'){
 let hits=g.options.map(()=>0)
 for(let [id,v] of ins){hits[v]++;let author=g.options[v][0];if(author==='-1')pts[id]+=1000;else pts[author]+=500}
 out=g.options.map(([id,v],i)=>({id,v,hits:hits[i]}))
 }else{
 for(let [,v] of ins)count[v]++
 let best=Math.max(...count),caught=count[g.spy]===best&&count.filter(n=>n===best).length===1
 if(m==='spy'){if(!caught)pts[g.spy]=1000;else for(let [id,v] of ins)if(v===g.spy)pts[id]=1000}
 out=count.map((hits,id)=>({hits,id})).sort((a,b)=>b.hits-a.hits)
 g.caught=caught
 }
 pts.forEach((v,i)=>ps[i].score+=v)
 g.result={out,pts,answer:m==='spy'?g.item:m==='who'?null:g.item[1],spy:m==='spy'?g.spy:null,caught:m==='spy'?g.caught:null}
 g.step='end';g.in={}
}
function submit(r,me,v){
 let g=r.g
 if(me<0||Object.hasOwn(g.in,me))fail('Cavab artıq qəbul edilib')
 if(g.step==='write'){
 v=String(v||'').trim().normalize()
 let norm=x=>x.toLocaleLowerCase('az').replace(/[^\p{L}\p{N}]/gu,'')
 if(!norm(v)||v.length>70||[...Object.values(g.in),g.item[1]].some(x=>norm(x)===norm(v)))fail('Başqa cavab yazın')
 }else if(g.step==='number'){
 if(!/^-?\d{1,10}([.,]\d{1,4})?$/.test(String(v)))fail('Ədəd daxil edin')
 v=Number(String(v).replace(',','.'))
 }else if(g.step==='vote'){
 if(!Number.isInteger(v)||v<0||(r.mode==='lie'?(!g.options[v]||+g.options[v][0]===me):(!r.players[v]||v===me)))fail('Başqa variant seçin')
 }else fail('Bu mərhələ bitib')
 g.in[me]=v
 if(Object.keys(g.in).length===r.players.length)advance(r)
}
function snapshot(r,me){
 let g=r.g,m=r.mode
 if(r.phase!=='party')return
 return {step:g.step,prompt:m==='who'?g.item:m==='spy'?null:g.item[0],secret:m==='spy'&&me>=0&&g.step==='talk'?(me===g.spy?'Sən casussan!':g.item):null,options:g.options?.map(x=>x[1]),own:me<0?undefined:g.options?.findIndex(x=>+x[0]===me),count:Object.keys(g.in).length,sent:Object.hasOwn(g.in,me),result:g.result,since:Date.now()-g.since}
}
