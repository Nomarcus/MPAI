(()=>{
const nav=document.getElementById('navWrap'),hero=document.querySelector('.hero h1')
if(!nav||!hero||document.getElementById('mp-milo'))return
const narrow=matchMedia('(max-width: 1339px)'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
const host=document.createElement('div')
host.id='mp-milo'
host.innerHTML=`<style>
#mp-milo{position:relative;display:flex;align-items:center;justify-content:center;gap:12px;padding:3px 14px;min-height:45px;background:#e6e5d8;border-top:1px solid #264a3214;color:#244832;font:14px/1.3 var(--font-b)}
#mp-milo[hidden],#mp-milo [hidden]{display:none!important}
#mp-milo button{border:0;background:none;color:inherit;padding:0;cursor:pointer;line-height:1}
#mp-milo .mp-note{width:min(440px,calc(100% - 88px));text-align:left;text-wrap:pretty;transition:opacity .2s}
#mp-milo .mp-hide{width:26px;height:30px;font:18px Arial;opacity:.72}
#mp-milo .mp-slot{width:44px;height:39px}
#mp-fly{position:fixed;top:0;left:0;z-index:53;display:block;padding:0;border:0;background:none;line-height:0;pointer-events:none;will-change:transform}
#mp-fly img{display:block;width:100%;height:auto;pointer-events:none;filter:drop-shadow(0 3px 3px #36341522)}
.mp-glint{position:fixed;top:0;left:0;border-radius:50%;pointer-events:none;z-index:52;background:#91aa63}
#mp-return{font:14px var(--font-b);background:none;color:inherit;border:0;text-decoration:underline;cursor:pointer;padding:8px}
@media(min-width:1340px){
 #mp-milo{position:fixed;top:0;right:9px;z-index:49;flex-direction:column;gap:5px;background:none;border:0;width:min(184px,calc((100vw - 1100px)/2 - 20px));padding:0}
 #mp-milo .mp-slot{display:none}
 #mp-milo .mp-note{width:100%;font-size:14px;text-align:center;padding:10px 6px;background:#f4f2e7;border:1px solid #d5dacb;border-radius:14px;box-shadow:0 4px 14px #253c2510;overflow-wrap:anywhere}
 #mp-milo .mp-hide{background:#f4f2e7;border-radius:50%;height:24px;width:24px}
}
@media(max-width:1339px){html.mp-guide section[id],html.mp-guide details[id]{scroll-margin-top:calc(var(--mp-nav) + 10px)}}
@media(max-width:480px){#mp-milo{gap:7px;padding:4px 10px;min-height:52px;font-size:13px}#mp-milo .mp-note{width:calc(100% - 84px)}}
#mp-milo .mp-options{display:flex;gap:4px 12px;flex-wrap:wrap;margin-top:3px}
#mp-milo .mp-options button{font:600 13px/1.3 var(--font-b);padding:3px 0;color:#155f39;text-decoration:underline;text-underline-offset:3px}
#mp-milo .mp-options button:hover{color:#0a341e}
@media(min-width:1340px){#mp-milo .mp-options{justify-content:center}#mp-milo{width:min(185px,calc((100vw - 1100px)/2 - 30px))}}
@media(max-width:1339px){#mp-milo{min-height:70px}#mp-fly{position:fixed;width:42px}#mp-milo .mp-slot{display:grid;place-items:center}}
@media(prefers-reduced-motion:no-preference){#mp-fly img{animation:mp-float 3.2s ease-in-out infinite}@keyframes mp-float{50%{transform:translateY(-4px) rotate(3deg)}}}

#mp-fly[hidden],#mp-return[hidden]{display:none!important}
#mp-milo button,#mp-fly{touch-action:manipulation}
#mp-milo .mp-options{gap:5px;margin-top:5px}
#mp-milo .mp-options button{background:#e2ebdd;border:1px solid #30664426;border-radius:12px;padding:5px 9px;min-height:32px;text-decoration:none;line-height:1.15}
#mp-milo .mp-options button:hover{background:#d1e4cc}
#mp-milo .mp-hide{width:32px;height:32px}
#mp-milo .mp-note{line-height:1.3}
#mp-milo button:focus-visible,#mp-fly:focus-visible{outline:2px solid #1e5838;outline-offset:1px}
@media(min-width:1340px){#mp-milo .mp-options{flex-direction:column}#mp-milo .mp-note{padding:9px 5px}#mp-milo .mp-options button{padding-inline:3px}}
@media(max-width:1339px){#mp-milo{padding:4px 8px;gap:6px;min-height:80px;background:#f2efe5}
#mp-milo .mp-note{width:min(460px,calc(100% - 88px))}
#mp-milo .mp-note>div:first-child{min-height:2.6em;display:flex;align-items:center}
#mp-milo .mp-options{margin-top:2px}
#mp-milo .mp-options button{font-size:13px;padding:4px 8px}
#mp-milo .mp-hide{flex:none}
}
@media(max-width:420px){#navWrap .nav-links{justify-content:space-between;gap:0}#navWrap .nav-links a{padding:6px 4px;font-size:12px}#navWrap .nav-links .btn-cta-nav{margin-left:0;padding:7px 8px}}
@media(max-width:1339px){
 html.mp-guide{--mp-rail:clamp(38px,10.8vw,54px)}
 html.mp-guide :is(.wrap,.hero-inner,.tools-inner){padding-left:var(--mp-rail)}
 #mp-milo .mp-slot{display:none}
 #mp-milo .mp-note{width:min(460px,calc(100% - 44px))}
 #mp-fly{width:calc(var(--mp-rail) - 6px)}
}
@media(max-width:480px){
 html.mp-guide :is(.wrap,.hero-inner,.tools-inner){padding-right:14px}
 html.mp-guide .hero h1{font-size:clamp(1.95rem,9.5vw,4rem)}
 html.mp-guide .project-name{overflow-wrap:anywhere}
}
@media(prefers-reduced-motion:no-preference){#mp-fly{transition:transform .19s ease-out}}
</style><span class="mp-slot"></span><div class="mp-note"><div aria-live="polite"></div><div class="mp-options"></div></div><button type="button" class="mp-hide" aria-label="Dölj Milo" title="Dölj Milo">×</button>`
const fly=document.createElement('div'),back=document.createElement('button')
fly.id='mp-fly';fly.setAttribute('aria-hidden','true')
fly.innerHTML='<img alt="" width="260" height="228" src="data:image/webp;base64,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">'
back.id='mp-return';back.type='button';back.textContent='Visa Milo';back.hidden=true
document.querySelector('footer').append(back)
const note=host.querySelector('.mp-note'),slot=host.querySelector('.mp-slot'),root=document.documentElement
const sections=[document.querySelector('.hero'),...document.querySelectorAll('section[id]')]
const lines=[
'Hej, jag är Milo. Jag följer med och tipsar ibland.|Börja med det du helst vill slippa göra om.|Vad tog mest tid på jobbet i går?',
'Vilken uppgift gör du om varje vecka?|Testa att göra en mall av ett vanligt mejl.|Börja med en liten del av arbetsflödet.',
'Marcus utgår från en uppgift du redan gör.|Har du ett eget exempel? Ta med det till samtalet.|Be om en förklaring med ett vardagsexempel.',
'Ta med en konkret fråga till en workshop.|Välj ett moment hela teamet känner igen.|Fundera på vem som ska granska resultatet.',
'Beskriv problemet på en mening inför samtalet.|Bestäm hur ni vill mäta tiden ni sparar.|Ett första samtal tar 20 minuter.',
'Tryck på ett projekt för att läsa mer.|Se hur en idé blev till Buskalendern.|Nyfiken på spel? Öppna Klamp.',
'Öppna en fråga i taget för att läsa svaret.|Saknar du en fråga? Kontakta Marcus direkt.|Börja med den fråga som känns viktigast.',
'Använd påhittade namn när du testar.|Utelämna kunduppgifter i första kontakten.|Prova med ett fiktivt exempel först.'
].map(s=>s.split('|'))
const subjects=['ett mejl','en agenda','en plan','ett utkast','en checklista','en rapport','en guide','en inbjudan','en rutin','en skiss','en sammanfattning','en mall','en text','en instruktion','ett förslag']
const formats=['Gör X kortare.','Gör X lättare att läsa.','Be om två versioner av X.','Be AI granska X.','Gör X till tre punkter.','Testa X på en nybörjare.','Förenkla språket i X.','Läs X högt innan du delar.','Ge X en tydlig rubrik.','Stryk upprepningar i X.','Välj målgrupp för X.','Be om frågor kring X.','Lägg ett exempel i X.','Kolla fakta i X.','Lyft det viktigaste i X.','Dela upp X i steg.','Sök efter luckor i X.','Be om ett utkast till X.','Be AI förtydliga X.','Byt ton i X.','Gör en mall av X.','Be AI korta X till 50 ord.','Skriv X med enkla ord.','Vem ska läsa X?']

const talk=[
['Vad vill du göra?','Spara tid','Lära mig AI','Vad tar mest tid?','Mejl','Möten','Be AI skriva ett kort svar utifrån tre stödord.','Be om beslut, ansvarig och nästa steg.','Vad vill du öva på?','Skriva','Planera','Be AI göra en mening tydligare. Jämför själv.','Beskriv ditt mål. Be AI föreslå ett första steg.'],
['Vad vill du få hjälp med?','Rutiner','Texter','Vad gör du ofta?','Rapporter','Listor','Prova en mall med samma rubriker varje vecka.','Be AI sortera listan efter vad som är bråttom.','Vad vill du ändra?','Tonen','Längden','Be om två versioner, en varm och en saklig.','Be om tre meningar med poängen först.'],
['Vill du veta mer om Marcus?','Ja, gärna','Ta kontakt','Vad undrar du över?','Bakgrund','Arbetssätt','Marcus driver MPAI i Ljungby och följer AI dagligen.','Ni börjar med det du vill få gjort.','Vad passar dig?','Prata','Skriva','Välj Kontakta mig för ett första samtal.','Du kan ställa en snabb fråga nere till höger.'],
['Hur vill du lära dig AI?','Själv','Mitt team','Hur vill du börja?','Testa själv','Få stöd','Testa att förenkla en text utan personuppgifter.','Ta med en uppgift till ett samtal med Marcus.','Vad behöver ni?','Överblick','Övning','Föreläsningen AI just nu ger er en gemensam start.','Ta med ett vardagsexempel till en workshop.'],
['Vill du förbereda ett första samtal?','Ja','Hur går det till?','Har du ett exempel?','Ja','Inte än','Berätta hur du gör i dag och vad som tar tid.','Fundera på vad du helst skulle slippa upprepa.','Vad vill du veta?','Tid','Kostnad','Första samtalet tar 20 minuter.','Första samtalet är kostnadsfritt.'],
['Vad vill du se ett exempel på?','Vardag','Kreativitet','Vad är du nyfiken på?','Läxor','Släkt','Öppna Föräldrahjälpen och se hur en läxa förklaras.','I släktprojektet finns åtta generationer.','Vad lockar mest?','Spel','Julbus','Öppna Klamp så hittar du ett kort spelklipp.','Kika på hur Buskalendern spreds bland pedagoger.'],
['Vad undrar du över?','Komma igång','Samtal','Vad gäller det?','Verktyg','Första steget','Se frågan om ChatGPT och Copilot i FAQ.','Välj en återkommande uppgift att testa på.','Vad vill du veta?','Tid','Plats','Det går ofta att ses på kvällar och helger.','Marcus finns i Ljungby och ses även digitalt.'],
['Vill du ha hjälp att beskriva ditt behov?','Ja tack','Vad är privat?','Vem gäller det?','Mig','Mitt team','Skriv ”Jag vill få hjälp med …” utan känsliga detaljer.','Beskriv arbetsmomentet med ett fiktivt exempel.','Vad tänkte du dela?','Ett mejl','Ett namn','Beskriv ämnet med egna ord. Utelämna kunddata.','Skriv hellre en roll, till exempel ”en kollega”.']
]
let active=0,hidden=false,timer,raf,mode=-1,bag=[],previousX,previousY,glint=0
const msg=note.firstElementChild,opts=note.lastElementChild,portrait=fly.firstElementChild
const up=document.createElement('button');up.type='button';up.textContent='↶';up.setAttribute('aria-label','Till första frågan');up.onclick=()=>ask();opts.append(up)
const buttons=[0,1].map(()=>{let b=document.createElement('button');b.type='button';opts.append(b);return b})
function speak(text,a,b,first,second){
 clearTimeout(autoTimer)
 clearTimeout(timer);timer=null
 up.hidden=!branch||!!currentTip;msg.textContent=text
 buttons[0].textContent=a;buttons[1].textContent=b
 buttons[0].onclick=first;buttons[1].onclick=second
 if(!reduce.matches){
 portrait.animate([{transform:'rotate(0)'},{transform:'translateY(-3px) rotate(-6deg)'},{transform:'rotate(0)'}],{duration:245})
 msg.animate([{opacity:.68},{opacity:1}],{duration:90})
 }
 request()
}

const more=[
 ['Skriv först vem du svarar och vad du vill få sagt.','Be om en lista med ansvarig och datum per uppgift.','Be AI visa vad som ändrades och varför.','Fråga vad du kan göra redan på tio minuter.'],
 ['Jämför rapporten med mallen. Vad saknas?','Dela listan i sådant som kan vänta och sådant som brådskar.','Välj en mottagare innan du väljer ton.','Be om en enda mening du kan använda som rubrik.'],
 ['Du kan träffa Marcus digitalt eller på plats.','Beskriv hur du gör i dag, steg för steg.','Första samtalet är kostnadsfritt.','Beskriv frågan kort och utelämna privata detaljer.'],
 ['Jämför resultatet med originalet. Är innebörden kvar?','Ta med ett anonymiserat exempel.','Samla teamets frågor inför föreläsningen.','Låt alla testa samma uppgift och jämför.'],
 ['Välj ett exempel du kan beskriva utan kunddata.','Vilken uppgift gör du om varje vecka?','Skriv ned din viktigaste fråga före mötet.','Du får ett prisförslag innan du bestämmer dig.'],
 ['Prova att förklara bråk genom att vika ett papper.','Jämför alltid namn och datum med originalkällan.','I Klamp lyssnar du först och svarar på trummorna.','Öppna Buskalendern för att se besöksgrafen.'],
 ['Börja med ett verktyg du redan har tillgång till.','Mät tiden före och efter ditt försök.','Föreslå gärna två tider som passar dig.','Berätta om du helst vill ses digitalt.'],
 ['Beskriv målet med en enda mening.','Välj ett exempel som alla i teamet känner igen.','Byt ut verkliga detaljer mot påhittade.','Utelämna även mejladress och telefonnummer.']
]
let pending=0, locked=0, currentTip=null, branch=0, touched=false
const paths=[6,7,11,12]
function result(text,from=0,index=-1){
 branch=from;currentTip=text
 speak(text,index>=0?'Ett tips till':'Fler tips','Tillbaka',()=>{
 if(index>=0){
 speak(more[active][index],'Andra tips','Tillbaka',tip,()=>result(text,from,index))
 }else tip()
 },()=>ask(from))
}
function tip(){
 if(!bag.length)bag=formats.flatMap(f=>subjects.map(s=>f.replace('X',s)))
 result(bag.splice(Math.floor(Math.random()*bag.length),1)[0],branch)
}
function ask(n=0){
 currentTip=null;branch=n
 const q=talk[active]
 const select=offset=>{if(n===0)ask(offset===0?3:8);else result(q[n+3+offset],n,paths.indexOf(n+3+offset))}
 speak(q[n],q[n+1],q[n+2],()=>select(0),()=>select(1))
}
let autoTimer, lastScroll=0
const rounds=lines.map(()=>0)
lines[0]=['Testa att ge AI tre stödord till ett mejl.','Be AI ställa en fråga innan den ger råd.','Säg vem som ska läsa texten. Då blir tonen lättare att hitta.']
function guide(welcome=false){
 branch=0;currentTip=null
 const show=()=>{
  const text=welcome?'Hej, jag är Milo! Jag följer med och tipsar.':lines[active][rounds[active]++%lines[active].length]
  speak(text,'Välj ämne','Fler tips',()=>ask(),()=>{welcome=false;show()})
  const wait=welcome?3300:12000
  welcome=false
  autoTimer=setTimeout(function rotate(){
   if(hidden)return
   if(document.hidden||mode||pending!==active||touched||performance.now()-lastScroll<450||host.matches(':focus-within')){
    autoTimer=setTimeout(rotate,1000);return
   }
   show()
  },wait)
 }
 show()
}
function settle(){
 clearTimeout(timer)
 if(pending===active||hidden||mode)return
 timer=setTimeout(()=>{
 if(hidden||mode||pending===active||touched)return
 if(performance.now()<locked){settle();return}
 active=pending;guide()
 },Math.max(300,locked-performance.now()))
}
function hold(){locked=performance.now()+2400;settle()}
function down(){touched=true;clearTimeout(timer)}
function release(){if(touched){touched=false;hold()}}
host.addEventListener('pointerdown',down)
fly.addEventListener('pointerdown',down)
addEventListener('pointerup',release)
addEventListener('pointercancel',release)
host.addEventListener('click',()=>{hold();wake()})

let tails=[]
let trip=null,outingTimer,round=0,resting=false
const travel=document.createElement('span')
travel.style.cssText='display:block;width:100%;transform-origin:center'
fly.append(travel);travel.append(portrait)
function land(){
 for(const a of tails){a.cancel();a.effect.target.remove()}tails=[]
 if(trip){trip.cancel();trip=null}
 travel.style.transform=''
 fly.style.pointerEvents=''
}
function schedule(wait=4200){
 clearTimeout(outingTimer)
 if(hidden||reduce.matches||document.hidden)return
 outingTimer=setTimeout(outing,wait)
}
function wake(){
 land();schedule(1500)
}
function room(w,top,bottom){
 // Collect only visible line boxes and interactive objects, leaving the gutters free.
 const blocks=[]
 const add=r=>{if(r.bottom>top&&r.top<bottom&&r.right>0&&r.left<w&&r.width>0&&r.height>0)blocks.push(r)}
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
 const range=document.createRange()
 while(walker.nextNode()){
  const n=walker.currentNode
  if(!n.nodeValue.trim()||n.parentElement.closest('script,style,#navWrap,#mp-milo,#mp-fly,.hero-mark'))continue
  range.selectNodeContents(n)
  for(const r of range.getClientRects())add(r)
 }
 for(const el of document.querySelectorAll('img,svg,video,iframe,canvas,a,button,summary,input,textarea,select,[role="button"]')){
  if(!el.closest('#navWrap,#mp-fly,#mp-milo'))add(el.getBoundingClientRect())
 }
 // Find an open horizontal lane reached from the left margin.
 let best=null,edge=28
 for(let y=top+22;y<bottom-24;y+=6){
  let limit=w-12
  for(const r of blocks){
   if(r.top<y+23&&r.bottom>y-23)limit=Math.min(limit,r.left-5)
   if(r.top<y&&r.bottom>top)edge=Math.min(edge,r.left)
  }
  if(edge<12)break
  const score=Math.min(limit,w*.8)+Math.min(y-top,220)*.36
  if(limit>87&&(!best||score>best.score))best={y,limit,score,edge}
 }
 return best
}
function outing(){
 schedule(6300)
 if(hidden||document.hidden||mode||trip)return
 if(reduce.matches||touched||performance.now()<locked){if(!reduce.matches)schedule(1200);return}
 const r=fly.getBoundingClientRect(),w=root.clientWidth,h=innerHeight
 if(!r.width)return
 const x=r.left+r.width/2,y=r.top+r.height/2,top=nav.getBoundingClientRect().bottom
 let path=[]
 const point=(a,b,s,angle,offset)=>path.push({transform:'translate3d('+(a-x)+'px,'+(b-y)+'px,0) rotate('+angle+'deg) scale('+s+')',offset,easing:'ease-in-out'})
 point(x,y,1,0,0)
 if(narrow.matches){
  const lane=room(w,top,h-92)
  const bottom=h-100
  if(bottom<top+65)return
  const stop=lane?lane.y:Math.max(top+32,Math.min(bottom,y+(round++%2?-115:115)))
  const far=lane?Math.min(lane.limit-24,w*(round++%2?.48:.68)):x
  const scale=Math.min(1,38/r.width)
  point(x,stop,.92,6,.22)
  point(far,stop,scale,8,.48)
  point(far,stop-2,scale,-5,.56)
  point(x,stop,.9,-6,.78)
 }else{
  const box=host.getBoundingClientRect(),half=r.width*.5
  const right=w-half-12
  const left=Math.min(right,w/2+550+half+7)
  const ceiling=top+half+10, floor=box.top-half-6
  const end=Math.max(ceiling,Math.min(floor,ceiling+30+(round++%2)*54))
  const mid=Math.max(ceiling,Math.min(floor,y-45))
  point(right,mid,.84,13,.22)
  point(left,end,.78,-11,.43)
  point(right-8,Math.min(floor,end+44),.82,10,.64)
  point(right,mid,.86,-7,.80)
 }
 point(x,y,1,0,1)
 trip=travel.animate(path,{duration: path.length>5?4100:1850,iterations:1})
 if(path.length>5){
  tails=[1,2,3,4,5].map(i=>{
   const dot=document.createElement('i'),d=8-i
   dot.className='mp-glint'
   dot.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(x-d/2)+'px;top:'+(y-d/2)+'px;opacity:'+(0.76-i*.1)
   document.body.append(dot)
   const a=dot.animate(path,{duration:4100,delay:i*55})
   a.onfinish=()=>dot.remove()
   return a
  })
 }
 trip.onfinish=()=>{trip=null}
}
host.addEventListener('pointerdown',wake)
document.addEventListener('visibilitychange',wake)
reduce.addEventListener('change',wake)
addEventListener('resize',wake)
addEventListener('scroll',wake,{passive:true})
document.addEventListener('toggle',wake,true)
schedule(450)

function mount(){
 if(narrow.matches){nav.append(host);document.body.append(fly);fly.removeAttribute('style')}
 else document.body.append(fly,host)
 root.classList.toggle('mp-guide',!hidden)
 previousX=previousY=null;request()
}
function request(){if(!raf&&!hidden)raf=requestAnimationFrame(draw)}
function draw(t){
 raf=0;if(hidden)return
 const small=narrow.matches,h=innerHeight,w=root.clientWidth,navHeight=nav.offsetHeight
 const next=sections.reduce((k,s,i)=>s.getBoundingClientRect().top<Math.max(h*.42,navHeight+35)?i:k,0)
 const blocked=(!small&&h<490)||!!document.querySelector('.overlay.open,.chat-panel.open')
 if(small&&root.style.getPropertyValue('--mp-nav')!==navHeight+'px')root.style.setProperty('--mp-nav',navHeight+'px')
 if(blocked!==mode){mode=blocked;host.style.visibility=fly.style.visibility=blocked?'hidden':'visible'}
 if(blocked){land();clearTimeout(timer);timer=null;return}
 if(next!==pending||(!timer&&next!==active)){pending=next;settle()}
 if(small){
  host.style.transform=''
  const rail=parseFloat(getComputedStyle(fly).width)+6
  const x=rail/2,top=nav.getBoundingClientRect().bottom+rail*.6+8
  const bottom=h-94-rail*.5
  const progress=Math.min(1,Math.max(0,scrollY/Math.max(1,root.scrollHeight-h)))
  const y=top+Math.max(0,bottom-top)*(.06+.86*progress+.2*Math.min(1,Math.max(0,scrollY/320))*(1-progress))
  fly.style.transform='translate3d(3px,'+(y-(rail-6)*.438)+'px,0)'
  if(!reduce.matches&&previousY!=null&&Math.abs(y-previousY)>1&&t-glint>58){
    glint=t
    const dot=document.createElement('i');dot.className='mp-glint'
    dot.style.cssText='width:4px;height:4px;left:'+x+'px;top:'+previousY+'px'
    document.body.append(dot)
    dot.animate([{opacity:.63},{opacity:0}],{duration:320}).onfinish=()=>dot.remove()
  }
  previousY=y;return
 }
 const p=Math.min(1,Math.max(0,scrollY/225)),width=102-44*p
 const a=hero.getBoundingClientRect(),edge=w-host.offsetWidth/2-9
 const x=(document.querySelector('.hero-inner').getBoundingClientRect().right-100)*(1-p)+edge*p
 const height=Math.max(222,host.offsetHeight)
 const y=Math.max(102,Math.min(h-height-145,(a.top+a.height*.5)*(1-p)+p*(126+Math.max(0,h-height-290)*scrollY/Math.max(1,root.scrollHeight-h))))
 fly.style.width=width+'px'
 fly.style.transform='translate3d('+(x-width/2)+'px,'+(y-width*.438)+'px,0)'
 host.style.transform='translateY('+Math.min(h-height-98,y+width*.46+6)+'px)'
 if(previousX!=null&&!reduce.matches&&Math.hypot(previousX-x,previousY-y)>3&&t-glint>45){
 glint=t;const d=document.createElement('i');d.className='mp-glint';d.style.cssText='width:4px;height:4px;left:'+previousX+'px;top:'+previousY+'px';document.body.append(d)
 d.animate([{opacity:.48},{opacity:0}],{duration:260}).onfinish=()=>d.remove()
 }
 previousX=x;previousY=y
}
host.querySelector('.mp-hide').onclick=()=>{clearTimeout(timer);clearTimeout(autoTimer);land();clearTimeout(outingTimer);hidden=host.hidden=fly.hidden=true;back.hidden=false;root.classList.remove('mp-guide')}
back.onclick=()=>{hidden=host.hidden=fly.hidden=false;back.hidden=true;active=pending=sections.reduce((k,s,i)=>s.getBoundingClientRect().top<innerHeight*.42?i:k,0);mount();guide();schedule(350);buttons[0].focus({preventScroll:true})}
addEventListener('scroll',()=>{lastScroll=performance.now();if(pending!==active)settle();request()},{passive:true});addEventListener('resize',request)
narrow.addEventListener('change',mount)
const watcher=new MutationObserver(()=>{wake();request()})
document.querySelectorAll('#kontaktModal,#chatPanel').forEach(el=>watcher.observe(el,{attributes:true,attributeFilter:['class']}))
const sizes=new ResizeObserver(request)
sizes.observe(nav);sizes.observe(host);sizes.observe(document.body)
mount();guide(true)
})()
