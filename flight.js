// The host runs the simulation. The same direction controls work on phones and keyboards.
let flightMode=new URLSearchParams(location.search).get('spel')==='fallskarm'
if(flightMode){raceMode=true;document.title=quizTitle='Fallskärm'}
let flight
function flightHome(){
 show('home','<canvas id="flightPreview" width="520" height="210"></canvas><h1 id="flightTitle">FALL<span>SKÄRM</span></h1><p>Väj för fåglar och drönare. Sist kvar i luften vinner!</p><div class="row">'+btn('Starta rum','hostGame()','primary')+btn('Gå med','joinForm()','primary')+'</div>'+btn('Provhoppa själv','practiceRace()'))
 leftBox.innerHTML='<a class="switch" href="?quiz=nyar">← Quizmenyn</a>'
 ctx=document.querySelector('#flightPreview').getContext('2d')
 for(const [x,y,a,id] of [[85,145,-.3,1],[434,139,.28,2],[259,141,0,0]]){
  ctx.save();ctx.translate(x,y);ctx.scale(id?1.48:2.08,id?1.48:2.08);drawJumper(id,1,a,0);ctx.restore()
 }
}
const airInk='#132445',snow='#fff8e4'
function shape(path,fill,stroke=airInk,width=2){
 const p=new Path2D(path)
 if(fill){ctx.fillStyle=fill;ctx.fill(p)}
 if(stroke){ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke(p)}
}
function oval(x,y,rx,ry,color){
 ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()
}
function helmet(color){
 dot(0,-2,13,airInk);dot(0,-3,11,color)
 oval(0,0,10,7,airInk);oval(-3,-2,4,2,'#83ecff');dot(4,-2,1.8,snow)
}
function drawJumper(id,open,tilt,time){
 const color=paints[id]
 ctx.save();ctx.rotate(tilt)
 if(open>0){
  ctx.save();ctx.translate(0,-13);ctx.scale(open,open)
  shape('M-42 -24L-10 15M-16 -23L-9 16M42 -24L10 15M16 -23L9 16',null,airInk,1.8)
  shape('M-45 -22C-44 -67 44 -67 45 -22Q30 -31 17 -22Q0 -32 -17 -22Q-30 -31 -45 -22Z',color,airInk,3)
  shape('M-36 -26Q-32 -49 -10 -54Q-20 -47 -22 -25L-17 -22Q-30 -31 -36 -26M36 -26Q32 -49 10 -54Q20 -47 22 -25L17 -22Q30 -31 36 -26',snow,null)
  shape('M0 -50L3 -43L10 -42L5 -37L6 -31L0 -34L-6 -31L-5 -37L-10 -42L-3 -43Z',snow,null)
  ctx.restore()
 }
 const leg=Math.sin(time*7+id)*3
 shape('M-4 17L-8 '+(28+leg)+'L-12 '+(29+leg)+'M4 17L8 '+(28-leg)+'L12 '+(29-leg),null,airInk,6)
 const arm='M-5 12L-16 7L-18 '+(9-open*13)+'M5 12L16 7L18 '+(9-open*13)
 shape(arm,null,airInk,7);shape(arm,null,color,3)
 shape('M-8 6H8L7 21H-7Z',color,airInk,3);rect(-7,15,14,3,airInk);helmet(color)
 ctx.restore()
}
function cabinX(i,n){return 20+(i-(n-1)/2)*Math.min(58,515/Math.max(1,n-1))}
function drawPlane(x,y,t){
 ctx.save();ctx.translate(x,y)
 shape('M-248 3L-382 -92H-318L-180 -12M-80 -25L-205 -113H-132L65 -29','#f76149',airInk,5)
 shape('M-376 -13L-287 -18L-241 -41L260 -41Q329 -41 358 0Q420 26 340 51L-173 51Q-296 41 -376 -13Z',snow,airInk,5)
 shape('M-337 5Q-220 28 -151 25H372Q365 42 337 47H-170Q-268 41 -337 5','#fa6344',null)
 shape('M273 -32Q324 -31 344 -3H283Z',airInk)
 shape('M290 -26L307 -9M309 -25L322 -9',null,'#70ddee',4)
 shape('M-48 21L-206 104H-110L104 21','#ed6048',airInk,5)
 shape('M-161 81H-53',null,snow,8)
 const f=flight
 f.people.forEach((v,i)=>{
  const wx=cabinX(i,f.people.length)
  ctx.save();ctx.translate(wx,-7)
  oval(0,0,19,23,airInk);oval(0,0,16,20,'#4682a5')
  if(t<v.exit)helmet(paints[i])
  ctx.restore()
 })
 oval(380,13,9,13,airInk);oval(387,13,6,16+56*Math.abs(Math.sin(t*23)),'#f3ffffbb')
 ctx.restore()
}
function bird(t,dir){
 ctx.save();ctx.scale(dir,1)
 const flap=Math.sin(t*9)*15
 shape('M-12 0L-32 -9L-26 5L-34 12L-10 8',airInk)
 oval(0,2,21,12,airInk);oval(3,5,14,7,snow)
 dot(13,-6,10,airInk);dot(16,-8,3,snow);dot(17,-8,1.5,airInk)
 shape('M20 -7L34 -3L21 0Z','#ffba39')
 shape('M3 0Q-5 '+(flap-16)+' -26 '+(flap-10)+'L-7 6Z','#395480')
 ctx.restore()
}
function drone(t){
 shape('M-32 -12L-13 3H13L32 -12M-8 6L-16 18M8 6L16 18',null,airInk,5)
 for(const x of [-30,30]){
  oval(x,-14,8+Math.abs(Math.sin(26*t))*11,3,airInk);rect(x-4,-12,8,7,'#ff334d')
 }
 shape('M-22 -8H22L15 10H-15Z','#fe5646',airInk,3)
 dot(0,1,10,airInk);dot(0,1,6,'#ffe94f');dot(1,1,3,'#ec223c')
}
function skyView(t,land){
 const scroll=flight.scroll
 const grad=ctx.createLinearGradient(0,0,0,720)
 grad.addColorStop(0,'#267dd0');grad.addColorStop(.6,'#71d1ec');grad.addColorStop(1,'#ffdfa1')
 rect(0,0,1280,720,grad)
 for(const [r,c] of [[104,'#fffcdd22'],[81,'#ffffcd44'],[60,'#fff5b0']])dot(1088,152,r,c)
 for(let i=0;i<34;i++){
  const layer=i%3,x=((i*757+t*(5+layer*3))%1620)-170
  const y=((i*283+10000-scroll*(.22+layer*.34))%1000+1000)%1000-140
  ctx.save();ctx.translate(x,y);ctx.scale(.45+layer*.33,.45+layer*.33);ctx.globalAlpha=.38+layer*.19
  oval(0,9,116,22,'#d7f0ff')
  for(const [u,v,r] of [[-58,0,31],[-21,-15,48],[31,-9,40],[70,0,22]])oval(u,v,r,r*.79,'#fffef2')
  oval(0,0,108,19,'#fffef2');ctx.restore()
 }
 if(land>0){
  ctx.save();ctx.translate(0,610+(1-land)*680)
  for(let i=0;i<7;i++){
   ctx.save();ctx.translate(i*235-50,0);ctx.scale(1,.75+.3*Math.sin(i*12.7))
   shape('M-250 20L0 -342L265 20Z','#558cb0',null)
   shape('M0 -342L265 20H90Z','#40739c',null)
   shape('M-76 -232L0 -342L75 -239L28 -256L9 -228L-18 -267Z','#e7f6fc',null);ctx.restore()
  }
  shape('M0 -140Q180 -215 550 -82T1280 -156V130H0','#62a969',null)
  for(let i=0;i<34;i++){
   const x=i*40,y=-38-25*Math.sin(i*.7)
   rect(x-4,y,8,65,'#704838')
   shape('M'+x+' '+(y-68)+'l-31 85h62Z',i%2?'#146450':'#30805b',null)
  }
  rect(0,0,1280,130,'#9bcd59');rect(0,0,1280,10,'#c7e570')
  oval(640,36,184,30,snow);oval(640,36,143,23,'#f35c41');oval(640,36,93,15,snow);oval(640,36,40,7,'#f35c41')
  rect(917,-133,6,148,airInk)
  for(let i=0;i<6;i++)rect(923+i*17,-131+i*3,17,26-i*2,i%2?snow:'#f4573e')
  ctx.restore()
 }
}
function flightStatus(user){
 const f=flight
 if(!f||phase==='lobby')return null
 const v=f.people.find(p=>p.u===user)
 return {out:!!v?.out,stage:f.stage,left:f.people.filter(p=>!p.out).length,seconds:Math.floor(f.elapsed),solo:f.solo,won:!!v&&!v.out&&f.stage==='land'}
}
function startFlight(){
 const people=[...players.values()].map((u,id)=>{
  steer(u,0,0)
  return {u,id,x:640+cabinX(id,players.size),y:193,vx:0,vy:0,exit:2+id*.058,out:false}
 })
 flight={people,solo:people.length===1,t:0,elapsed:0,scroll:0,stage:'plane',hazards:[],wave:0,next:0,send:0,last:performance.now()}
 phase='race';endTime=0;broadcast()
 requestAnimationFrame(flightFrame)
}
function flightScreen(s,host){
 const a=s.sky
 if(!a)return
 if(s.phase==='final'){
  stopControls()
  const winner=s.rank[0][0]
  const title=a.left?safe(winner)+' landade säkert!':'Nytt försök?'
  screenLive('<small>Fallskärm · Resultat</small><h2>'+title+'</h2><div class="scores">'+s.rank.map(([name],i)=>'<div><span>'+(i+1)+'. '+safe(name)+'</span><span>'+(i===0&&a.left?'🏆':'')+'</span></div>').join('')+'</div>'+
    (practice?btn('Hoppa igen','restartPractice()','primary')+btn('Till menyn','location.reload()'):host?go('Till lobbyn','nextLive()'):'<p>Vänta på nästa hopp</p>'),!practice)
  return
 }
 if(host){
  if(document.querySelector('#city'))return
  screenLive('<canvas width="1280" height="720" id="city"></canvas>',false)
  document.body.classList.add('racing')
  const board=document.querySelector('#city')
  ctx=board.getContext('2d')
  if(players.has(hostKey))bindControls(board,players.get(hostKey),gameId)
  return
 }
 if(!Number.isInteger(s.driver)||!paints[s.driver])return
 if(!document.querySelector('#remote')){
  screenLive('<div id="remote" style="--car:'+paints[s.driver]+'"><section><h2>'+(s.driver+1)+' · '+safe(guestName)+'</h2><p id="status"></p><p id="hint">Dra för att styra.<br>Undvik fåglar och drönare!</p></section><div id="pad"><div id="stick"></div></div></div>',false)
  document.body.classList.add('racing')
  bindControls(document.querySelector('#pad'),null,s.game)
 }
 const status=document.querySelector('#status')
 status.textContent=a.out?'Du är ute · '+a.left+' kvar':a.won?'Du landar säkert!':a.stage==='plane'?'Gör dig redo!':a.stage==='jump'?'Nu hoppar vi!':a.solo?'Håll ut i '+Math.max(0,30-a.seconds)+' s':a.left+' kvar i luften'
 const pad=document.querySelector('#pad')
 if((a.out||a.won)&&!pad.hidden){
  stopControls();pad.hidden=true;pad.style.display='none'
  document.querySelector('#hint').textContent=a.won?'Bra jobbat!':'Följ finalen på TV:n.'
 }
}
function hazardWave(f){
 const active=f.people.filter(v=>!v.out)
 const target=active[Math.floor(Math.random()*active.length)]
 const intensity=Math.min(1,f.elapsed/48)
 const speed=148+intensity*162
 const count=1+Math.min(5,Math.floor(f.elapsed/9))+Math.floor(active.length/5)
 const columns=[]
 for(let i=0;i<count;i++){
  const bot=(i+f.wave)%3===1
  const side=Math.random()<.5?1:-1
  const vx=side*(bot?22:47+intensity*34)
  const y=764+Math.random()*65
  let x=target.x-vx*(y-target.y)/speed
  if(i||f.wave%3===0)x=55+Math.random()*1170
  if(x<34)x=68-x
  if(x>1246)x=2492-x
  if(columns.some(a=>Math.abs(a-x)<115))continue
  columns.push(x)
  f.hazards.push({x,y,vx,vy:-speed,bot})
 }
 f.wave++;f.next=f.elapsed+1.12-.69*intensity
}
function startLanding(f,w){
 f.stage='land';f.since=f.t;f.hazards=[]
 if(w){w.startX=w.x;w.startY=w.y;w.u.score=f.people.length}
 f.send=0
}
function flightStep(f,dt,now){
 f.t+=dt
 const t=f.t
 if(t<4.6){
  f.stage=t<2?'plane':'jump'
  for(const v of f.people){
   const age=t-v.exit
   const spread=clamp(age/1.82,0,1)
   const destination=640+(v.id-(f.people.length-1)/2)*Math.min(250,1100/Math.max(1,f.people.length-1))
   v.x=640+cabinX(v.id,f.people.length)*(1-spread)+(destination-640)*spread
   v.y=193+(99+(v.id%2)*64)*spread*spread*(3-2*spread)+Math.sin(spread*Math.PI)*42
  }
  f.scroll+=dt*(t<2?0:96)
  return
 }
 if(f.stage==='land'){
  const progress=clamp((t-f.since)/3.7,0,1)
  const v=f.people.find(p=>!p.out)
  f.scroll+=dt*210*(1-progress)
  if(v){
   v.x=v.startX+(640-v.startX)*progress*progress*(3-2*progress)
   v.y=v.startY+(611-v.startY)*progress**1.5
  }
  return
 }
 f.stage='glide';f.elapsed+=dt;f.scroll+=dt*(136+Math.min(135,f.elapsed*3))
 if(f.elapsed>=f.next)hazardWave(f)
 for(const h of f.hazards){
  h.y+=h.vy*dt;h.x+=h.vx*dt
  if(h.x<32||h.x>1248){h.vx*=-1;h.x=clamp(h.x,32,1248)}
 }
 f.hazards=f.hazards.filter(h=>h.y>24)
 const hits=[]
 for(const v of f.people){
  if(v.out)continue
  const u=v.u,active=now-u.last<460
  if(u!==players.get(hostKey)&&!u.conn?.open){
   v.lostAt??=t
   if(t-v.lostAt>5){hits.push({v,h:{lost:true},depth:-1});continue}
  }else v.lostAt=null
  const accel=1-Math.exp(-7*dt)
  v.vx+=((active?u.dx*360:0)-v.vx)*accel
  v.vy+=((active?u.dy*235:0)-v.vy)*accel
  v.x=clamp(v.x+v.vx*dt,51,1229);v.y=clamp(v.y+v.vy*dt,170,540)
  for(const h of f.hazards){
   const dx=h.x-v.x,dy=h.y-v.y
   const body=(dx/34)**2+((dy-5)/32)**2
   const fabric=(dx/59)**2+((dy+44)/25)**2
   if(Math.min(body,fabric)<1){hits.push({v,h,depth:Math.min(body,fabric)});break}
  }
 }
 // Resolve deeper contacts first so a crowded collision still leaves a winner.
 let remaining=f.people.filter(p=>!p.out).length
 for(const {v,h} of hits.sort((a,b)=>a.depth-b.depth)){
  if(!f.solo&&remaining===1)break
  v.out=true;v.hit=t;v.reason=h.lost?'Tappad kontakt':h.bot?'Drönare':'Fågel';v.u.score=f.people.length-remaining
  remaining--;f.send=0
 }
 if((!f.solo&&remaining===1)||(f.solo&&(!remaining||f.elapsed>=30)))startLanding(f,f.people.find(p=>!p.out))
}
function paintFlight(f){
 const t=f.t,landing=f.stage==='land',age=landing?t-f.since:0
 const alive=f.people.filter(v=>!v.out)
 skyView(t,landing?1-(1-clamp(age/3.45,0,1))**2:0)
 if(t<4.6)drawPlane(640+Math.max(0,t-2.73)**2*530,200+Math.sin(t*3)*4,t)
 for(const v of f.people){
  if(t<v.exit)continue
  if(v.out){
   if(t-v.hit<.95)label(v.u.name+' · '+v.reason,v.x,v.y-(t-v.hit)*52,23,'#ffe1a6','center',190)
   continue
  }
  const open=clamp((t-v.exit-.3)/.61,0,1)*clamp((4.25-age)*2,0,1)
  ctx.save();ctx.translate(v.x,v.y)
  drawJumper(v.id,open,landing?0:Math.sin(t*3+v.id)*.055-v.vx*.00045,t)
  ctx.restore()
  label((v.id+1)+' · '+v.u.name,clamp(v.x,70,1210),v.y-82,21,paints[v.id],'center',f.people.length>8?96:138)
 }
 for(const h of f.hazards){
  ctx.save();ctx.translate(h.x,h.y)
  if(h.bot)drone(t);else bird(t,Math.sign(h.vx))
  ctx.restore()
 }
 rect(0,0,1280,65,'#102446ef')
 label('FALLSKÄRM',26,33,27,'#ffde72','left')
 label(f.solo?'Solohopp':alive.length+' av '+f.people.length+' kvar',1254,33,25,snow,'right')
 label(landing?'Landning':t<2?'Ombord':t<4.6?'Hoppa!':f.solo?Math.ceil(30-f.elapsed)+' s kvar':Math.floor(f.elapsed)+' s',640,33,29)
 if(t<2){
  label('Gör er redo!',640,454,57)
  f.people.forEach((v,i)=>label((i+1)+' · '+v.u.name,640+(i-(f.people.length-1)/2)*Math.min(190,1160/f.people.length),540,22,paints[i],'center',Math.min(175,1120/f.people.length)))
 }
 else if(t<4.6)label('Styr undan för fåglar och drönare!',640,568,32)
 if(landing&&age>1.3)label(alive.length?alive[0].u.name+(age>3.7?' i mål!':' landar …'):'Försök igen!',640,167,51,'#ffdf67','center',1000)
 if(touchGuide&&!landing){
  const {x,y,dx,dy,r}=touchGuide
  dot(x,y,r,'#0c172d55');dot(x+dx*r*.65,y+dy*r*.65,r*.38,'#ffffffaa')
 }
}
function flightFrame(now){
 const f=flight
 if(phase!=='race'||!flightMode)return
 let delta=clamp((now-f.last)/1000,0,.1)
 f.last=now
 while(delta>0){const step=Math.min(delta,1/120);flightStep(f,step,now);delta-=step}
 paintFlight(f)
 if(f.stage==='land'&&f.t-f.since>(f.people.some(v=>!v.out)?5.2:1.9)){
  stopControls();phase='final';broadcast();return
 }
 if(now>=f.send){
  f.send=now+180
  for(const v of f.people)if(v.u.conn?.open)v.u.conn.send(stateFor(v.u))
 }
 requestAnimationFrame(flightFrame)
}
