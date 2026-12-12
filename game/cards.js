// Each print has two faces, a plain impression and a gilded upgrade.
const prints = {
  spark: ['Sun Pike','fire','spear',1, n=>({hit:8+4*n})],
  sail: ['Reef Sail','tide','sail',1, n=>({guard:7+4*n})],
  flare: ['Flarefin','fire','fish',1, n=>({hit:4+3*n,burn:3+n})],
  curl: ['Riptide','tide','wave',1, n=>({hit:5+3*n,guard:4+2*n})],
  nova: ['Starfall','fire','sun',2, n=>({all:11+5*n})],
  drift: ['Slipstream','tide','feather',0, n=>({draw:1,guard:2+3*n,once:true})],
  ink: ['Ink Veil','tide','jelly',1, n=>({guard:5+2*n,weaken:5+3*n})],
  kiln: ['Kiln Heart','fire','heart',1, n=>({power:3+2*n,once:true})],
  echo: ['Echo Shell','tide','shell',1, n=>({charge:1,draw:1+n})],
  pyre: ['Fire Bloom','fire','bloom',1, n=>({burn:6+3*n,ignite:true})],
  keel: ['Iron Keel','tide','anchor',2, n=>({guard:13+4*n,ram:true})],
  rush: ['Blood Moon','fire','moon',0, n=>({costHP:3,energy:1+n,draw:1,once:true})],
  gale: ['Gale Song','tide','star',1, n=>({draw:2,energy:n,guard:3})],
  ray: ['Dawn Ray','fire','ray',2, n=>({hit:16+7*n,execute:true})],
  foam: ['Sea Glass','tide','gem',1, n=>({mend:4+3*n,guard:5,once:true})],
  coal: ['Cinder Rain','fire','comet',1, n=>({all:4+2*n,scorch:2+n})]
}
function cardInfo(code){
  const [title,suit,art,cost,face]=prints[code.replace('+','')]
  const gilded=code.endsWith('+')
  return {title:title+(gilded?'+':''),suit,art,cost,...face(Number(gilded))}
}
function rules(c){
  const lines=[]
  const add=(k,t)=>{if(c[k]) lines.push(t.replace('#',c[k]))}
  add('hit','Deal # damage')
  add('all','Hit all for #')
  add('guard','Gain # guard')
  add('burn','Apply # burn')
  add('scorch','Burn all for #')
  add('costHP','Lose # hull')
  add('energy','+# energy')
  add('charge','+1 bell charge')
  add('weaken','−# attack this turn')
  add('mend','Repair # hull')
  add('draw','Draw #')
  add('ram','Hit for total guard')
  add('power','+# hit this fight')
  add('execute','Kill: +2 energy')
  add('ignite','Trigger burn now')
  return lines.join('<br>')
}
const charms={
  Pearl:'Start each turn with 3 guard',
  Chime:'Bell strikes for 10 instead of 6',
  Coal:'Burn never fades',
  Sun:'Start each battle with +1 energy',
  Gull:'Repair 5 after each battle',
  Lens:'Direct hits deal +2 damage'
}
function drawCards(n){
  while(n-- && run.hand.length<6){
    if(!run.draw.length) run.draw=shuffle(run.discard.splice(0))
    if(!run.draw.length) break
    run.hand.push(run.draw.pop())
  }
}
