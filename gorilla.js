// Rules: https://www.esrb.org/blog/a-parents-guide-to-gorilla-tag/
// Movement and maps: https://store.steampowered.com/app/1533390/Gorilla_Tag/
// Origins: https://www.anotheraxiom.com/news-posts/gorilla-tag-comes-to-the-meta-quest-store
const tagRounds=['Klara, färdiga, kör!','Gissa kartan','Vem jagar vem?','Expertrundan']
const tagQuiz=[
 ['Vilken lek har gett Gorilla Tag sitt namn?','Kurragömma|Kull|Hela havet stormar',2,'Tag betyder kull på engelska. Det gäller att kulla eller komma undan!'],
 ['Hur tar du fart i Gorilla Tag?','Med händer och armar|Med en gaspedal|Med en styrspak',1,'Du skjuter ifrån med händerna för att ta dig fram.'],
 ['Du vill hoppa uppåt. Vad gör du med händerna i spelet?','Klappa två gånger|Vinka åt sidan|Tryck ifrån mot marken',3,'När du trycker marken nedåt får du fart uppåt.'],
 ['Vad heter valutan som du kan skaffa hattar för?','Banana Bucks|Shiny Rocks|Jungle Coins',2,'Shiny Rocks är spelets valuta för bland annat hattar.'],
 ['Du vill hoppa mellan grenar högt över marken. Vilken klassisk karta väljer du?','Forest|Beach|City',1,'I Forest kan du ta dig från gren till gren utan att nudda marken.'],
 ['Vattenfall, sand och palmer! Vilken karta är vi på?','Caves|Mountains|Beach',3,'På Beach kan du både bada och åka linbana.'],
 ['Var passar bilden av de röda klipporna bäst?','City|Canyons|Forest',2,'Canyons är ökenkartan med höga klippväggar.'],
 ['Du susar fram på is bland snöiga backar. Var är du?','Mountains|Caves|Beach',1,'På Mountains gäller det att hålla styr på farten i isbackarna.'],
 ['Du blir kullad i Infection. Vad gör du nu?','Väntar på nästa runda|Byter karta|Hjälper till att jaga',3,'Nu är du också smittad och jagar de andra!'],
 ['Ni är sex spelare i Infection. Två är smittade. Hur många återstår att kulla?','Tre|Fyra|Fem',2,'Sex minus två blir fyra. När alla är smittade är rundan slut.'],
 ['Vad får du reda på av klockan i Hunt?','Vem du ska jaga|Vem som jagar dig|Var nästa bana ligger',1,'Klockan visar ledtrådar om ditt mål, som namn och färg.'],
 ['Vad skjuter du färgbollar med i klassiska Paintbrawl?','En vattenpistol|En kanon|En slangbella',3,'Du siktar med slangbellan på det andra lagets ballonger.'],
 ['Vilka två lagfärger möts i klassiska Paintbrawl?','Rött och grönt|Blått och orange|Gult och lila',2,'Ett blått och ett orange lag försöker spräcka varandras ballonger.'],
 ['Vad kan en isgorilla göra i klassiska Hunt?','Sakta ner andra|Frysa hela kartan|Byta plats med sitt mål',1,'När en isgorilla kullar någon tappar den spelaren fart.'],
 ['Vilket smeknamn använder spelets skapare Kerestell Smith?','Echo|Frost|Lemming',3,'Lemming var ensam utvecklare när han började bygga Gorilla Tag.'],
 ['Vilket år kom Gorilla Tag först till Steam och App Lab?','2019|2021|2023',2,'Spelet kom ut i en tidig version 2021. Två år senare firade det tvåårskalas!']
]
const tagArt=(()=>{
 const night='#17233c',leaf='#178761',lime='#9be860',sun='#ffce55',light='#fff9da',red='#ff5a52',sea='#13b9d1',purple='#9054cf'
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const p=(d,f,s='none',w=1)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>'
 const l=(d,s,w=4)=>p(d,'none',s,w)
 const o=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'
 const b=(x,y,w,h,f,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>'
 const g=(t,body)=>'<g transform="'+t+'">'+body+'</g>'
 const text=(x,y,str,size,f=light)=>'<text x="'+x+'" y="'+y+'" fill="'+f+'" text-anchor="middle" font-family="Arial" font-size="'+size+'" font-weight="900">'+str+'</text>'
 const rays=repeat(24,i=>g('rotate('+15*i+' 200 100)',p('M200 100L177 -145H222Z','#ffffff20')))
 const field=o(314,48,31,sun)+p('M0 95Q93 41 210 99T400 79V200H0',leaf)+p('M0 122Q158 77 400 139V200H0',lime)
 const tree=(x,y,s)=>g('translate('+x+' '+y+') scale('+s+')',p('M-12 140L-6 28H9L16 140Z','#783c34')+l('M0 95L42 61M0 76L-37 44','#783c34',9)+o(-30,32,31,leaf)+o(28,32,33,leaf)+o(0,6,40,'#46bc58')+o(-8,-3,25,lime))
 const hand=g('translate(-50 -70)',b(14,54,76,71,sun,29)+repeat(4,i=>b(14+i*19,[23,6,12,27][i],17,69,sun,9))+l('M28 103L0 71',sun,20)+b(26,116,54,20,light,6))
 const gem=p('M-48 -10L-27 -34H26L48 -10L0 39Z',sea,night,5)+p('M-48 -10H48L26 -34H-27Z','#99fff1')+p('M-16 -10L0 -34L17 -10L0 39Z',light)
 const palm=p('M-5 110Q18 48 0 0L9 0Q35 59 12 110Z','#914827')+repeat(6,i=>g('rotate('+(i*36-78)+')',p('M0 0Q30 -49 70 -15Q35 -20 0 0',i%2?leaf:'#53b94c')))
 const flake=repeat(6,i=>g('rotate('+i*60+')',l('M0 0V-70M-19 -52L0 -33L19 -52',light,8)))
 const art=[
 ['Snabba fotsteg i gräset',field+repeat(5,i=>g('translate('+(52+i*69)+' '+(140-i*19+i%2*34)+') rotate(53)',b(-12,-27,24,34,night,10)+b(-10,12,20,13,night,4)))],
 ['Två händer',rays+g('translate(126 103) rotate(-17)',hand)+g('translate(274 103) scale(-1 1) rotate(-17)',hand)],
 ['En pil som pekar upp från gräset',field+p('M158 151V91H114L200 14L286 91H242V151Z',light,night,6)+l('M132 167H268M167 182H233',night,6)],
 ['En hatt och glittrande stenar',rays+g('translate(102 118) scale(.8)',gem)+g('translate(305 130) scale(.7)',gem)+g('translate(204 82) rotate(-10)',b(-53,-52,106,82,night,11)+b(-55,0,110,24,red)+b(-80,21,160,20,night,10))],
 ['Grenar mellan höga träd',field+tree(183,54,.68)+tree(313,36,1.08)+tree(72,42,1.16)+l('M87 128L135 113H177M320 125L258 98H231','#713b2b',11)],
 ['En sandstrand vid vattnet',o(293,50,37,sun)+b(0,99,400,101,sea)+repeat(14,i=>b(i*83%385,105+i*17%61,29,3,light))+p('M0 129Q116 117 237 160T400 166V200H0',sun)+g('translate(72 56)',palm)],
 ['En ravin i öknen',o(217,70,50,light)+p('M0 128L123 61H160L182 124H256L291 71H400V200H0','#ff9e46')+p('M0 0H82L91 47H128L145 126L197 200H0M400 19H341L328 68H301L287 143L227 200H400','#ad4241')+l('M0 65H104M0 88H128M316 108H400M334 119H400','#ed7042',10)],
 ['Snötäckta toppar och en isig backe',p('M0 164L95 20L156 119L248 4L400 173Z','#5265a7')+p('M48 91L95 20L135 85L96 67L77 91L72 70ZM180 90L248 4L320 84L259 54L229 88L218 61Z',light)+p('M0 134Q226 192 400 110V200H0',light)+p('M231 147L329 133L180 200H64Z','#83e7fa')],
 ['Glödande lava',rays+p('M0 155L111 102L153 45H239L282 110L400 159V200H0',night)+p('M153 45H239L271 94L230 73L250 130L213 101L190 176L174 104L125 143Z',red)+l('M177 46L188 89L202 64L221 77',sun,10)+repeat(9,i=>o(140+i*14,7+i*19%30,4,sun))],
 ['Sex prickar, varav två glöder',repeat(6,i=>g('translate('+(90+i%3*110)+' '+(55+Math.floor(i/3)*91)+')',o(0,0,37,night)+o(0,0,32,i<2?red:lime)+o(-9,-12,9,i<2?sun:light)))],
 ['En klocka med ett sikte på skärmen',rays+b(164,0,72,200,night)+b(127,34,146,132,light,26)+b(135,42,130,116,night,18)+o(200,100,36,sea)+o(200,100,30,night)+l('M200 56V83M200 117V144M156 100H183M217 100H244',lime,6)+o(200,100,7,red)],
 ['Färgstänk',repeat(3,i=>g('translate('+(80+i*120)+' '+(i===1?72:120)+')',o(0,0,44,[red,lime,sun][i])+repeat(12,j=>o(Math.cos(j*2.1)*61,Math.sin(j*2.1)*62,4+j%5,[red,lime,sun][i]))))],
 ['Två lag med varsin flagga',rays+[-1,1].map(n=>g('translate(200 0) scale('+n+' 1)',l('M43 32V172',light,7)+p('M46 35H160L131 68L160 102H46Z',light))).join('')+text(200,112,'VS',35,sun)],
 ['En iskristall',rays+g('translate(200 100)',flake)],
 ['Ett tangentbord och ett frågetecken',rays+b(81,93,238,89,night,12)+repeat(30,i=>b(95+i%10*21,105+Math.floor(i/10)*23,17,17,i%3?light:sea,3))+text(200,83,'?',91,sun)],
 ['En kalender utan årtal',rays+b(119,28,162,153,light,13)+b(119,28,162,40,red,9)+[150,250].map(x=>b(x,12,12,35,night,5)).join('')+text(200,140,'20??',49,night)]
 ]
 return art.map(([alt,svg],i)=>'<svg class="clue" role="img" aria-label="'+alt+'" viewBox="0 0 400 200">'+b(0,0,400,200,['#70dcff','#30679c','#7bd4f5',purple,'#95e8ff','#7dcfff','#ffca6c','#66caff','#7f3853','#28547c','#205a6f',night,purple,'#2a8dbb','#296661','#3b4189'][i])+svg+'</svg>')
})()
