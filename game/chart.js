function nodeAt(s,i){
  return [109+s*174,260+(i-(run.map[s].length-1)/2)*143]
}
function sailingChart(interactive=false){
  let tracks='',ports=''
  run.map.forEach((column,s)=>column.forEach((room,i)=>{
    const [x,y]=nodeAt(s,i)
    const visited=run.path[s]===i
    const sailed=visited&&(s<run.stage||run.screen==='win')
    const sunk=visited&&run.screen==='loss'&&!sailed
    const active=interactive&&s===run.stage&&linked(s,run.path.at(-1),i)&&run.screen==='map'
    if(s)run.map[s-1].forEach((_,p)=>{
      if(!linked(s,p,i))return
      const [a,b]=nodeAt(s-1,p)
      const chosen=run.path[s-1]===p
      const bright=chosen&&(visited||active)
      tracks+=`<g stroke-dasharray="${bright?'9 6':'3 9'}">${path(`M${a} ${b}C${a+91} ${b} ${x-91} ${y} ${x} ${y}`,'none',bright?gold:'#bde9d483',bright?5:3)}</g>`
    })
    const tint=sunk?coral:sailed?gold:room==='Crown'||room==='Maw'?coral:active?gold:'#9bced1'
    const size=s===6?96:70
    ports+=`<button class="port ${active?'lit':sailed?'sailed':''}" style="left:${x}px;top:${y}px;--t:${tint};--size:${size}px" ${active?'data-go="route" data-id="'+i+'"':'disabled'} title="${rooms[room][1]}">
      ${svg(100,100,dot(50,50,46,sailed?'#14524e':ink,tint,3)+dot(50,50,39,'none',tint)+group('translate(50 50) scale(.72)',emblem(rooms[room][2],tint)))}
      <b>${sunk?'Wrecked':(sailed?'✓ ':'')+rooms[room][0]}</b></button>`
  }))
  const coast=times(22,i=>group(`translate(${30+i*397%1275} ${i%2?4+i*11%53:485-i*17%53}) scale(${.4+i%5*.22})`,
    path('M-92 26L-48 15 -35 -16 -21 -4 0 -54 20 -11 32 -24 68 16 90 21 25 32Z','#0b293b','#58a2a2',2)+
    path('M-23 -3L0 -54 4 -14 -7 -20 -12 1 -12 -15 M29 -16L30 7 42 12 32 -24Z','#397378')+path('M-63 36H44M-40 44H17','none','#448489',2)))
  return `<div class="chart">${svg(1280,515,
    times(19,i=>dot(577,266,i*52+12,'none','#8fe3d413'))+
    times(72,i=>path(`M${i*233%1260} ${i*179%510}q7 6 14 0q7 6 14 0`,'none','#98e4db38',1.7))+
    coast+'<g opacity=".24">'+group('translate(1114 125) scale(.74)',compass(95))+'</g>'+tracks)}
    ${ports}<div class="destination">VII • DROWNED CROWN<br><strong>Voyage ends here</strong></div></div>`
}
function chartScreen(){
  const ended=run.screen!=='map'
  const victory=run.screen==='win'
  return `<section class="map">
    <h1>${ended?victory?'Victory • The bell rings again':'Lost to the deep':'Chart your course'}</h1>
    ${sailingChart(true)}
    <div class="choices">${ended?
      `<div class="tally">${run.kills} foes &nbsp; · &nbsp; ${run.bells} bells &nbsp; · &nbsp; <b>${run.score} points</b> &nbsp; · &nbsp; Best ${run.best}</div>${button('Sail again  ↵','reset')}`
      :routes().map(({room,i},k)=>{
        const details=room==='Hunt'?encounter(run.stage,i,room).map(t=>bestiary[t][0]).join(' + ')+' • draft':rooms[room][1]
        return button(`<small>${k+1} &nbsp; / &nbsp; ${waters[run.stage]}</small>${rooms[room][0]}<span>${details}</span>`,'route',i,'option')
      }).join('')}</div></section>`
}
