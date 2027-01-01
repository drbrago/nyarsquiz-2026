// The host owns the room, clock and scores. PeerJS provides signalling only.
const roomKey=pin=>'nyq26-se-'+pin
const options={config:{iceServers:[{urls:'stun:stun.l.google.com:19302'}]}}
const players=new Map()
const hostKey=Symbol('host')
const aliasBox=document.querySelector('#hostAlias')
function editHost(){
 const me=players.get(hostKey)
 aliasBox.querySelector('input').value=me?.name||''
 aliasBox.querySelector('output').textContent=''
 aliasBox.querySelector('#hostOut').hidden=!me
 aliasBox.showModal()
 aliasBox.querySelector('input').select()
}
function saveHost(e){
 e.preventDefault()
 if(phase!=='lobby')return
 const name=aliasBox.querySelector('input').value.trim()
 const error=aliasBox.querySelector('output')
 if(!name){error.textContent='Skriv ett alias.';return}
 if([...players].some(([key,v])=>key!==hostKey&&v.name.toLowerCase()===name.toLowerCase())){
  error.textContent='Namnet är upptaget. Välj ett annat.'
  return
 }
 players.set(hostKey,{name,score:0,answer:0})
 aliasBox.close()
 broadcast()
}
function removeHost(){
 players.delete(hostKey)
 aliasBox.close()
 broadcast()
}
function recordAnswer(user,choice){
 if(phase!=='ask'||!user||user.answer||![1,2,3].includes(choice))return
 if(endTime&&Date.now()>=endTime){revealLive();return}
 user.answer=choice
 if([...players.values()].every(v=>v.answer))revealLive()
 else broadcast()
}
function hostVote(n){recordAnswer(players.get(hostKey),n)}
document.addEventListener('keydown',e=>{
 if(!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&/^[123]$/.test(e.key)&&!document.querySelector('dialog[open]'))hostVote(Number(e.key))
})
let peer,channel,pin,qr,phase='lobby',question=0,endTime=0,duration=30,gameId=0
let timeout,clockTimer,joinTimeout,guestState,guestName,guestToken
const randomId=()=>Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-')
function screenLive(content,exit=true){
 show('live',content)
 document.body.classList.add('live')
 leftBox.innerHTML=exit?btn('Lämna','leaveRoom()'):''
}
function leaveRoom(){
 if(peer&&!confirm('Vill du lämna? '+(pin?'Då avslutas spelet för alla.':'Du kan gå med igen från samma flik.')))return
 history.replaceState(null,'',location.pathname+location.search)
 location.reload()
}
function problem(message,guest=false){
 if(typeof stopControls==="function")stopControls()
 clearTimeout(joinTimeout)
 const old=peer
 peer=null
 old?.destroy()
 screenLive('<h2>'+safe(message)+'</h2><p>Använd samma wifi och kontrollera att spelledaren har rummet öppet.</p>'+
 (guest?btn('Försök igen','joinForm(lastPin)','primary'):btn('Nytt rum','hostGame()','primary'))+btn('Till startsidan','leaveRoom()'),false)
}
function connectPeer(id){
 const p=new Peer(id,options)
 peer=p
 p.on('disconnected',()=>{if(peer===p&&!p.destroyed)setTimeout(()=>{if(peer===p&&p.disconnected&&!p.destroyed)p.reconnect()},1500)})
 p.on('error',e=>{
  if(peer!==p)return
  if(id&&e.type==='unavailable-id'){peer=null;p.destroy();hostGame();return}
  if(!id&&channel?.open)return
  if(!id)problem(e.type==='peer-unavailable'?'Hittar inte rummet':'Kontakten bröts',true)
  else if(!p.open&&players.size===0)problem('Kunde inte öppna rummet')
 })
 return p
}
function hostGame(){
 if(!window.Peer||!window.qrcode)return problem('Flerspelarläget kräver internet')
 screenLive('<h2>Öppnar rummet …</h2>')
 pin=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000)
 const p=connectPeer(roomKey(pin))
 clearTimeout(joinTimeout)
 joinTimeout=setTimeout(()=>problem('Rummet svarar inte'),16000)
 p.on('open',()=>{
  if(p!==peer)return
  clearTimeout(joinTimeout)
  const code=qrcode(0,'M')
  code.addData(location.origin+location.pathname+(flightMode?'?spel=fallskarm#':raceMode?'?spel=banan#':tagPro?'?quiz=gorilla-expert#':gorilla?'?quiz=gorilla#':expert?'?quiz=expert#':marvel?'?quiz=marvel#':'?quiz=nyar#')+pin)
  code.make()
  qr=code.createSvgTag({scalable:true,margin:8,cellSize:2})
  renderHost()
 })
 p.on('connection',c=>{
  let user
  const stop=setTimeout(()=>{if(!user)c.close()},15000)
  c.on('data',m=>{
   if(peer!==p||!m||typeof m!=='object')return
   if(m.type==='join'&&!user){
    const name=typeof m.name==='string'?m.name.trim().slice(0,14):''
    if(c.serialization!=='json'||!name||typeof m.token!=='string'||!/^\d{1,10}(-\d{1,10}){3}$/.test(m.token))return
    const known=players.get(m.token)
    if(!known){
     if(phase!=='lobby')return c.send({error:'Spelet har redan börjat'})
     if(players.size>=12+Number(players.has(hostKey)))return c.send({error:'Rummet är fullt'})
     if([...players.values()].some(v=>v.name.toLowerCase()===name.toLowerCase()))return c.send({error:'Namnet är upptaget. Välj ett annat.'})
    }
    clearTimeout(stop)
    user=known||{name,score:0,answer:0}
    const prev=user.conn
    user.conn=c
    players.set(m.token,user)
    prev?.close()
    broadcast()
   }else if(user&&user.conn===c&&m.type==='drive'&&phase==='race'&&m.game===gameId){
    steer(user,m.x,m.y)
   }else if(user&&user.conn===c&&m.type==='answer'&&phase==='ask'&&m.q===question&&m.game===gameId){
    recordAnswer(user,m.choice)
   }
  })
  const disconnect=()=>{
   clearTimeout(stop)
   if(user&&user.conn===c&&peer===p){
    user.conn=null
    if(phase==='lobby')players.delete([...players].find(([,v])=>v===user)?.[0])
    broadcast()
   }
  }
  c.on('close',disconnect);c.on('error',disconnect)
 })
}
function stateFor(user){
 const list=[...players.values()]
 return {tagPro,flight:flightMode,sky:flightMode?flightStatus(user):null,gorilla,expert,race:raceMode,driver:list.indexOf(user),marvel,phase,q:question,game:gameId,remaining:endTime?Math.max(0,endTime-Date.now()):null,
  count:list.length,answered:list.filter(v=>v.answer).length,answer:user?.answer||0,score:user?.score||0,
  names:list.map(v=>v.name),rank:['scores','final'].includes(phase)?list.map(v=>[v.name,v.score]).sort((a,b)=>b[1]-a[1]):[],
  votes:phase==='reveal'?[1,2,3].map(n=>list.filter(v=>v.answer===n).length):[]}
}
function broadcast(){
 for(const user of players.values())if(user.conn?.open)user.conn.send(stateFor(user))
 renderHost()
}
function renderHost(){
 if(flightMode&&phase!=='lobby')return flightScreen(stateFor(players.get(hostKey)),true)
 if(raceMode&&phase!=='lobby')return raceScreen(stateFor(players.get(hostKey)),true)
 const me=players.get(hostKey)
 const s=stateFor(me)
 if(phase==='lobby'){
  screenLive('<small>'+quizTitle+' · Spelrum</small><div id="room">'+qr+
  '<div><p>Skanna med mobilen</p><div class="pin">'+pin+'</div><p>eller välj Gå med och ange koden</p><button id="hostToggle" onclick="editHost()" class="'+(me?'chosen':'')+'">'+(me?'✓ '+safe(me.name)+' · Ändra':'+ Jag vill också spela')+'</button></div></div>'+
  '<div class="roster">'+(s.names.map(n=>'<span>'+safe(n)+'</span>').join('')||'Väntar på spelare …')+'</div>'+
  (flightMode?'<p id="driverHelp">Alla hoppar automatiskt. Styr med mobilen och undvik fåglar och drönare. Värden styr med piltangenterna eller genom att dra på skärmen.</p>':raceMode?'<p id="driverHelp">Samla flest bananer på 30 sekunder! Styr med mobilen. Värden kan använda piltangenterna eller dra på kartan.</p>':'<div class="row">'+[20,30,0].map(t=>btn(t?t+' sek':'Utan tid','duration='+t+';renderHost()',duration===t?'chosen':'')).join('')+'</div>')+
  '<button class="primary"  onclick="beginLive()" '+(s.count?'':'disabled')+'>Starta '+(flightMode?'hoppet':raceMode?'racet':'quizet')+' · '+s.count+'/'+(me?13:12)+'</button>'+
  '<p class="muted">Låt den här skärmen vara öppen. Anslut via samma wifi. Använd smeknamn.</p>')
 }else drawGame(s,true)
}
function beginLive(){
 if(!players.size||phase!=='lobby')return
 gameId++;question=0
 for(const v of players.values())v.score=0
 if(flightMode)return startFlight()
 if(raceMode)return startRace()
 askLive()
}
function askLive(){
 phase='ask'
 for(const v of players.values())v.answer=0
 endTime=duration?Date.now()+duration*1000:0
 clearTimeout(timeout)
 if(duration)timeout=setTimeout(revealLive,duration*1000)
 broadcast()
}
function revealLive(){
 if(phase!=='ask')return
 clearTimeout(timeout);endTime=0;phase='reveal'
 for(const v of players.values())if(v.answer===questions[question][2])v.score++
 broadcast()
}
function nextLive(){
 if(phase==='reveal'){phase=question===questions.length-1?'final':'scores';broadcast()}
 else if(phase==='scores'){question++;askLive()}
 else if(phase==='final'){
  for(const [key,v] of players)if(key!==hostKey&&!v.conn?.open)players.delete(key)
  phase='lobby';broadcast()
 }
}
function drawGame(s,host){
 clearInterval(clockTimer)
 const [q,a,k,f]=questions[s.q],open=s.phase==='ask',last=s.phase==='final'
 const me=host&&players.get(hostKey)
 let html='<small>'+rounds[s.q>>2]+' · Fråga '+(s.q+1)+' av '+questions.length+'</small>'
 if(last||s.phase==='scores'){
  const winners=s.rank.filter(r=>r[1]===s.rank[0][1])
  html='<small>'+(last?(tagPro?'✦ Gorilla Tag · Expert ✦':gorilla?'✦ Gorilla Tag · Final ✦':marvel?'✦ Marvelquiz · Final ✦':'✦ Gott nytt år! ✦'):'Efter fråga '+(s.q+1))+'</small><h2>'+
   (last?(winners.length>1?'Delad förstaplats!':safe(winners[0][0])+' vinner!'):'Poängställning')+'</h2><div class="scores">'+
   s.rank.map(([n,v])=>'<div><span>'+ (s.rank.findIndex(r=>r[1]===v)+1)+'. '+safe(n)+'</span><span>'+v+' p</span></div>').join('')+'</div>'
 }else{
  html+=promptHtml(s.q)+'<div class="answers'+(me&&open?' private':'')+'">'+a.split('|').map((v,j)=>{
   const n=j+1,correct=!open&&n===k
   return '<button class="answer '+(correct?'right':!host&&s.answer===n?'picked':'')+'" '+((host&&!me)||!open||s.answer?'disabled':'onclick="'+(host?'hostVote':'vote')+'('+n+')"')+'><b>'+n+'</b><span>'+(correct?'✓ ':'')+v+'</span>'+(!open&&host?'<span class="muted">'+s.votes[j]+' svar</span>':'')+'</button>'
  }).join('')+'</div>'
  if(open)html+='<p><strong id="clock"></strong> '+(host?(me?safe(me.name)+(s.answer?' · Svar mottaget ✓ · ':' · Välj 1, 2 eller 3 · '):'')+s.answered+' av '+s.count+' har svarat':s.answer?'Svar mottaget ✓':'Tryck på ditt svar')+'</p>'
  else html+='<p>'+(host&&!me?'':(me?safe(me.name)+' · ':'')+'<strong>'+(s.answer===k?'Rätt! +1 poäng':s.answer?'Fel svar':'Inget svar')+'</strong> · '+s.score+' p</p><p>')+f+'</p>'
 }
 if(host&&!(open&&me&&!s.answer))html+=open?btn('Visa rätt svar','revealLive()','primary'):go(last?'Till lobbyn':s.phase==='scores'?'Nästa fråga':s.q===questions.length-1?'Visa vinnaren':'Poängställning','nextLive()')
 else if(!host)html+='<p class="muted">'+safe(guestName)+' · '+s.score+' p</p>'
 screenLive(html)
 if(open&&s.remaining!==null){
  const until=Date.now()+s.remaining,node=document.querySelector('#clock')
  const tick=()=>{node.textContent=Math.max(0,Math.ceil((until-Date.now())/1000))+' s · '}
  tick();clockTimer=setInterval(tick,200)
 }
}
let lastPin=''
function joinForm(code=''){
 lastPin=code
 screenLive('<small>'+quizTitle+'</small><h2>Gå med i ett spel</h2><form onsubmit="joinGame(event)"><input aria-label="Spelkod" placeholder="Spelkod" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required value="'+code+'"><input aria-label="Smeknamn" placeholder="Smeknamn" maxlength="14" required value="'+safe(guestName||'')+'"><button class="primary">Gå med →</button></form><p class="muted">Använd samma wifi som spelledaren. PeerJS hjälper era enheter att få kontakt.</p>',false)
 leftBox.innerHTML=btn('← Tillbaka','history.replaceState(null,"",location.pathname+location.search);home()')
}
function joinGame(e){
 e.preventDefault()
 lastPin=e.target.elements[0].value
 guestName=e.target.elements[1].value.trim()
 if(!guestName){e.target.elements[1].focus();return}
 if(!window.Peer)return problem('Flerspelarläget kräver internet',true)
 guestToken=randomId()
 try{
  const key='nyq-'+lastPin+'-'+guestName
  guestToken=sessionStorage.getItem(key)||guestToken;sessionStorage.setItem(key,guestToken)
 }catch{}
 history.replaceState(null,'','#'+lastPin)
 screenLive('<h2>Ansluter …</h2>')
 const p=connectPeer(undefined)
 joinTimeout=setTimeout(()=>problem('Ingen kontakt med spelledaren',true),18000)
 p.on('open',()=>{
  if(p!==peer||channel?.open)return
  const c=channel=p.connect(roomKey(lastPin),{serialization:'json',reliable:true})
  c.on('open',()=>c.send({type:'join',name:guestName,token:guestToken}))
  c.on('data',s=>{
   if(peer!==p)return
   clearTimeout(joinTimeout)
   if(s?.error)return problem(String(s.error),true)
   if(!s||!['lobby','race','ask','reveal','scores','final'].includes(s.phase)||
      !Number.isInteger(s.q)||!questions[s.q]||![s.count,s.score,s.answered,s.answer].every(Number.isInteger)||
      !Array.isArray(s.rank)||!s.rank.every(r=>Array.isArray(r)&&typeof r[0]==='string'&&Number.isInteger(r[1])))return
   if(s.phase==='race'&&!s.race)return
   const tag=s.gorilla===true&&!s.marvel
   const pro=tag&&s.tagPro===true
   const hard=s.expert===true&&s.marvel===true
   if(flightMode!==(s.flight===true)||raceMode!==(s.race===true)||(!s.race&&(marvel!==(s.marvel===true)||expert!==hard||gorilla!==tag||tagPro!==pro))){
    raceMode=s.race===true
    flightMode=raceMode&&s.flight===true
    if(raceMode){quizTitle=document.title=flightMode?'Fallskärm':'Bananracet';document.documentElement.classList.remove('films','expert','jungle','pro')}
    else setQuiz(s.marvel===true,hard,tag,pro)
    history.replaceState(null,'',location.pathname+(flightMode?'?spel=fallskarm#':raceMode?'?spel=banan#':tagPro?'?quiz=gorilla-expert#':gorilla?'?quiz=gorilla#':expert?'?quiz=expert#':marvel?'?quiz=marvel#':'?quiz=nyar#')+lastPin)
   }
   guestState=s
   if(s.phase==='lobby')screenLive('<small>Spelkod '+lastPin+'</small><h2>Du är med, '+safe(guestName)+'!</h2><p>'+s.count+' i rummet · Väntar på start …</p>')
   else if(flightMode)flightScreen(s,false)
   else if(raceMode)raceScreen(s,false)
   else drawGame(s,false)
  })
  c.on('close',()=>{if(peer===p)problem('Kontakten bröts',true)})
 })
}
function vote(choice){
 if(guestState.phase!=='ask'||guestState.answer)return
 if(!channel?.open)return problem('Kontakten bröts',true)
 main.querySelectorAll('.answer').forEach(el=>el.disabled=true)
 channel.send({type:'answer',choice,q:guestState.q,game:guestState.game})
}
