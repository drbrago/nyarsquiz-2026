// The shared display simulates the race. Phones send only a direction.
let raceMode=new URLSearchParams(location.search).get('spel')==='banan'
if(raceMode){quizTitle=document.title='Bananracet';document.documentElement.classList.remove('films')}
const paints=['#ff6463','#55dcff','#98f46b','#ff96de','#c5a0ff','#ffa348','#21f8bc','#fff5a2','#aecbff','#fd588f','#c6ff39','#3fa0ff','#f4f4ff']
let ctx,cityLayer,cars=[],fruit=[],sparks=[],raceStart,previousFrame,sendAt,frameId,raceTimer,controlTimer
const blocks=[],lanes=[],clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
for(let row=0;row<4;row++)for(let col=0;col<5;col++){
 const x=72+col*284,y=134+row*172
 lanes.push({x,y})
 if(row<3&&col<4)blocks.push({x:x+57,y:y+52,w:170,h:68})
}
function raceHome(){
 show('home','<canvas id="racePreview" width="320" height="200"></canvas><h1 id="raceTitle">BANAN<span>RACET</span></h1><p>En apa var. 30 sekunder. Flest bananer vinner!</p><div class="row">'+btn('Starta rum','hostGame()','primary')+btn('Gå med','joinForm()','primary')+'</div>'+btn('Provkör själv','practiceRace()'))
 leftBox.innerHTML='<a class="switch" href="?quiz=nyar">← Quizmenyn</a>'
 ctx=document.querySelector('#racePreview').getContext('2d')
 ctx.scale(3.2,3.2);kart(44,32,-.22,0);banana(84,19,1.12)
}
let practice=false,touchGuide=null
function practiceRace(){
 practice=true;players.set(hostKey,{name:'Du',score:0,answer:0});beginLive()
}
function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
function dot(x,y,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
function label(str,x,y,size,color='#fff',align='center',width=500){
 ctx.font='900 '+size+'px Arial,sans-serif';ctx.textAlign=align;ctx.textBaseline='middle'
 ctx.lineWidth=4;ctx.strokeStyle='#101828';ctx.strokeText(str,x,y,width);ctx.fillStyle=color;ctx.fillText(str,x,y,width)
}
function banana(x,y,scale=1){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale)
 dot(0,0,16,'#ffe54233')
 ctx.beginPath();ctx.moveTo(-12,3);ctx.quadraticCurveTo(6,9,8,-11);ctx.lineTo(11,-12);ctx.bezierCurveTo(18,6,0,19,-12,6);ctx.closePath()
 ctx.strokeStyle='#402618';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#ffdc1d';ctx.fill()
 ctx.beginPath();ctx.moveTo(-6,6);ctx.quadraticCurveTo(8,10,10,-4);ctx.strokeStyle='#fffda1';ctx.lineWidth=2;ctx.stroke()
 rect(8,-14,4,4,'#795327');ctx.restore()
}
function kart(x,y,angle,id){
 const paint=paints[id],dark='#241b28',brown='#76371e',tan='#ffbe77'
 ctx.save();ctx.translate(x,y)
 dot(3,6,22,'#06122966')
 ctx.rotate(angle)
 for(let side of [-1,1]){
  for(let axle of [-17,8]){
   rect(axle,side*14-4,12,8,dark);rect(axle+2,side*14-2,8,2,'#52606d')
  }
 }
 rect(-22,-13,46,26,dark);rect(-20,-11,42,22,paint)
 rect(-20,-9,4,18,'#ffffff80');rect(14,-10,3,20,'#ffffff90')
 rect(20,-8,3,5,'#fffacd');rect(20,3,3,5,'#fffacd')
 rect(-24,-14,5,28,dark);rect(-24,-12,4,24,paint)
 dot(10,0,8,dark);dot(10,0,5,'#424257')
 for(let side of [-1,1]){dot(10,side*8,4,brown);dot(11,side*8,3,tan)}
 ctx.translate(-5,0);ctx.rotate(-angle)
 for(let side of [-1,1]){dot(13*side,0,7,dark);dot(13*side,0,5,brown);dot(13*side,0,3,tan)}
 dot(0,-2,15,dark);dot(0,-2,13.5,brown)
 dot(-5,-2,6,tan);dot(5,-2,6,tan);dot(0,5,8,tan)
 dot(-5,-2,2,dark);dot(5,-2,2,dark)
 dot(-1,3,1,dark);dot(2,3,1,dark)
 ctx.beginPath();ctx.moveTo(-4,6);ctx.quadraticCurveTo(0,10,4,6);ctx.strokeStyle=dark;ctx.lineWidth=1.6;ctx.stroke()
 rect(-10,-13,20,4,paint);rect(-4,-16,10,4,paint)
 ctx.restore()
}
function paintCity(){
 cityLayer=document.createElement('canvas');cityLayer.width=1280;cityLayer.height=720
 ctx=cityLayer.getContext('2d')
 let seed=812
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 rect(0,0,1280,720,'#394353')
 for(let i=0;i<18000;i++)rect(rand()*1280,rand()*720,rand()*4,2,rand()>.5?'#ffffff0a':'#0a14211a')
 for(const {x,y} of lanes){
  if(x<1200)for(let k=60;k<237;k+=35)rect(x+k,y,17,3,'#e1cf9180')
  if(y<640)for(let k=53;k<133;k+=31)rect(x,y+k,3,14,'#e1cf9180')
  for(let j=-38;j<=38;j+=11){
   if(x<1200)rect(x+43,y+j,11,6,'#d7e4dc6b')
   if(y<640)rect(x+j,y+37,6,11,'#d7e4dc6b')
  }
 }
 for(const [i,{x,y,w,h}] of blocks.entries()){
  rect(x-5,y-5,w+10,h+10,'#b3b0a7');rect(x,y,w,h,'#828b92')
  if([1,6,8].includes(i)){
   rect(x,y,w,h,'#327963');rect(x+2,y+2,w-4,h-4,'#55a76a')
   rect(x+78,y,14,h,'#d7bc91');rect(x,y+28,w,12,'#d7bc91')
   dot(x+85,y+34,22,'#f1e0bb');dot(x+85,y+34,17,'#329fca');dot(x+81,y+30,9,'#7ce4ea')
   for(const k of [18,48,120,150])for(const a of [15,51]){
    dot(x+k+4,y+a+4,15,'#18483566');dot(x+k,y+a,14,'#145e45');dot(x+k-2,y+a-3,11,'#2c9857');dot(x+k-4,y+a-6,7,'#77c766')
   }
  }else{
   const roof=['#ab5146','#438698','#447f93','#c98e52','#8d7299'][i%5]
   rect(x+10,y+10,w-2,h-2,'#131d2b88');rect(x+4,y+5,w-8,h-7,'#202e40')
   for(let j=12;j<w-15;j+=17)rect(x+j,y+h-8,10,4,'#ffe49e')
   rect(x+4,y+2,w-12,h-11,roof);rect(x+4,y+2,w-12,3,'#ffffff75')
   for(let j=0;j<5;j++)rect(x+11+j*11,y+12,9,33,'#19344999')
   for(let j=0;j<3;j++)rect(x+11,y+15+j*11,53,1,'#b0e9fa70')
   for(let j=0;j<2;j++){rect(x+122,y+10+24*j,25,21,'#2c3949');rect(x+119,y+8+24*j,24,20,'#bbc7be');dot(x+131,y+18+24*j,8,'#465668');dot(x+131,y+18+24*j,3,'#869ba4')}
   if(i%2===0){dot(x+91,y+31,19,'#ffffff44');label('H',x+91,y+32,21)}
  }
 }
 for(let x=0;x<1280;x+=32)for(let y of [66,710])rect(x,y,32,8,x%64?'#ff7463':'#f6e2b9')
 for(let y=74;y<710;y+=32)for(let x of [0,1272])rect(x,y,8,32,(y-74)%64?'#ff7463':'#f6e2b9')
}
function free(x,y,r){
 return x>=10+r&&x<=1270-r&&y>=75+r&&y<=708-r&&!blocks.some(b=>
  Math.hypot(x-clamp(x,b.x,b.x+b.w),y-clamp(y,b.y,b.y+b.h))<r+4)
}
function spawn(){
 for(let n=0;n<150;n++){
  const x=35+Math.random()*1210,y=100+Math.random()*580
  if(free(x,y,17)&&!cars.some(v=>Math.hypot(x-v.x,y-v.y)<64)&&!fruit.some(v=>Math.hypot(x-v.x,y-v.y)<68)){
   fruit.push({x,y});return
  }
 }
}
function steer(user,x,y){
 if(!Number.isFinite(x)||!Number.isFinite(y))return
 const size=Math.max(1,Math.hypot(x,y))
 user.dx=x/size;user.dy=y/size;user.last=performance.now()
}
function startRace(){
 paintCity()
 const positions=[6,13,8,11,0,19,4,15,2,17,5,14,7]
 cars=[...players.values()].map((user,id)=>{
  steer(user,0,0)
  const p=lanes[positions[id]]
  return {...p,user,id,vx:0,vy:0,angle:p.x<640?0:Math.PI}
 })
 fruit=[];sparks=[]
 for(let i=0;i<34;i++)spawn()
 phase='race';raceStart=performance.now()+3000;previousFrame=raceStart;sendAt=0
 endTime=Date.now()+33000
 broadcast()
 raceTimer=setTimeout(finishRace,33000)
 frameId=requestAnimationFrame(loopRace)
}
function finishRace(){
 if(phase!=='race')return
 phase='final';endTime=0;clearTimeout(raceTimer);cancelAnimationFrame(frameId);stopControls()
 broadcast()
}
function updateCars(dt,now){
 for(const car of cars){
  const u=car.user,active=now-u.last<460
  const factor=1-Math.exp(-13*dt)
  car.vx+=((active?u.dx*305:0)-car.vx)*factor
  car.vy+=((active?u.dy*305:0)-car.vy)*factor
  if(Math.hypot(car.vx,car.vy)>8)car.angle=Math.atan2(car.vy,car.vx)
  const x=car.x+car.vx*dt,y=car.y+car.vy*dt
  if(free(x,car.y,20))car.x=x;else car.vx=0
  if(free(car.x,y,20))car.y=y;else car.vy=0
 }
 for(let i=fruit.length-1;i>=0;i--){
  const f=fruit[i]
  let nearest=null,best=34
  for(const car of cars){
   const d=Math.hypot(car.x-f.x,car.y-f.y)
   if(d<best){nearest=car;best=d}
  }
  if(nearest){
   nearest.user.score++;fruit.splice(i,1)
   sparks.push({...f,t:now})
  }
 }
 while(fruit.length<34){const old=fruit.length;spawn();if(old===fruit.length)break}
}
function loopRace(now){
 if(phase!=='race')return
 const remaining=raceStart+30000-now
 if(remaining<=0)return finishRace()
 if(now>raceStart){
  let dt=Math.min(.09,(now-previousFrame)/1000)
  while(dt>0){const step=Math.min(dt,.012);updateCars(step,now);dt-=step}
  previousFrame=now
 }
 ctx.drawImage(cityLayer,0,0)
 for(const f of fruit)banana(f.x,f.y+Math.sin(now*.006+f.x)*2)
 for(const v of cars){
  kart(v.x,v.y,v.angle,v.id)
  label((v.id+1)+' '+v.user.name+' · '+v.user.score,clamp(v.x,65,1215),v.y<119?v.y+34:v.y-33,18,paints[v.id],'center',126)
 }
 sparks=sparks.filter(p=>now-p.t<470)
 for(const p of sparks)label('+1',p.x,p.y-18-(now-p.t)*.11,26,'#ffec4c')
 rect(0,0,1280,66,'#101b28')
 label('BANANRACET',22,32,28,'#ffe160','left')
 const clock=Math.ceil(Math.min(30000,remaining)/1000)
 label(clock+' s',640,32,43,clock<=5?'#ff6463':'#fff')
 const leader=cars.reduce((a,b)=>a.user.score>=b.user.score?a:b)
 label('Flest: '+leader.user.score+' bananer',1250,32,24,'#ffdf55','right')
 rect(0,62,1280*Math.min(1,remaining/30000),4,'#ffdf55')
 if(now<raceStart){
  rect(0,74,1280,646,'#08101b55')
  label(String(Math.ceil((raceStart-now)/1000)),640,368,148,'#ffe563')
  label('Gör er redo!',640,472,32)
 }
 if(touchGuide){
  const {x,y,dx,dy,r}=touchGuide
  dot(x,y,r,'#0c172d99');dot(x+dx*r*.65,y+dy*r*.65,r*.38,'#ffffffaa')
 }
 if(now>=sendAt){
  sendAt=now+180
  for(const v of cars)if(v.user.conn?.open)v.user.conn.send(stateFor(v.user))
 }
 frameId=requestAnimationFrame(loopRace)
}
let releaseControls=()=>{}
function stopControls(){touchGuide=null;clearInterval(controlTimer);releaseControls();releaseControls=()=>{}}
function bindControls(el,local,game){
 stopControls()
 let x=0,y=0,pointer=null,origin,previous=0
 const keys=new Set()
 const send=()=>{
  if(local)steer(local,x,y)
  else if(channel?.open)channel.send({type:'drive',game,x,y})
  previous=performance.now()
 }
 const move=e=>{
  if(e.pointerId!==pointer)return
  let dx=e.clientX-origin.x,dy=e.clientY-origin.y
  let r=Math.max(origin.radius,Math.hypot(dx,dy))
  x=dx/r;y=dy/r
  if(local){
   const b=el.getBoundingClientRect(),scale=1280/b.width
   touchGuide={x:(origin.x-b.left)*scale,y:(origin.y-b.top)*scale,dx:x,dy:y,r:36*scale}
  }
  if(!local)el.firstElementChild.style.transform='translate('+x*origin.radius+'px,'+y*origin.radius+'px)'
  if(performance.now()-previous>32)send()
 }
 el.onpointerdown=e=>{
  if(pointer!==null)return
  pointer=e.pointerId;el.setPointerCapture(pointer)
  const b=el.getBoundingClientRect()
  origin=local?{x:e.clientX,y:e.clientY,radius:36}:{x:b.left+b.width/2,y:b.top+b.height/2,radius:b.width*.29}
  move(e);send()
 }
 el.onpointermove=move
 const reset=()=>{
  pointer=null;touchGuide=null;keys.clear();x=y=0
  if(local){
   const b=el.getBoundingClientRect(),scale=1280/b.width
   touchGuide={x:(origin.x-b.left)*scale,y:(origin.y-b.top)*scale,dx:x,dy:y,r:36*scale}
  }
  if(!local)el.firstElementChild.style.transform=''
  send()
 }
 el.onlostpointercapture=el.onpointercancel=el.onpointerup=e=>{if(e.pointerId===pointer)reset()}
 const key=e=>{
  if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyS','KeyA','KeyD'].includes(e.code)||e.ctrlKey||e.metaKey)return
  e.preventDefault()
  if(e.repeat)return
  if(e.type==='keydown')keys.add(e.code);else keys.delete(e.code)
  const held=(a,b)=>Number(keys.has(a)||keys.has(b))
  x=held('ArrowRight','KeyD')-held('ArrowLeft','KeyA')
  y=held('ArrowDown','KeyS')-held('ArrowUp','KeyW')
  send()
 }
 addEventListener('keydown',key);addEventListener('keyup',key);addEventListener('blur',reset)
 controlTimer=setInterval(()=>{if(x||y)send()},90)
 releaseControls=()=>{removeEventListener('keydown',key);removeEventListener('keyup',key);removeEventListener('blur',reset)}
}
function raceScreen(s,host){
 if(s.phase==='final'){
  stopControls()
  const winners=s.rank.filter(r=>r[1]===s.rank[0][1])
  const title=practice?s.rank[0][1]+' bananer!':winners.length>1?'Delad förstaplats!':safe(winners[0][0])+' vinner!'
  screenLive('<small>🍌 Bananracet · Mål!</small><h2>'+title+'</h2><div class="scores">'+s.rank.map(([name,n])=>'<div><span>'+safe(name)+'</span><span>'+n+' 🍌</span></div>').join('')+'</div>'+
  (practice?btn('Kör igen','restartPractice()','primary')+btn('Till menyn','location.reload()'):host?go('Till lobbyn','nextLive()'):'<p>Vänta på nästa race</p>'),!practice)
  return
 }
 if(host){
  if(document.querySelector('#city'))return
  screenLive('<canvas width="1280" height="720" id="city"></canvas>',false)
  document.body.classList.add('racing')
  const board=document.querySelector('#city')
  ctx=board.getContext('2d')
  if(players.has(hostKey))bindControls(board,players.get(hostKey),gameId)
 }else{
  if(!Number.isInteger(s.driver)||!paints[s.driver]||!Number.isFinite(s.remaining))return
  if(!document.querySelector('#remote')){
   screenLive('<div id="remote" style="--car:'+paints[s.driver]+'"><section><h2>'+(s.driver+1)+' · '+safe(guestName)+'</h2><p id="status"></p><p>Dra för att styra.<br>Släpp för att bromsa.</p></section><div id="pad"><div id="stick"></div></div></div>',false)
   document.body.classList.add('racing')
   bindControls(document.querySelector('#pad'),null,s.game)
  }
  document.querySelector('#status').textContent=(s.remaining>30000?'Start om '+Math.ceil((s.remaining-30000)/1000):Math.ceil(s.remaining/1000)+' s kvar')+'  ·  🍌 '+s.score
 }
}

function restartPractice(){phase='lobby';beginLive()}
