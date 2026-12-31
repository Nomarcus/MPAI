(()=>{
if(document.querySelector('#milo-guide'))return
const image='data:image/webp;base64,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'
const subjects=['ett mejl','en agenda','en plan','ett utkast','en checklista','en rapport','en guide','en inbjudan','en rutin','en skiss','en sammanfattning','en mall','en text','en instruktion','ett förslag']
const formats=['Gör X kortare.','Gör X lättare att läsa.','Be om två versioner av X.','Be AI granska X.','Gör X till tre punkter.','Testa X på en nybörjare.','Förenkla språket i X.','Läs X högt innan du delar.','Ge X en tydlig rubrik.','Stryk upprepningar i X.','Välj målgrupp för X.','Be om frågor kring X.','Lägg ett exempel i X.','Kolla fakta i X.','Lyft det viktigaste i X.','Dela upp X i steg.','Sök efter luckor i X.','Be om ett utkast till X.','Be AI förtydliga X.','Byt ton i X.','Gör en mall av X.','Be AI korta X till 50 ord.','Skriv X med enkla ord.','Vem ska läsa X?']
const host=document.createElement('div')
host.id='milo-guide'
const dom=host.attachShadow({mode:'open'})
dom.innerHTML=`
<style>
:host{--g:#204d37;--paper:#faf8f1;--edge:max(14px,env(safe-area-inset-right));--base:max(15px,env(safe-area-inset-bottom));font:15px/1.45 system-ui,sans-serif;color:#20382b;text-align:left}
*{box-sizing:border-box}
[hidden],:host([hidden]){display:none!important}
button,input{font:inherit;color:inherit}
button{border:0;background:none;cursor:pointer;padding:0;touch-action:manipulation}
button:focus-visible,input:focus-visible{outline:3px solid #c69346;outline-offset:2px}
#launch,#box,#hint{position:fixed;right:var(--edge);z-index:181}
#launch{width:72px;height:68px;bottom:var(--base);line-height:0;border-radius:50%}
.face{display:block;position:relative;filter:drop-shadow(0 5px 5px #142b1944)}
img{display:block;width:100%}
.face:before,.face:after{position:absolute;content:"";background:#211c15;width:11%;height:19%;border-radius:50%;top:40%;left:42%;transform:rotate(-17deg);opacity:0}
.face:after{left:64%;top:31%}
@media(prefers-reduced-motion:no-preference){
.face{animation:float 3.8s ease-in-out infinite}
.face:before,.face:after{animation:blink 6s infinite}
@keyframes blink{0%,88%,92%,100%{opacity:0}89%,91%{opacity:1}}
@keyframes float{50%{transform:translateY(-5px) rotate(4deg)}}
#launch:hover .face{animation-play-state:paused}
#box,#hint,.reply{animation:rise .17s ease-out}
@keyframes rise{from{opacity:0;transform:translateY(6px)}}
}
#hint,#box{bottom:calc(var(--base) + 77px);background:var(--paper);border:1px solid #24483224;box-shadow:0 12px 40px #192e202b;border-radius:20px;overflow:hidden}
#hint{width:min(245px,88vw);display:flex;align-items:flex-start;font-size:14px;border-bottom-right-radius:5px}
#thought{padding:13px 0 13px 15px;text-align:left;flex:1}
#quiet,#close,#reset{width:36px;height:38px;font-size:22px;flex:none}
#box{width:min(370px,calc(100vw - 28px));height:min(495px,calc(var(--vh,100dvh) - 115px));display:flex;flex-direction:column;z-index:182}
header{display:flex;align-items:center;padding:12px;background:var(--g);color:#fff;gap:6px}
header img{width:42px}
header div{flex:1}
strong{font:700 21px Georgia,serif}
small{display:block;font-size:12px;color:#e3eddf}
#log{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:16px 13px 6px;scrollbar-width:thin}
.reply,.mine{width:fit-content;max-width:92%;border-radius:15px;padding:10px 13px;margin:0 0 10px;overflow-wrap:anywhere;white-space:pre-line}
.reply{background:#e8ecdf;border-bottom-left-radius:3px}
.mine{background:var(--g);color:white;margin-left:auto;border-bottom-right-radius:3px}
#choices{display:flex;flex-wrap:wrap;gap:6px;margin:5px 0 10px}
#choices button{border:1px solid #97af9b;color:#194b31;border-radius:17px;padding:7px 11px;font-size:14px;background:white;text-align:left}
#choices button:hover{background:#dae6d6}
footer{padding:10px 12px;border-top:1px solid #22412a22;background:#fff}
#contact{display:block;margin:7px auto 0;color:var(--g);font-size:14px;padding:4px;text-decoration:underline;text-underline-offset:3px}
@media(max-width:600px){#launch{width:59px;height:56px}#hint,#box{bottom:calc(var(--base) + 65px)}#box{height:min(475px,calc(var(--vh,100dvh) - 95px))}}
@media(max-height:560px){#box{bottom:8px;height:calc(var(--vh,100dvh) - 16px)}}
:host(.keyboard) #box{bottom:calc(100vh - var(--vv-end) + 6px);height:calc(var(--vh) - 12px)}
:host(.keyboard) header{padding:4px 10px}
:host(.keyboard) footer{padding:5px 10px}
</style>
<button id="launch" aria-label="Öppna chatten med Milo" aria-expanded="false" aria-controls="box"><span class="face"><img src="${image}" alt=""></span></button>
<div id="hint" hidden><button id="thought"></button><button id="quiet" aria-label="Stäng av tips under besöket">×</button></div>
<section id="box" role="dialog" aria-labelledby="name" hidden>
<header><img src="${image}" alt=""><div><strong id="name">Milo</strong><small>MPAI:s guide · Förberedda svar</small></div><button id="reset" title="Börja om" aria-label="Börja om">↺</button><button id="close" aria-label="Stäng chatten">×</button></header>
<div id="log" tabindex="0"><div id="thread" role="log" aria-live="polite"></div><div id="choices"></div></div>
<footer><button id="contact">Kontakta Marcus →</button></footer>
</section>`
const $=s=>dom.querySelector(s),box=$('#box'),launch=$('#launch'),hint=$('#hint'),log=$('#log'),thread=$('#thread'),choices=$('#choices')
const home=['AI för företag','Lära mig AI','Tjänster','Visa projekt','AI-tips','Pris']
let topic='',bag=[],quiet=false,timeout,hideTimer,lastHint=-Infinity,seen=new Set()
function append(text,kind){
 const row=document.createElement('div');row.className=kind;row.textContent=text;thread.append(row)
 if(thread.children.length>70)thread.firstChild.remove()
}
function answer(text,buttons=home,next=topic){
 if(focus&&next!==focus[0])focus=null
 topic=next
 append(text,'reply');choices.replaceChildren()
 for(const label of new Set([...buttons,...(buttons===home||buttons.includes('Meny')?[]:['Meny'])])){
  const button=document.createElement('button');button.textContent=label;button.onclick=()=>say(label);choices.append(button)
 }
 log.scrollTop=log.scrollHeight
}
function reset(){
 focus=null;turn=0
 thread.replaceChildren()
 answer('Hej, jag är Milo! Jag håller på att lära mig AI. En riktigt smart AI kommer snart!\n\nVälj ett ämne så länge.',home,'')
}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
const topics=[
 ['excel',/excel|kalkyl|formel|pivot|csv/, 'Prova att beskriva kolumnerna och vilket resultat du vill se. Be om en formel och testa den på tre rader där du vet svaret.','Jag har datum i A och belopp i B. Hur får jag summan per månad? Förklara varje steg.','Be om ett testfall med en tom cell och ett med ett negativt belopp.'],
 ['slides',/powerpoint|presentation|bildspel|slides/,'Börja med vad publiken ska kunna göra efteråt. Be om en disposition innan du skapar bilderna.','Skissa fem bilder för en personalträff om AI. Ge varje bild en huvudpoäng och en fråga till gruppen.','Be om ett kort talarstöd till varje bild. Läs det högt och stryk det som låter stelt.'],
 ['mail',/outlook|mejl|mail|e-?post|inkorg/,'Vad vill du att mottagaren ska göra? Ge AI det målet och tre stödord så får du ett första utkast.','Skriv ett vänligt mejl på högst 70 ord. Vi behöver flytta tisdagens möte till torsdag. Be om bekräftelse.','Be om två ämnesrader. Välj den som gör nästa steg tydligast.'],
 ['meeting',/mote|anteckning|protokoll|teams\b|dagordning/,'Be AI skilja beslut från sådant ni bara diskuterade. Kontrollera sedan ansvarig och datum.','Gör en lista med beslut, ansvarig och deadline. Skriv ”saknas” när något är oklart. Underlag: Vi testar i maj. Lisa tar fram ett förslag.','Före mötet kan du be om en agenda med ett önskat beslut för varje punkt.'],
 ['word',/\bword\b|korrektur|skriva om|klarsprak|forbattra text/,'Ge texten en mottagare. Be om ett förslag där alla datum och belopp är oförändrade.','Skriv om ”Återkoppling emotses senast fredag” så att det blir tydligt vad läsaren ska göra.','Be om en lista över ändringarna så att du kan granska dem en i taget.'],
 ['report',/rapport|sammanfatt|lang text|pdf|dokument/,'Bestäm vad läsaren behöver veta. Be om huvudbudskap, öppna frågor och vad som behöver följas upp.','Sammanfatta underlaget i tre punkter. Ange vilket stycke varje punkt bygger på. Markera det som är osäkert.','Välj en viktig siffra och leta upp den i originalet innan du delar sammanfattningen.'],
 ['social',/facebook|linkedin|instagram|marknadsfor|sociala medier|inlagg/,'Beskriv en konkret händelse och vem du vill nå. Börja gärna med en mening du själv skulle använda.','Ge mig tre öppningar till ett inlägg om vår första workshop. Undvik säljspråk och hitta inte på resultat.','Läs upp texten. Byt ut ord som du aldrig skulle säga i ett samtal.'],
 ['agent',/agent|automatis|automation|arbetsflode|rutin/,'En AI-agent kan arbeta i flera steg mot ett mål. Börja med en liten uppgift där du granskar resultatet innan något skickas.','Tänk dig en offertförfrågan. En agent kan plocka ut önskemål, markera luckor och föreslå ett svar som du godkänner.','Skriv ned vad som startar arbetet, vilka uppgifter som behövs och när en människa måste ta över.'],
 ['school',/larare|rekt(o|ö)r|skola|pedagog|\bapt\b|undervisning/,'På en träff för skolpersonal kan ni prova att anpassa samma förklaring till olika åldrar. Använd påhittade elevexempel.','Förklara vattnets kretslopp för årskurs 3 och 6. Avsluta med en kontrollfråga för varje årskurs.','Låt kollegorna granska om begreppen är rätt och om frågorna faktiskt mäter förståelse.'],
 ['leader',/ledning|ledare|chef|strategi|beslutsunderlag/,'Välj en process med tydlig ansvarig. Bestäm hur ni följer upp tidsåtgång och kvalitet innan ni börjar.','Gör ett beslutsunderlag för ett litet AI-test. Beskriv mål, risker, ansvarig och när vi ska avbryta.','Jämför ett vanligt arbetspass med ett AI-stött. Räkna in tiden för granskning.'],
 ['public',/kommun|offentlig|forvaltning/,'Utgå från ett publicerat dokument och ett godkänt verktyg. Prova att göra informationen enklare att förstå.','Gör en lättläst sammanfattning av en offentlig mötesagenda. Behåll datum och kontaktvägar.','Be en kollega kontrollera att texten behåller originalets innebörd.'],
 ['private',/privatperson|hemma|vardag|familj|fritid/,'Du kan börja med något vardagligt, som att planera en utflykt eller förklara ett svårt ord.','Planera en regnig lördag för fyra personer. Ge mig tre kostnadsfria aktiviteter inomhus.','Lägg till ett villkor i taget och se hur förslagen ändras.'],
 ['prompt',/prompt|instruktion|hur fragar|stalla frag|bra fraga/,'Berätta vad du vill få gjort, vem det är till och hur svaret ska se ut. Ge gärna ett kort exempel.','Jag ska förklara AI för en nybörjare. Ge mig en vardagsjämförelse på tre meningar. Ställ en fråga om något saknas.','Om svaret blir för allmänt, be om ett konkret exempel från din bransch.'],
 ['errors',/hallucin|hittar pa|lita pa|felaktig|kallkrit|faktakoll/,'AI kan låta säker även när den har fel. Kontrollera namn, siffror och viktiga påståenden mot originalet.','Vilka delar av ditt svar bygger direkt på texten jag gav dig? Visa styckena och markera egna antaganden.','Öppna källan själv och läs sammanhanget. En länk i ett svar är ingen garanti.'],
 ['start',/nyborjar|borja med|komma (i ?gang|igang)|kommer (?:jag |vi |man )?i ?gang|starta med|forsta steget|^sjalv$/,'Välj en uppgift som tar tio minuter. Prova med ett påhittat exempel och jämför med hur du brukar göra.','Gör om en rörig inköpslista till en lista sorterad efter avdelning. Fråga mig om något är oklart.','Testa samma fråga med en tydlig längdgräns. Blev svaret mer användbart?'],
 ['service',/kundtjanst|kundservice|kundfrag|support/,'Börja med fem vanliga frågor och era godkända svar. Låt en människa kontrollera förslagen innan de används.','Skriv ett vänligt svar om en försenad leverans. Lova inget nytt datum och fråga bara efter det som behövs.','Testa en fråga som saknar svar. Då ska guiden hänvisa vidare, inte gissa.'],
 ['idea',/ideer|brainstorm|produktide|affarside/,'Beskriv ett problem och vem som har det. Be om flera billiga sätt att testa en lösning.','Ge tre sätt att testa intresset för en ny tjänst utan att bygga den först. Vad kan vi lära oss på en vecka?','Välj den idé som går snabbast att prova med en verklig användare.'],
 ['plan',/planera|veckoplan|projektplan|prioriter/,'Börja med det som måste vara klart och när. Be sedan om en plan med luft för oväntade uppgifter.','Jag har två timmar och fem uppgifter. Fråga först efter tidsfrister och föreslå sedan en rimlig ordning.','Be om en reservplan om den viktigaste uppgiften tar dubbelt så lång tid.'],
 ['language',/oversatt|engelska|andra sprak/,'Ange målgrupp och ton. Markera namn och facktermer som ska behållas.','Översätt texten till enkel engelska för en ny kund. Lista uttryck som kan tolkas på flera sätt.','Låt någon som kan språket granska viktiga texter.'],
 ['visual',/bilder|bildgener|skapa en bild|gora en bild/,'Beskriv motivet, miljön, ljuset och var bilden ska användas. Ange också var du behöver tom yta för text.','Skapa en liggande bild av ett ljust mötesrum i Småland. Mjukt morgonljus och fri yta till vänster för rubriken.','Ändra en detalj åt gången, till exempel ljuset, så är det lättare att jämföra.']
]
let focus=null,turn=0
function explain(row,step){
 focus=row;turn=step
 return answer((step===1?'Prova att skriva så här: ”':'')+row[step+2]+(step===1?'”':''),[step===1?'Nästa tips':'Visa exempel',step===0?'Ett tips till':'Till ämnet','Meny'],row[0])
}

function say(raw){
 const q=norm(raw).replace(/[^a-z0-9 -]/g,' ').replace(/ +/g,' ').trim().replace(/chat gpt/g,'chatgpt').replace(/co pilot|copliot|copilott/g,'copilot').replace(/utbilning|utbildnig/g,'utbildning').replace(/work shop|wokshop/g,'workshop').replace(/kosstar|kosttar/g,'kostar').replace(/foraldra hjalpen/g,'foraldrahjalpen')
 if(!q){if(raw.trim())answer('Skriv gärna ett ämne, till exempel Excel eller utbildning.');return}
 append(raw,'mine')
 const match=re=>re.test(q)
 const labels=['Excel','PowerPoint','Outlook','Möten','Word','Rapporter','Sociala medier','AI-agenter','Skola','Ledning','Kommun','Vardag','Prompter','Källkritik','Kom igång','Kundservice','Idéer','Planering','Översättning','Bilder']
 if(raw==='AI-tips')return answer('Vad vill du ha tips om?', ['Kontorsverktyg','Jobb och skola','Kreativitet','AI-grunder','Meny'],'tips')
 const groups={'Kontorsverktyg':[0,1,2,3,4,5],'Jobb och skola':[7,8,9,10,15],'Kreativitet':[6,16,17,18,19],'AI-grunder':[11,12,13,14]}
 if(Object.hasOwn(groups,raw))return answer('Välj ett område.', [...groups[raw].map(i=>labels[i]),'AI-tips','Meny'],'tips')
 if(labels.includes(raw))return explain(topics[labels.indexOf(raw)],0)
 const options=['Tjänster','Pris','Kontakt']
 if(match(/(mejl|mail|e-post).*(marcus|adress)|marcus.*(mejl|mail|e-post)/))return answer('Du når Marcus på marcus.mpai@gmail.com. Du kan också välja Kontakta Marcus här nedanför.', ['Meny'])
 if(match(/utbild|workshop|kurs/))topic='team'
 if(match(/forelas|ai just nu/))topic='talk'
 if(match(/policy|radgiv/))topic='policy'
 if(match(/^oppna /)){
  const id={'oppna foraldrahjalpen':'foraldrahjalpen','oppna buskalendern':'buskalendern','oppna slaktforskning':'slaktforskning','oppna klamp':'klamp'}[q]
  const target=document.getElementById(id)
  if(target){toggle(false);target.open=true;target.scrollIntoView({block:'start'});target.querySelector('summary')?.focus({preventScroll:true});return}
 }
 if(!match(/hur betalar|hur mycket tid/)&&match(/\b(pris|kost|betala|gratis|offert|avgift|dyrt|arvode|budget|hur mycket|vad tar ni|vad tar marcus)/)){
  if(match(/foraldrahjalp|klamp|buskalender|licens|abonnemang/))return answer('Jag har ingen aktuell prislista för det. Kontrollera priset direkt hos tjänsten eller fråga Marcus.', ['Visa projekt','Kontakt'])
  const item={team:'utbildningen',talk:'föreläsningen',business:'ert upplägg',policy:'rådgivningen'}[topic]||'uppdraget'
  return answer('Första samtalet på 20 minuter är kostnadsfritt. Marcus lämnar ett prisförslag för '+item+' innan du bestämmer dig.', ['Boka samtal','Hur går det till?','Meny'])
 }
 if(match(/^(meny|borja om|hem|tillbaka)$/)){focus=null;return answer('Vad vill du kika på?',home,'')}
 if(focus&&match(/^(ja|ja tack|visa exempel|exempel|ge mig ett exempel|visa mig|hur da|kan du visa|kan du ge ett exempel|ett tips till|mer|fler tips|nasta tips|till amnet|beratta mer)$/))return explain(focus,q==='till amnet'?0:/tips|mer/.test(q)?(turn===2?0:2):1)
 if(match(/^(nej|nej tack|annat|nagot annat|byt amne)$/)){focus=null;return answer('Okej, vi byter ämne. Vad passar bättre?',home,'')}
 if(match(/^(exempel|visa exempel|ge mig ett exempel|ja|ja tack|beratta mer|hur da|mer)$/)){
  if(topic==='business')return explain(topics.find(r=>r[0]==='meeting'),0)
  if(topic==='team')return answer('En workshop kan börja med att alla får samma fiktiva mejl. Ni provar olika instruktioner och jämför resultaten.', ['Mejl','Pris','Boka samtal'],'team')
  if(topic==='talk')return answer('En föreläsning kan visa hur man får ut beslut ur mötesanteckningar och hur man granskar resultatet.', ['Möten','Pris'],'talk')
  return answer('Vad vill du se ett exempel på?', ['Mejl','Excel','En bra prompt','Visa projekt'])
 }
 if(match(/boka|kontakt|ringa|telefon|hor av|fa tag i|nar jag marcus|mejla marcus|maila marcus/))return answer('Välj ”Kontakta Marcus” längst ner för att föreslå en tid. Du kan också mejla marcus.mpai@gmail.com eller ringa 079-356 29 46. Chatten skickas inte med.', ['När kan vi ses?','Pris','Meny'])
 if(match(/hur betalar|faktura|swish|betalning/))return answer('Du kan betala med Swish eller faktura. Marcus skickar betalningsinstruktionerna via mejl.', ['Pris','Kontakt'])
 if(match(/hur lang|hur mycket tid|hur manga (minuter|timmar)|tidsatgang/))return answer(/forsta|samtal/.test(q)?'Första samtalet tar 20 minuter.':topic==='talk'?'AI just nu tar ungefär 60 minuter.':topic==='team'?'Längden på en workshop beror på vad ni vill öva på. Berätta hur mycket tid ni har så kan Marcus föreslå ett upplägg.':'Ett första samtal tar 20 minuter. Föreläsningen AI just nu tar ungefär en timme.', ['Pris','Boka samtal'])
 if(match(/hur manga deltagare|gruppstorlek|hur manga kan|vi ar \d+/))return answer('Berätta hur många ni är och om alla ska öva själva. Marcus kan då föreslå ett upplägg för gruppen.', ['Workshop','Kontakt'],'team')
 if(match(/forkunskap|kunna nagot|teknisk|behover jag kunna/))return answer('Du behöver inga AI-förkunskaper. Ta gärna med en uppgift du tycker är krånglig så har ni något konkret att börja med.', ['Nybörjare','Boka samtal'])
 if(match(/skillnad|jamfor/)&&match(/workshop|forelas/))return answer('Välj en föreläsning för en gemensam överblick. Välj en workshop om deltagarna ska prova själva och få återkoppling.', ['Föreläsning','Workshop'])
 if(match(/lagras|sparas|sparar du|minns du|laser marcus/))return answer('Jag håller kvar samtalet i den här sidan tills du laddar om eller börjar om. Marcus får inte dina chattmeddelanden. Kontaktformuläret är separat.', ['Kontakt','Meny'])
 if(match(/vad (ar|betyder) (ai|artificiell intelligens)$|forklara ai$/))return answer('AI är ett samlingsnamn för teknik som kan lösa uppgifter som att känna igen mönster eller skapa text. Ett exempel är att göra en lång text kortare.', ['Sammanfatta','En bra prompt','Nybörjare'])
 if(match(/generativ ai/))return answer('Generativ AI skapar till exempel text eller bilder utifrån instruktioner. Börja gärna med en liten uppgift där du kan bedöma svaret.', ['En bra prompt','Skapa en bild'])
 if(match(/^(vad kan du|vad kan milo|hjalp mig|hjalp|vad kan ni|hur kan ni)( hjalpa (mig|oss) med| gora)?$/))return answer('Jag kan visa vad Marcus erbjuder och ge dig ett exempel att prova direkt. Vad vill du göra?', ['Spara tid','En bra prompt','Visa projekt','Tjänster'])
 if(match(/sweden|ljungby|vaxjo|varnamo|almhult|halmstad|pa plats|distans|digitalt|online|kvall|helg/))return answer('Marcus utgår från Ljungby och arbetar både digitalt och på plats. Fråga honom om en viss ort eller tid. Kvällar och helger är ofta möjliga.', ['Boka samtal','Pris'])
 if(match(/licens|abonnemang|konto/))return answer('Det beror på verktyget och vilka funktioner ni vill testa. Berätta vad ni redan har tillgång till innan ni väljer upplägg.', ['Copilot','Workshop','Kontakt'])
 if(match(/\b(ai|egen) (app|hemsida)|bygga|utveckla|hemsida|webbsida/))return answer('Vilket problem ska lösningen lösa och vem ska använda den? Marcus kan hjälpa dig att undersöka en första enkel version.', ['Visa projekt','Boka samtal'])
 if(match(/vad ar chatgpt|hur anvander jag chatgpt/))return answer('ChatGPT är ett verktyg där du kan skriva en fråga och arbeta vidare med svaret. Testa att ange mål, mottagare och format.', ['En bra prompt','Mejl','Workshop'])
 if(match(/vad ar copilot|hur anvander jag copilot/))return answer('Microsoft 365 Copilot ger AI-stöd i arbetsverktyg. Vad vill du prova? Funktionerna beror på er licens.', ['Excel','Word','PowerPoint','Outlook'])
 if(!match(/workshop|forelas|utbild|policy|integritet|kanslig|kunddata|foraldrahjalp|buskalender|slaktforsk|klamp|vem ar|vem driver/)){
  const row=topics.find(r=>r[1].test(q))
  if(row)return explain(row,0)
 }
 if(match(/vad ar mpai|vad star mpai for/))return answer('MPAI står för Marcus Petersson AI. Marcus driver företaget i Ljungby och hjälper människor att använda AI i praktiken.',options,'about')
 if(match(/^(hej|hej hej|hejsan|halla|tjena|god morgon|god kvall|tja|hello|hi)( milo)?$/))return answer('Hej! Jag är Milo. Vad vill du veta mer om?',home,'')
 if(match(/^(bra|tack|tack sa mycket|toppen|tack milo|perfekt|okej|ok)$/))return answer('Säg gärna till om du vill testa något mer!',home,'')
 if(match(/med kollegor|tillsammans/))return answer('Välj en återkommande uppgift och låt alla testa samma exempel. Jämför sedan både tiden och kvaliteten. Marcus kan leda övningen hos er.', ['Boka samtal','Pris','Meny'],'team')
 if(match(/sjalv|nyborjare|komma igang|borja med/))return answer('Prova med en påhittad text. Be AI göra den lättare att läsa och förklara vad som ändrades. Vill du testa något mer?', ['Mejl','Möten','Fler tips','Meny'],'self')
 if(match(/mejl|mail|e-post/))return answer('Testa att skriva ”Gör ett kort och vänligt mejl av mina tre stödord. Fråga mig om något saknas.” Läs igenom innan du skickar.', ['Fler tips','Workshop','Meny'],'business')
 if(match(/mote|protokoll|anteckning/))return answer('Prova med påhittade mötesanteckningar. Be AI lista beslut, ansvarig och tidsfrist. Skriv att okända uppgifter ska lämnas tomma.', ['Rapporter','Workshop','Meny'],'business')
 if(match(/rapport|sammanfatt/))return answer('Be om en mall med tre rubriker – vad som hänt, vad som återstår och vilka beslut som behövs. Kontrollera alla siffror själv.', ['Mejl','Workshop','Meny'],'business')
 if(match(/^(borja om|meny|tillbaka|hem)$/))return answer('Vad vill du kika på?',home,'')
 if(match(/kontakt|boka|mejladress|telefon|ringa|e-postadress|prata med marcus|na marcus|^mailadress/))return answer('Välj ”Kontakta Marcus” längst ner för att öppna formuläret. Du kan också mejla marcus.mpai@gmail.com eller ringa 079-356 29 46. Inget från chatten skickas med.', ['När kan vi ses?','Meny'])
 if(match(/var finns|ljungby|plats|digitalt|kvall|helg|nar kan|var haller|var bor|var ligger/))return answer('Marcus finns i Ljungby i Småland. Ni kan ses digitalt eller på plats, ofta även på kvällar och helger.', ['Boka samtal','Meny'])
 if(match(/hur lang|hur gar|forsta samtal|nasta steg|upplagg/))return answer(topic==='talk'&&match(/hur lang/)?'Föreläsningen AI just nu tar ungefär 60 minuter.':'Ni börjar med 20 minuter om vad du vill få gjort. Om AI passar får du ett förslag och väljer själv om du vill fortsätta.', ['Boka samtal','Pris','Meny'])
 if(match(/foraldra|lax|skolarbet/))return answer('Med Föräldrahjälpen kan du fota en läxa, ange årskurs och få hjälp att förklara uppgiften för barnet steg för steg.', ['Öppna Föräldrahjälpen','Visa projekt'],'parent')
 if(match(/buskalender|nisse|julbus/))return answer('Buskalendern blev en digital adventskalender för pedagoger. Den fick 2 116 nedladdningsklick. Vill du läsa hur den spreds?', ['Öppna Buskalendern','Visa projekt'],'bus')
 if(match(/slakt|kyrkbok/))return answer('Marcus använde AI för att strukturera en släktkarta över åtta generationer. Uppgifterna behöver kontrolleras mot originalkällorna.', ['Öppna släktforskning','Visa projekt'],'family')
 if(match(/klamp|clamp|spel|viking/))return answer('Klamp är ett rytmspel där du svarar på en vikingahövdings rytm. Det finns ett kort spelklipp på sidan.', ['Öppna Klamp','Visa projekt'],'game')
 if(match(/projekt|byggt|referens|case|skapat/))return answer('Här är fyra saker Marcus har byggt eller arbetat med. Vilken är du nyfiken på?', ['Föräldrahjälpen','Buskalendern','Släktforskning','Klamp'],'projects')
 if(match(/forelas|ai just nu/))return answer('AI just nu är en föreläsning på ungefär en timme. Marcus visar vad som händer inom AI med exempel för er verksamhet.', ['Pris','Boka samtal','Meny'],'talk')
 if(match(/policy|sakerhet|gdpr|integritet|kanslig|kunddata/))return answer('Marcus hjälper er att sätta riktlinjer för vilka verktyg och uppgifter som får användas. Använd påhittade exempel när du beskriver ert behov här.', options,'policy')
 if(match(/gemini|claude|grok/))return answer('Marcus visar flera AI-verktyg i sina utbildningar. Vilket arbetsmoment vill du prova?', ['Mejl','Rapporter','Workshop'])
 if(match(/copilot|chatgpt/))return answer('Copilot kan ge stöd i Microsoft 365. ChatGPT är en fristående tjänst. Vilket som passar beror på era uppgifter, licenser och regler. Marcus kan visa båda.', ['Workshop','Pris','Meny'],'team')
 if(match(/utbild|workshop|team|kolleg|kurs|lara|skola|personal/))return answer('På en workshop provar ni AI med egna arbetsuppgifter. Vill du lära dig själv eller tillsammans med kollegor?', ['Själv','Med kollegor','Pris'],'team')
 if(match(/tjanst|erbjud|vad gor|vad kan marcus|vad ar mpai|radgiv/))return answer('Marcus hjälper till med konkreta problem, utbildningar, föreläsningar och råd om AI. Vad passar dig?', ['AI för företag','Workshop','Föreläsning','AI-policy'],'services')
 if(match(/foretag|jobb|spara tid|verksamhet|automati|admin|effektiv/))return answer('Vad tar mest tid en vanlig arbetsvecka? Välj en uppgift så får du ett exempel att testa.', ['Mejl','Möten','Rapporter','Workshop'],'business')
 if(match(/marcus|vem driver|vem star bakom/))return answer('Marcus Petersson driver MPAI i Ljungby. Han hjälper privatpersoner, företag och organisationer att använda AI i vardagen.',options,'about')
 if(match(/vem ar du|milo|sprakmodell|ar du en|hur fungerar du/))return answer('Jag är Milo, en lokal guide med förberedda svar. Jag känner igen ämnen och minns dina val så länge fliken är öppen.',home)
 if(match(/tips|ovning|inspiration/)){
  if(!bag.length)bag=formats.flatMap(f=>subjects.map(s=>f.replace('X',s)))
  return answer(bag.splice(Math.floor(Math.random()*bag.length),1)[0],['Fler tips','Meny'])
 }
 if(match(/tack|hej da/))return answer('Tack själv! Jag finns här om du vill fråga något mer.',home,'')
 if(match(/^(hej|hejsan|halla|tjena|god morgon)[!. ]*$/))return answer('Hej! Vad är du nyfiken på?',home,'')
 return answer('Jag är inte säker på vad du menar. Jag kan till exempel svara på frågor om utbildningar, projekt och det första samtalet.', ['Tjänster','Visa projekt','Boka samtal','Meny'])
}
function fit(){
 const v=window.visualViewport
 if(!v)return
 host.style.setProperty('--vh',v.height+'px')
 host.style.setProperty('--vv-end',(v.height+v.offsetTop)+'px')
 host.classList.toggle('keyboard',innerHeight-v.height>110)
}
function clearHint(){clearTimeout(timeout);clearTimeout(hideTimer);hint.hidden=true}
function toggle(open){
 clearHint();box.hidden=!open;launch.setAttribute('aria-expanded',String(open))
 launch.setAttribute('aria-label',open?'Stäng chatten med Milo':'Öppna chatten med Milo')
 if(open){
  quiet=true;fit();log.scrollTop=thread.childElementCount===1?0:log.scrollHeight
  $('#close').focus({preventScroll:true})
 }else launch.focus({preventScroll:true})
}
$('#reset').onclick=()=>{reset();log.scrollTop=0;choices.firstElementChild.focus({preventScroll:true})}
$('#close').onclick=()=>toggle(false)
launch.onclick=()=>toggle(box.hidden)
$('#thought').onclick=()=>toggle(true)
$('#quiet').onclick=()=>{quiet=true;clearHint()}
$('#contact').onclick=()=>{toggle(false);window.openModal()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){clearHint();if(!box.hidden)toggle(false)}})
document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(host)){clearHint();if(!box.hidden)toggle(false)}})
const tips=['Hej, jag är Milo! Välj ett ämne så hjälper jag dig.','Vad tar tid varje vecka? Jag kan ge dig ett exempel.','Marcus finns i Ljungby och hjälper dig även digitalt.','Vill du jämföra en workshop och en föreläsning?','Första samtalet tar 20 minuter och är gratis.','Nyfiken på hur Marcus byggde sina projekt?','Välj ett ämne så guidar jag dig.','Undvik känsliga uppgifter i kontaktformuläret.']
const areas=[document.querySelector('.hero'),...document.querySelectorAll('section[id]')]
function idle(){
 clearHint()
 if(quiet||host.hidden||!box.hidden||document.hidden||seen.size>=3)return
 timeout=setTimeout(()=>{
  if(quiet||host.hidden||!box.hidden||document.hidden||innerHeight<480||Date.now()-lastHint<30000)return
  const i=areas.reduce((k,s,j)=>s.getBoundingClientRect().top<innerHeight*.45?j:k,0)
  if(seen.has(i)||!tips[i])return
  $('#thought').textContent=tips[i];hint.hidden=false
  const r=hint.getBoundingClientRect()
  if([...document.querySelectorAll('a,button,summary,input,iframe,video')].some(el=>{const b=el.getBoundingClientRect();return b.width&&b.bottom>r.top&&b.top<r.bottom&&b.left<r.right&&b.right>r.left})){hint.hidden=true;return}
  lastHint=Date.now();seen.add(i);hideTimer=setTimeout(clearHint,5100)
 },2400)
}
const modal=document.getElementById('kontaktModal')
function modalState(){
 host.hidden=modal.classList.contains('open')
 if(host.hidden){clearHint();box.hidden=true;launch.setAttribute('aria-expanded','false');launch.setAttribute('aria-label','Öppna chatten med Milo')}
}
new MutationObserver(modalState).observe(modal,{attributes:true,attributeFilter:['class']})
window.visualViewport?.addEventListener('resize',fit)
window.visualViewport?.addEventListener('scroll',fit)
window.addEventListener('scroll',idle,{passive:true})
document.addEventListener('visibilitychange',idle)
reset();modalState()
document.body.append(host)
document.getElementById('chatFab')?.remove()
document.getElementById('chatPanel')?.remove()
idle()
})()

