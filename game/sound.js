let audio,muted=false
function sound(event){
  if(muted||!window.AudioContext)return
  audio ||= new AudioContext()
  if(audio.state==='suspended')audio.resume()
  const notes={fire:[330,220],tide:[392,587],bell:[523,784,1047],hurt:[148,87],win:[330,494,659,988],loss:[262,196,147],reward:[440,660,880],click:[440]}
  ;(notes[event]||notes.click).forEach((hz,i)=>{
    const osc=audio.createOscillator(),gain=audio.createGain()
    const start=audio.currentTime+i*.075
    osc.type=['hurt','fire'].includes(event)?'triangle':'sine'
    osc.frequency.value=hz
    gain.gain.setValueAtTime(0,start)
    gain.gain.linearRampToValueAtTime(.07,start+.009)
    gain.gain.exponentialRampToValueAtTime(.0001,start+(event==='bell'?.92:.36))
    osc.connect(gain).connect(audio.destination)
    osc.start(start)
    osc.stop(start+1)
  })
}
function splash(id,label){
  requestAnimationFrame(()=>impact(id))
  const tag=document.createElement('div')
  tag.className='float'
  tag.textContent=label
  tag.style.left=[248,506,736,1058][id+2]+'px'
  tag.style.top=(id===-1?288:253+document.querySelectorAll('.float').length%3*43)+'px'
  document.getElementById('effects').append(tag)
  setTimeout(()=>tag.remove(),860)
}
