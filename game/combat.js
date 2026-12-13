const bestiary={
  fang:['Giltjaw',22,[['Bite',8],['Fury',3],['Bite',10]]],
  silk:['Silkbell',18,[['Drain',4],['Ward',8],['Sting',9]]],
  eye:['Violet Eye',29,[['Ward',7],['Crush',13],['Drain',6]]],
  king:['The Crown',95,[['Crush',14],['Drain',8],['Fury',4],['Surge',21]]]
}
function encounter(stage,lane,room){
  if(room==='Crown') return ['king','silk']
  if(room==='Maw') return lane%2?['eye','fang']:['fang','eye']
  return lane%2?['silk','fang']:stage===0?['fang','silk']:['eye','silk']
}
function startBattle(){
  const elite=run.room==='Maw'
  const pack=encounter(run.stage,run.path.at(-1),run.room)
  const foes=pack.map((kind,i)=>{
    const [name,base,cycle]=bestiary[kind]
    const max=base+(kind==='king'?0:run.stage*2)+(elite?6:0)
    return {name,kind,max,hp:max,cycle,burn:0,shield:0,strength:elite?2:0,weak:0,id:i}
  })
  Object.assign(run,{screen:'fight',foes,target:0,turn:0,power:has('Lens')?2:0,
    charge:0,last:null,draw:shuffle([...run.deck]),hand:[],discard:[],spent:[],drain:0,prize:null})
  beginTurn()
}
function beginTurn(){
  run.turn++
  run.guard=has('Pearl')?3:0
  run.energy=3+(has('Sun')&&run.turn===1?1:0)-run.drain
  run.drain=0
  drawCards(5)
}
function intent(f){
  const [act,n]=f.cycle[(run.turn-1)%f.cycle.length]
  const attack=!['Ward','Fury'].includes(act)
  const value=attack?Math.max(0,n+f.strength-f.weak):n
  return {act,value,attack,drain:act==='Drain',detail:act==='Drain'?'Lose 1 energy next turn if hull is hit':act==='Ward'?'Protect all foes for one turn':act==='Fury'?'Increase all enemy attacks permanently':'Damage to hull after guard'}
}
function living(){return run.foes.filter(f=>f.hp>0)}
function damage(f,n,pierce=false){
  if(f.hp<=0||!n)return
  const stopped=pierce?0:Math.min(n,f.shield)
  const lost=Math.min(f.hp,n-stopped)
  f.shield-=stopped
  f.hp-=lost
  splash(f.id,lost?'−'+lost:'Blocked')
  if(!f.hp){
    run.kills++
    run.score+=100
    if(f.id===run.target) run.target=living()[0]?.id
  }
}
function checkVictory(){
  if(living().length) return false
  run.score+=Math.max(0,9-run.turn)*10
  if(has('Gull'))repair(5)
  if(run.room==='Crown')finish(true)
  else{
    if(run.room==='Maw'){
      run.prize=shuffle(Object.keys(charms).filter(k=>!has(k)))[0]
      run.charms.push(run.prize)
      run.score+=120
    }
    draft()
    sound('reward')
  }
  return true
}
function bellDamage(){return has('Chime')?10:6}
function bellGain(c){return Number(Boolean(run.last&&c.suit!==run.last))+(c.charge||0)}
function playable(c){return run.energy>=c.cost && run.hp>(c.costHP||0)}
function playCard(i){
  if(run.screen!=='fight'||!run.hand[i]) return
  const c=cardInfo(run.hand[i])
  if(!playable(c))return sound('loss')
  const f=run.foes[run.target]
  run.energy+= (c.energy||0)-c.cost
  run.hp-=c.costHP||0
  repair(c.mend||0)
  run.guard+=c.guard||0
  run.power+=c.power||0
  f.weak+=c.weaken||0
  f.burn+=c.burn||0
  if(c.hit) damage(f,c.hit+run.power)
  if(c.execute&&!f.hp) run.energy+=2
  if(c.ram)damage(f,run.guard+run.power)
  if(c.ignite)damage(f,f.burn,true)
  if(c.all) for(const foe of living()){
    foe.burn+=c.scorch||0
    damage(foe,c.all+run.power)
  }
  run.charge+=bellGain(c)
  run.last=c.suit
  const ring=run.charge>=2
  if(ring){
    run.bells++
    run.charge-=2
    run.score+=20
    for(const foe of living()) damage(foe,bellDamage(),true)
    splash(-1,'BELL  ✦  '+bellDamage()+' ALL')
  }
  sound(ring?'bell':c.suit)
  const [used]=run.hand.splice(i,1)
  drawCards(c.draw||0)
  run[c.once?'spent':'discard'].push(used)
  if(!checkVictory()) render()
}
function endTurn(){
  if(run.screen!=='fight')return
  for(const f of living()){
    f.shield=0
    damage(f,f.burn,true)
    if(!has('Coal')&&f.burn) f.burn--
  }
  if(checkVictory())return
  const plans=living().map(intent)
  let hurt=0
  for(const {act,value,attack,drain} of plans){
    if(attack){
      const hit=Math.max(0,value-run.guard)
      run.guard=Math.max(0,run.guard-value)
      hurt+=hit
      if(drain&&hit)run.drain=1
    }else for(const f of living()) f[act==='Ward'?'shield':'strength']+=value
  }
  run.hp=Math.max(0,run.hp-hurt)
  if(!run.hp)return finish(false)
  splash(-2,hurt?'−'+hurt+' HULL':'SAFE')
  for(const f of living())f.weak=0
  run.discard.push(...run.hand.splice(0))
  beginTurn()
  render()
  sound(hurt?'hurt':'tide')
}
