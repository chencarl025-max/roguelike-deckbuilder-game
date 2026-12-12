const view=document.getElementById('view'),ledger=document.getElementById('ledger')
function button(label,go,id=0,style=''){
  return `<button class="${style}" data-go="${go}" data-id="${id}">${label}</button>`
}
function icon(key,color=gold){
  return svg(90,90,group('translate(45 45)',emblem(key,color)),'icon')
}
function header(){
  return `<header><strong>${icon('bell')} BELLWAKE</strong>
    <span class="hp">${icon('heart',coral)} ${run.hp} / ${run.max}</span>
    <span>Sea ${run.stage+1} / 7</span>
    <span class="points">${run.score} pts</span>
    <div class="relics">${run.charms.map(k=>`<span title="${charms[k]}">✦ ${k}</span>`).join(' ')}</div>
    ${button(icon('sail')+' Deck · '+run.deck.length,'deck') }${button('Map','map') }${button(muted?'Off':'♫','sound') }${button('?','help')}</header>`
}
function cardFace(code,i,mode){
  const c=cardInfo(code)
  const small=mode==='play'
  const locked=small&&!playable(c)
  return `<button data-go="${mode}" data-id="${i}" class="card ${c.suit} ${locked?'locked':''}" ${mode==='inspect'||locked?'disabled':''}>
    <div class="print">${tarot(c)}<b class="cost">${c.cost}</b></div>
    <div class="cardname">${c.title}</div>
    <div class="suit">${c.suit}${c.once?' • once':''}</div>
    <div class="rules ${rules(c).split('<br>').length>2?'compact':''}" >${rules(c)}</div>
    ${small||mode==='pick'?`<small>${i+1}</small>`:''}</button>`
}
function enemy(f){
  const p=intent(f)
  const type=p.attack?p.drain?'draining':'attacking':'buff'
  return `<button class="foe f${f.id} ${run.target===f.id?'target':''} ${f.kind}" data-go="target" data-id="${f.id}" title="${p.detail}">
    <div class="plan ${type}">${icon(p.attack?p.drain?'moon':'spear':p.act==='Ward'?'gem':'sun',ivory)} ${p.act} <b>${p.value}</b></div>
    <div class="monster">${creature(f.kind)}</div>
    <div class="vitals"><div>${f.name} <b>${f.hp}/${f.max}</b></div><div class="track"><i style="width:${100*f.hp/f.max}%"></i></div></div>
    <div class="status">${f.burn?'Burn '+f.burn+' ':''}${f.shield?'Ward '+f.shield:''}</div></button>`
}
function battle(){
  const incoming=living().filter(f=>f.hp>f.burn).map(intent).reduce((s,p)=>s+(p.attack?p.value:0),0)
  return `<section class="battle">${horizon()}
    <div class="place"><small>TURN ${run.turn} &nbsp; / &nbsp; ${rooms[run.room][0]}</small>${waters[run.stage]}</div>
    <div class="ship">${lanternShip()}</div>
    <div class="vitals boat"><div>Last Light <b>${run.guard} guard</b></div><div class="track"><i style="width:${100*run.hp/run.max}%"></i></div></div>
    ${living().map(enemy).join('')}
    <div class="ribbon">
    <div class="bell">${icon('bell')} ${times(2,i=>`<em class="${i<run.charge?'full':''}"></em>`)}
    <b>${run.last?'Play '+(run.last==='fire'?'Tide':'Fire')+' next':'Alternate Fire & Tide'}</b>
    <span>Ring for ${bellDamage()} to all</span></div>
    <div class="danger" aria-live="polite">${run.power?'+'+run.power+' hit &nbsp; · &nbsp; ':''}${incoming} incoming &nbsp; / &nbsp; ${Math.max(0,incoming-run.guard)} hull at risk</div></div>
    <div class="left">
      <div class="energy">${run.energy}<sub>/${run.turn===1&&has('Sun')?4:3}</sub></div><small>ENERGY</small>
      ${button(icon('bell')+'<b>'+run.draw.length+'</b>','draw',0,'pile')}<small>DRAW</small>
    </div>
    <div class="hand ${run.hand.length===6?'six':''}">${run.hand.map((k,i)=>cardFace(k,i,'play')).join('')||'Hand empty • end turn'}</div>
    <div class="right">${button(icon('wave',aqua)+'<b>'+run.discard.length+'</b>','discard',0,'pile')}<small>DISCARD</small>
    ${button('End Turn<span>SPACE</span>','end',0,'end')}</div>
    <footer>← → &nbsp; Aim or click a creature &nbsp; &nbsp; ✦ &nbsp; &nbsp; 1–6 &nbsp; Play a card &nbsp; &nbsp; ✦ &nbsp; &nbsp; D &nbsp; Deck &nbsp; &nbsp; ✦ &nbsp; &nbsp; ? &nbsp; Guide</footer>
  </section>`
}
function reward(){
  return `<section class="reward">${horizon()}<div class="veil"></div>
    <small>${run.room==='Reef'?'Shallows':run.prize?'New charm • '+run.prize+' — '+charms[run.prize]:'Waters cleared'}</small>
    <h1>Choose a card</h1>
    <div class="draft">${run.choices.map((k,i)=>cardFace(k,i,'pick')).join('')}</div>
    ${button('4 &nbsp; Skip and repair 4 hull','pick',3)}</section>`
}
function shore(){
  const choices={Dock:['Repair 16 hull','Upgrade a card'],Reef:['Remove a card','Draft a card'],Shrine:['Trade 7 hull for '+run.offer,'Repair 6 hull']}[run.room]
  return `<section class="reward">${horizon()}<div class="veil"></div><small>${waters[run.stage]}</small><h1>${rooms[run.room][0]}</h1>
    ${icon(rooms[run.room][2])}<p>${run.room==='Shrine'?run.offer+' • '+charms[run.offer]:rooms[run.room][1]}</p>
    ${choices.map((label,i)=>button((i+1)+' &nbsp; '+label,'shore',i)).join(' ')}</section>`
}
function openLedger(mode){
  const titles={deck:'Your deck • '+run.deck.length+' cards',draw:'Draw pile • unordered',discard:'Discard pile',upgrade:'Choose a card to gild',remove:'Choose a card to remove',help:'Captain’s guide',map:'Voyage map'}
  const help=`<p>Cross seven seas and defeat the Crown and its escort. Your hull carries over. Sinking ends the run.</p>
  <p><b>Aim</b> with arrows or click a creature. Click cards or use 1–6. Pay the number on the card. End with Space. Unused cards are discarded, guard resets and energy refills. Draw five each turn, hold six at most. Once cards stay out until the next fight.</p>
  <p><b>Bell</b> • Each switch between Fire and Tide adds a diamond, even across turns. Two diamonds deal ${bellDamage()} to every foe through wards.</p>
  <p><b>Intent</b> • Guard absorbs attacks left to right. Drain costs 1 energy next turn if it pierces guard. Fury raises all foes’ damage. Ward shields all foes for a turn. Burn bypasses shields before foes act, then fades by one. Weakening lasts one turn.</p>
  <p><b>Score</b> • 100 per foe, 20 per ring, 50 per crossing, 120 extra per elite, 10 per turn under nine. Victory adds 550 plus 5 per hull.</p>
  ${run.charms.map(k=>k+' — '+charms[k]).join('<br>')}<p>${button('Abandon voyage…','confirm')}</p>`
  let cards=run[mode]||run.deck
  if(mode==='draw') cards=[...cards].sort()
  ledger.className=mode
  ledger.innerHTML=button('Close  ×','close',0,'close')+'<h2>'+titles[mode]+'</h2>'+
    (mode==='help'?help:mode==='map'?sailingChart():`<div class="collection">${cards.map((k,i)=>mode==='upgrade'&&k.endsWith('+')?'':cardFace(k+(mode==='upgrade'?'+':''),i,['upgrade','remove'].includes(mode)?mode:'inspect')).join('')||'Empty'}</div>`)
  ledger.showModal()
  if(mode==='map')ledger.querySelector('.chart').style.zoom=Math.min(.95,(ledger.clientWidth-56)/1280)
  ledger.scrollTop=0
}
function render(){
  view.innerHTML=(run.screen==='map'||run.screen==='loss'||run.screen==='win'?svg(1,1,skyChart(),'defs'):'')+header()+({fight:battle,shore,draft:reward}[run.screen]||chartScreen)()
}
