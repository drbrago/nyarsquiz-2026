const expertRounds=['På plats','Prylar i närbild','Långt från jorden','För finsmakare']
const expertQuiz=[
 ['I vilken stad ligger kasinot under fiskmarknaden i Black Panther?','Seoul|Busan|Incheon',2,'Kasinot ligger under fiskmarknaden Jagalchi i Busan.'],
 ['Vad heter den lilla staden i New Mexico i den första Thor-filmen?','Puente Antiguo|San Diablo|Los Alamos',1,'Puente Antiguo byggdes upp för filmen och betyder ”gammal bro”.'],
 ['På vilken bana dyker Ivan Vanko upp med sina elpiskor i Iron Man 2?','Monza|Spa|Monaco',3,'Tony hoppar in som förare på stadsbanan i Monaco.'],
 ['Vad heter lägret där Steve och Natasha hittar en bunker i The Winter Soldier?','Camp Hammond|Camp Lehigh|Camp Liberty',2,'Steve tränade på Camp Lehigh långt innan de hittade bunkern.'],
 ['Vilken kedja ger Scott Lang jobbet på bilden i Ant-Man?','Baskin-Robbins|Dairy Queen|Ben & Jerry’s',1,'Scott får jobb bakom glassdisken på Baskin-Robbins.'],
 ['Vilket arkadspel avslöjar Tony att en agent spelar i The Avengers?','Asteroids|Space Invaders|Galaga',3,'Senare får vi se agenten fortsätta spela Galaga.'],
 ['Hur många låtar finns på musikspelaren Peter får i Guardians Vol. 2?','100|300|1 000',2,'Kraglin berättar att den lilla Zune-spelaren rymmer 300 låtar.'],
 ['Hur många gigajoule per sekund räknar Tony med att få ur sin första minireaktor?','Tre|Nio|Trettio',1,'I grottan i Iron Man uppskattar han effekten till tre gigawatt.'],
 ['På vilken planet hittar Peter Quill klotet i första Guardians of the Galaxy?','Vormir|Nidavellir|Morag',3,'Han tar klotet ur en ruin på den övergivna planeten Morag.'],
 ['Var hålls gladiatorspelen i Thor: Ragnarok?','Sakaar|Xandar|Jotunheim',1,'På Sakaar leder Grandmaster arenans stora tävling.'],
 ['Vad heter gruvsamhället i huvudet på en död Celestial i Guardians of the Galaxy?','Contraxia|Knowhere|Hala',2,'På Knowhere utvinns ämnen ur den enorma skallen.'],
 ['Vilken planet försvarar Nova Corps mot Ronan i den första Guardians-filmen?','Morag|Hala|Xandar',3,'Över Xandar länkar piloterna ihop sina skepp till en stor sköld.'],
 ['Vad heter kungens livgarde som Okoye leder i Black Panther?','Dora Milaje|Jabari|War Dogs',1,'Dora Milaje skyddar Wakandas kung. War Dogs arbetar med underrättelser.'],
 ['Vilket projekt undersöker föremålet på bilden i början av The Avengers?','Insight|P.E.G.A.S.U.S.|Rebirth',2,'P.E.G.A.S.U.S. undersöker hur kubens energi kan användas.'],
 ['Zemo vill ha en rapport från dagen på bilden i Civil War. Vilket år?','1989|1993|1991',3,'Rapporten gäller ett uppdrag den 16 december 1991.'],
 ['Vilken annan film med Samuel L. Jackson syftar ledtråden på Furys gravsten på?','Jackie Brown|Pulp Fiction|Die Hard 3',2,'Bibelhänvisningen i The Winter Soldier är en blinkning till Jules i Pulp Fiction.']
]
const expertArt=(()=>{
 const navy='#101533',ink='#080f25',cream='#fff0bb',gold='#ffbc45',pink='#ff537b',mint='#49ecd9',aqua='#148fb0',violet='#7260d8'
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const path=(d,f=navy,s='none',w=1)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round"/>'
 const line=(d,s=cream,w=3)=>path(d,'none',s,w)
 const box=(x,y,w,h,f,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>'
 const orb=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'
 const group=(t,a)=>'<g transform="'+t+'">'+a+'</g>'
 const txt=(x,y,str,size,f=cream)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+f+'" font-family="monospace" font-weight="bold" text-anchor="middle">'+str+'</text>'
 const stars=many(56,i=>orb(i*131%400,i*47%200,i%5===0?1.8:.8,cream))
 const skyline=many(20,i=>{let h=26+i*37%86;return box(i*21,161-h,19,h,navy)+many(4,j=>box(i*21+4,166-h+6*j,4+j%2*6,2,i%3?mint:pink))})
 const water=box(0,158,400,42,ink)+many(42,i=>box(i*53%396,160+i*13%40,5+i%16,2,[mint,violet,pink][i%3]))
 const globe=(x,y,r,c)=>orb(x,y,r,c)+path('M'+x+' '+(y-r)+'a'+r+' '+r+' 0 0 1 0 '+2*r+'q'+r*1.1+' '+(-r)+' 0 '+(-2*r),'#10153477')
 const rays=many(32,i=>group('rotate('+i*11.25+' 200 100)',path('M200 100L184 -185H213Z','#ffffff10')))
 const road=path('M160 130H225L386 200H16Z',navy)+path('M192 135h4l-3 15h-9zM183 164h11l-2 36h-28z',cream)
 const art=[
 ['En upplyst bro och hamn i en kuststad',stars+orb(281,66,48,gold)+skyline+water+line('M0 130H400M83 171V56M317 171V56',cream,6)+line('M0 122Q53 110 83 63Q200 175 317 63Q355 110 400 122',pink,4)+many(19,i=>{let x=92+i*12;return line('M'+x+' 129V'+(118-(x-200)**2/246),cream,1.7)})],
 ['En ökenväg med berg och kaktusar',orb(208,93,64,cream)+path('M0 112L71 76L77 43H119L129 93L176 131L260 92L270 61H333L348 100L400 110V200H0', '#b3484e')+box(0,128,400,72,'#e47842')+road+line('M44 190V76M44 126H20V96M44 145H74V104M337 158V98M337 127H356V110',navy,13)],
 ['En racingflagga vid en hamn',orb(303,55,33,cream)+skyline+water+path('M238 156H363L349 168H255Z M297 143V35L245 143Z M304 78L348 143H304Z',cream)+group('rotate(-10 100 90)',box(53,26,8,183,ink)+many(24,i=>box(60+i%6*23,28+Math.floor(i/6)*23,23,23,(i+Math.floor(i/6))%2?ink:cream)))],
 ['En dold ingång i en skog',orb(188,63,38,cream)+many(13,i=>group('translate('+i*34+' '+(i*67%50)+')',path('M0 0L-30 100H-16L-41 145H40L15 100H30Z',i%2?navy:'#155269')))+path('M0 169L89 99H308L400 169V200H0',ink)+box(118,102,164,92,'#677a8b')+box(131,117,138,76,navy)+box(145,126,110,66,ink)+box(179,107,42,5,pink)+many(5,i=>box(146-i*7,165+i*8,108+i*14,4,'#495267'))],
 ['En våffelstrut med tre glasskulor',rays+path('M153 90L203 196L247 90Z',gold,ink,6)+many(5,i=>line('M'+(161+i*7)+' '+(105+i*14)+'l'+(49-i*10)+' '+(30-i*6),'#b06937',3))+[[173,80,mint],[225,81,pink],[200,44,cream]].map(([x,y,c])=>orb(x,y,36,ink)+orb(x,y,31,c)+many(9,i=>box(x-20+i*11%40,y-19+i*17%38,6,3,violet))).join('')],
 ['En röd arkadspak och två knappar',rays+path('M66 107H332L372 156V188H25V156Z',ink)+path('M71 112H326L360 151H36Z',violet)+box(121,48,18,85,ink,4)+box(125,50,5,74,cream)+orb(130,52,39,ink)+orb(130,50,33,pink)+orb(119,39,9,cream)+[gold,mint].map((c,i)=>group('translate('+(230+i*54)+' 128) scale(1 .55)',orb(0,7,24,ink)+orb(0,0,21,c))).join('')],
 ['En digital musikspelare med hörlurar',rays+line('M196 34C180 -20 65 6 65 103S117 162 106 118M65 80Q34 140 42 152',cream,5)+orb(105,115,13,cream)+orb(42,151,13,cream)+group('rotate(10 210 100)',box(146,12,116,176,ink,13)+box(156,24,96,92,violet,5)+many(12,i=>box(161+i*7,94-i*13%57,5,10+i*13%57,mint))+orb(204,151,23,'#46557a')+path('M199 140V162L215 151Z',cream))],
 ['Ett mätinstrument för energi per sekund',rays+box(60,22,280,161,ink,18)+box(70,32,260,116,'#113951',12)+many(9,i=>group('rotate('+(i*18-72)+' 200 145)',box(197,41,6,17,i>6?pink:mint)))+line('M200 135L253 67',gold,6)+orb(200,135,13,cream)+txt(200,177,'GJ / s',24,mint)],
 ['Ett klot mellan uråldriga pelare',stars+globe(320,48,32,'#ec9172')+many(6,i=>group('translate('+[8,55,101,275,320,369][i]+' '+[4,31,53,53,31,4][i]+')',path('M0 189L6 12L27 0L35 189Z',navy)+box(10,21,3,111,violet)))+path('M0 200L140 150H260L400 200Z',ink)+box(173,125,54,46,navy)+box(163,119,74,12,mint)+orb(200,88,36,'#98fff033')+globe(200,88,25,cream)+line('M177 83Q206 100 223 85',violet)],
 ['En stor arena under främmande månar',stars+globe(100,48,33,mint)+globe(150,29,13,pink)+path('M0 66Q200 170 400 66V200H0',ink)+many(5,i=>line('M0 '+(72+i*12)+'Q200 '+(176+i*12)+' 400 '+(72+i*12),i%2?pink:gold,4))+path('M15 200Q200 128 385 200',gold)+line('M309 94V12M350 83V19',navy,6)+path('M309 12L260 29L309 46ZM350 19L395 32L350 52Z',pink)],
 ['En gruvhacka bland asteroider',stars+many(11,i=>globe(i*131%403,29+i*43%164,9+i*7%16,'#9672a9'))+group('rotate(34 200 100)',box(190,44,20,155,gold,5)+path('M89 76Q200 -24 311 76Q200 39 89 76Z',cream,ink,5)+box(183,22,34,41,'#8bcfda',4))],
 ['Ett lysande skyddsnät över en planet',stars+globe(200,345,234,aqua)+many(9,i=>line('M'+(i*48)+' 200Q200 '+(-99+i*7)+' '+(400-i*24)+' 200',mint,2))+many(7,i=>orb(43+i*52,63+(i-3)**2*10,6,cream))],
 ['Tre ceremoniella spjut',rays+[-28,0,28].map(a=>group('rotate('+a+' 200 190)',box(195,68,10,140,gold)+path('M200 6L180 55L200 85L220 55Z',cream,ink,4)+path('M200 16V77L215 55Z',a?pink:gold)+many(4,i=>box(191,83+i*9,18,5,pink)))).join('')],
 ['En ljusblå kub i ett laboratorium',many(15,i=>line('M'+i*29+' 0V200M0 '+i*20+'H400','#55ccff33',1))+orb(200,99,93,'#36f5ff2b')+path('M200 20L270 59V138L200 178L130 138V59Z',aqua,cream,4)+path('M130 59L200 98L270 59L200 20Z',mint)+path('M200 98V178L270 138V59Z','#3058b6')+line('M130 59L200 98L270 59M200 98V178',cream,4)],
 ['En almanacka med den 16 december markerad',rays+group('rotate(-7 200 100)',box(113,28,174,163,ink,8)+box(117,22,166,158,cream,8)+box(117,22,166,51,pink,6)+txt(200,61,'DEC',33)+txt(200,156,'16',88,ink)+[146,254].map(x=>box(x,9,11,30,ink,5)).join(''))],
 ['En filmklappa med en bibelhänvisning',rays+box(92,75,216,112,ink,5)+[0,-15].map(a=>group('rotate('+a+' 92 75)',box(92,52,216,24,ink)+many(6,i=>path('M'+(98+i*35)+' 75l11 -23h17l-11 23Z',cream)))).join('')+txt(200,123,'EZEKIEL',31)+txt(200,164,'25:17',33,gold)]
 ]
 return art.map(([alt,svg],i)=>{
  const colors=[['#141453','#e72d85'],['#fd8359','#ffdf7b'],['#176ba7','#51e4dd'],['#293668','#b06ae0']][i%4]
  return '<svg class="clue" role="img" aria-label="'+alt+'" viewBox="0 0 400 200"><defs><linearGradient id="scene" x2="0" y2="1"><stop stop-color="'+colors[0]+'"/><stop offset="1" stop-color="'+colors[1]+'"/></linearGradient></defs>'+box(0,0,400,200,'url(#scene)')+svg+'</svg>'
 })
})()
function promptHtml(n){
 const title='<h2>'+questions[n][0]+'</h2>'
 return expert||gorilla?'<div class="visual">'+(tagPro?proArt:gorilla?tagArt:expertArt)[n]+title+'</div>':title
}
