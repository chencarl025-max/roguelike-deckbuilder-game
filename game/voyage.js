let run
const waters=['Lantern Bay','Needle Strait','Salt Orchard','Gloam Reach','The Narrows','Vesper Isle','Drowned Crown']
const rooms={
  Hunt:['Hunt','Fight a shoal • draft one card','spear'],
  Maw:['Elite','Dangerous pair • charm + draft','star'],
  Dock:['Harbor','Repair 16 hull or upgrade','anchor'],
  Reef:['Shallows','Remove a card or draft','wave'],
  Shrine:['Shrine','Trade 7 hull for a charm or repair 6','heart'],
  Crown:['Final boss','Defeat the Crown to end the voyage','crown']
}
function shuffle(a){
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[a[i],a[j]]=[a[j],a[i]]
  }
  return a
}
function newVoyage(){
  run={screen:'map',hp:54,max:54,score:0,stage:0,path:[],charms:[],kills:0,bells:0,
    deck:['spark','spark','sail','sail','flare','curl','nova','drift','spark','curl'],
    map:[['Hunt','Hunt'],shuffle(['Dock','Maw','Reef']),shuffle(['Hunt','Shrine']),
    shuffle(['Maw','Hunt','Dock']),shuffle(['Hunt','Maw']),shuffle(['Dock','Reef','Shrine']),['Crown']]}
  render()
}
function linked(stage,from,to){
  if(!stage || stage===6) return true
  return Math.abs((from-(run.map[stage-1].length-1)/2)-(to-(run.map[stage].length-1)/2))<=0.5
}
function routes(){
  return run.map[run.stage].map((room,i)=>({room,i})).filter(o=>linked(run.stage,run.path.at(-1),o.i))
}
function enterRoom(i){
  const option=routes().find(o=>o.i===i)
  if(!option) return
  run.path.push(i)
  run.room=option.room
  if(['Hunt','Maw','Crown'].includes(run.room)) startBattle()
  else {
    run.screen='shore'
    run.offer=shuffle(Object.keys(charms).filter(k=>!has(k)))[0]
  }
  render()
}
function repair(n){run.hp=Math.min(run.hp+n,run.max)}
function has(k){return run.charms.includes(k)}
function leaveRoom(){
  run.score+=50
  run.stage++
  run.screen='map'
  render()
}
function takeShoreChoice(first){
  if(run.room==='Dock'){
    if(!first) return openLedger('upgrade')
    repair(16)
  }
  if(run.room==='Reef'){
    if(first) return openLedger('remove')
    return draft()
  }
  if(run.room==='Shrine'){
    if(first){
      if(run.hp<=7)return
      run.hp-=7
      run.charms.push(run.offer)
    } else repair(6)
  }
  leaveRoom()
}
function draft(){
  if(run.room==='Reef')run.prize=null
  run.screen='draft'
  const pool=shuffle(Object.keys(prints).slice(2))
  run.choices=[pool.find(k=>prints[k][1]==='fire'),pool.find(k=>prints[k][1]==='tide')]
  run.choices.push(pool.find(k=>!run.choices.includes(k))+(run.room==='Maw'?'+':''))
  render()
}
function recruit(i){
  if(i===3) repair(4)
  else run.deck.push(run.choices[i])
  leaveRoom()
}
function finish(won){
  run.screen=won?'win':'loss'
  if(won) run.score+=550+run.hp*5
  try{
    const best=Math.max(run.score,Number(localStorage.bellwakeBest)||0)
    localStorage.bellwakeBest=best
    run.best=best
  }catch{run.best=run.score}
  render()
  sound(won?'win':'loss')
}
