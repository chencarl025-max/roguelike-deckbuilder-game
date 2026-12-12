// Project the pending card and enemy intents without drawing or shuffling.
function forecast(card){
  const ringing=run.charge+bellGain(card)>=2
  let incoming=0, guard=run.guard+(card.guard||0)
  const changes=[]
  for(const foe of living()){
    const aimed=foe.id===run.target
    const hit=card.all||(aimed&&(card.ram?guard:card.hit))||0
    const burn=foe.burn+(card.scorch||0)+(aimed?card.burn||0:0)
    const direct=hit?Math.max(0,hit+run.power-foe.shield):0
    const loss=direct+(aimed&&card.ignite?burn:0)+(ringing?bellDamage():0)
    if(loss||burn){
      const remaining=foe.hp-loss-burn
      changes.push(foe.name+(remaining<=0?' sinks':' −'+(loss+burn)))
    }
    const plan=intent(foe)
    if(foe.hp>loss+burn&&plan.attack)incoming+=Math.max(0,plan.value-(aimed?card.weaken||0:0))
  }
  const risk=Math.max(0,incoming-guard)
  return (ringing?'✦ Ring!  ':'')+(changes.length?changes.join('  ·  ')+'   /   ':'')+risk+' hull at risk'
}
function showForecast(event){
  const card=event.target.closest('.hand .card')
  if(!card||ledger.open||run.screen!=='fight')return
  const banner=view.querySelector('.danger')
  if(!banner.dataset.base)banner.dataset.base=banner.innerHTML
  const data=cardInfo(run.hand[Number(card.dataset.id)])
  if(event.type==='pointerout'||event.type==='focusout'){
    banner.innerHTML=banner.dataset.base
    banner.classList.remove('preview')
  }else{
    banner.textContent=playable(data)?forecast(data):run.energy<data.cost?'Need more energy':'Not enough hull'
    banner.classList.add('preview')
  }
}
for(const type of ['pointerover','pointerout','focusin','focusout'])view.addEventListener(type,showForecast)
function impact(id){
  const target=view.querySelector(id===-2?'.ship':id===-1?'.ribbon':'.f'+id+' .monster')
  if(!target||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  target.animate([{translate:'0px',filter:'brightness(1.8)'},{translate:(id===-2?'-':'')+'12px',filter:'brightness(1.3)'},{translate:'0px'}],{duration:280,easing:'ease-out'})
}
