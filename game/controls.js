function act(action,id=0){
  if(action==='play')return playCard(id)
  if(action==='end')return endTurn()
  if(action==='sound')muted=!muted
  sound('click')
  switch(action){
    case 'sound':return render()
    case 'route':return enterRoom(id)
    case 'target':run.target=id;return render()
    case 'pick':return recruit(id)
    case 'shore':return takeShoreChoice(id===0)
    case 'confirm':ledger.innerHTML='End this voyage? '+button('Abandon','reset')+' '+button('Cancel','close');return
    case 'reset':ledger.close();return newVoyage()
    case 'close':return ledger.close()
    case 'upgrade':case 'remove':
      if(action==='upgrade') run.deck[id]+='+'
      else run.deck.splice(id,1)
      ledger.close()
      return leaveRoom()
    default:return openLedger(action)
  }
}
document.addEventListener('click',e=>{
  const button=e.target.closest('[data-go]')
  if(button&&!button.disabled)act(button.dataset.go,Number(button.dataset.id))
})
document.addEventListener('keydown',e=>{
  if(e.repeat&&e.key===' ')e.preventDefault()
  if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return
  const key=e.key.toLowerCase()
  if(ledger.open){
    if(key==='d'||key==='m'||key==='?') ledger.close()
    return
  }
  if(key==='d'||key==='m'||key==='?')return act({d:'deck',m:'map','?':'help'}[key])
  if(key==='enter'&&['win','loss'].includes(run.screen)&&e.target===document.body){
    e.preventDefault()
    return act('reset')
  }
  if(run.screen==='fight'){
    if(key===' '){e.preventDefault();return endTurn()}
    if(['arrowleft','arrowright'].includes(key))return act('target',living().find(f=>f.id!==run.target)?.id??run.target)
  }
  if(/^[1-6]$/.test(key)){
    const i=Number(key)-1
    if(run.screen==='map'&&routes()[i])return act('route',routes()[i].i)
    if(run.screen==='draft'&&i<4)act('pick',i)
    else if(run.screen==='shore'&&i<2)act('shore',i)
    else if(run.screen==='fight')act('play',i)
  }
})
function resizeBoard(){
  document.getElementById('stage').style.transform='translate(-50%,-50%) scale('+Math.min(innerWidth/1280,innerHeight/800)+')'
}
window.addEventListener('resize',resizeBoard)
resizeBoard()
newVoyage()
