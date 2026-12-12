// Vector cuts use a shared ink and a small set of enamel colours.
const ink='#06182a',gold='#ffcd70',ivory='#fff1c6',aqua='#60f3dc',coral='#ff7356'
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const path=(d,fill='none',stroke='none',w=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
const dot=(x,y,r,fill,stroke='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
const group=(t,s)=>`<g transform="${t}">${s}</g>`
const svg=(w,h,content,cls='')=>`<svg class="${cls}" viewBox="0 0 ${w} ${h}" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${content}</svg>`
const sparkle=(x,y,r,color)=>group(`translate(${x} ${y}) scale(${r})`,path('M0 -1 Q.13 -.12 .72 0 Q.13 .12 0 1 Q-.13 .12 -.72 0 Q-.13 -.12 0 -1',color))
function skyChart(){
  return `<defs>
    <linearGradient id="night" x2="0" y2="1"><stop stop-color="#07142b"/><stop offset=".44" stop-color="#174464"/><stop offset=".68" stop-color="#638b91"/><stop offset="1" stop-color="#f7ae78"/></linearGradient>
    <linearGradient id="deep" x2="0" y2="1"><stop stop-color="#168192"/><stop offset="1" stop-color="#071829"/></linearGradient>
    <radialGradient id="haze"><stop stop-color="#ffc570" stop-opacity=".76"/><stop offset="1" stop-color="#f8b887" stop-opacity="0"/></radialGradient>
    <linearGradient id="flame" x2=".4" y2="1"><stop stop-color="#ffdd87"/><stop offset=".32" stop-color="#ff7550"/><stop offset="1" stop-color="#951b41"/></linearGradient>
    <linearGradient id="ice" x2=".25" y2="1"><stop stop-color="#beffdf"/><stop offset=".5" stop-color="#1dc6be"/><stop offset="1" stop-color="#21428a"/></linearGradient>
  </defs>`
}
function compass(radius){
  return dot(0,0,radius,'none',gold,1.4)+dot(0,0,radius*.89,'none',gold)+times(48,i=>group('rotate('+i*7.5+')',path(`M0 -${radius}v${i%3?4:10}`,'none',gold,1.4)))+
    times(8,i=>group(`rotate(${i*45}) scale(${i%2?.6:1})`,path(`M-9 0L0 -${radius*1.22} 9 0Z`,gold,ink)+path(`M0 0V-${radius*1.22}L9 0`,ink)))+dot(0,0,6,gold,ink,2)
}
function horizon(){
  const reef=`M0 327L0 133 42 220 65 183 94 248 114 243 158 299 206 282 226 291 292 260 305 271 334 245 370 302 422 316 463 284 480 298 518 269 577 319 626 303 642 275 671 297 738 247 761 268 810 210 921 317 1050 249 1186 283 1220 201 1280 161V330Z`
  return svg(1280,470,skyChart()+path('M0 0H1280V332H0Z','url(#night)')+
    times(110,i=>dot((i*211)%1280,(i*i*11)%255,.6+i%3*.4,'#ffefcfa6'))+
    times(19,i=>sparkle((i*173)%1280,24+i*47%190,3+i%5,ivory))+
    dot(452,210,268,'url(#haze)')+dot(452,210,98,'#ffe2a3')+
    times(3,i=>dot(452,210,106+i*20,'none','#ffdfa480'))+
    times(12,i=>group(`translate(${i*273%1280-120} ${121+i*43%168}) scale(${.45+i%4*.22})`,path('M0 0Q30 -3 64 -4 Q75 -18 100 -9 Q114 -46 169 -24 Q220 -21 233 -9L350 0Z','#21395773')+path('M0 0H342L86 5Z','#fff2c247')))+
    path(reef,'#355471')+group('translate(0 51) scale(1 .86)',path(reef,'#173852'))+
    times(7,i=>group(`translate(${388+i*37%140} ${155+i*37%73}) scale(${.5+i%3*.23})`,path('M-16 -6Q-3 -5 0 1 Q5 -10 16 -10 Q5 -5 0 6Z',ink)))+
    path('M0 318H1280V470H0Z','url(#deep)')+
    times(95,i=>path(`M${i*237%1280} ${319+i*i%81}l${8+i%5*11} -1`,'none','#a0ffe984',1.6))+
    times(22,i=>path(`M${365+i*39%112} ${319+i*3}h${32+i*13%69}`,'none','#ffda93a8',2))+
    times(4,j=>group(`translate(${-150+j*43} ${353+j*31})`,times(11,i=>group(`translate(${i*146} ${Math.sin(i+j)*9})`,path('M-12 0 Q44 9 95 -29 Q113 -44 144 -25 Q104 -28 125 -12 Q150 4 189 3V134H-12Z',['#11607a','#0c4864','#092e49','#081b30'][j])+
    path('M-5 1 Q41 11 94 -28 Q114 -43 144 -25 Q107 -30 123 -12 Q131 -5 158 0 Q81 -8 118 -31 Q101 -34 83 -15 Q57 9 -5 1','#63ecdb9c')+
    path('M39 14 Q65 12 95 -12 Q84 5 131 13 M72 25Q107 15 123 23','none','#3ca4ac9e',2))))),'horizon')
}
function emblem(type,color=gold){
  const shapes={
    heart:'M0 35 L-30 3 C-53 -25 -15 -44 0 -21 C15 -44 53 -25 30 3Z',
    spear:'M-35 34L6 -16 3 -20 38 -37 26 -2 20 -7 -29 39Z',
    sail:'M-4 -38 L-4 16 -39 15 Q-19 1 -4 -38 M3 -29 Q28 -10 32 11 L3 15Z M-38 21H39L22 32H-24Z',
    fish:'M-44 24L-37 1 -44 -18 -21 -8 Q6 -35 41 -4 Q13 26 -20 6Z M15 -5a5 5 0 1 0 10 0a5 5 0 1 0 -10 0',
    wave:'M-43 18 Q-18 26 -9 -8 Q6 -50 40 -17 C6 -22 13 26 44 11 Q15 48 -43 18Z',
    sun:'M0 -42L8 -22 30 -31 22 -8 42 0 22 8 30 31 8 22 0 42 -8 22 -30 31 -22 8 -42 0 -22 -8 -30 -31 -8 -22Z',
    feather:'M-30 39L-18 16Q-26 -30 34 -37L26 -9 12 -1 24 -2 12 13 -10 19Z',
    jelly:'M-34 4C-32 -48 31 -48 34 4L23 1 16 30 10 4 0 39 -7 4 -22 29 -20 0Z',
    shell:'M-12 32 L-37 -5Q-44 -22 -24 -20 Q-18 -41 0 -31 Q19 -41 24 -20 Q44 -22 37 -5L12 32Z',
    bloom:'M0 -40Q16 -22 10 -5Q18 -26 39 -19Q36 8 13 11L35 24Q0 44 -35 24L-13 11Q-36 8 -39 -19Q-18 -26 -10 -5Q-16 -22 0 -40',
    anchor:'M-6 -12A13 13 0 1 1 6 -12V-6H20V4H6V23Q24 21 28 9L19 9 39 -4 41 19 34 15Q29 30 0 39Q-29 30 -34 15L-41 19 -39 -4 -19 9 -28 9Q-24 21 -6 23V4H-20V-6H-6Z',
    moon:'M12 -36C-56 -32 -38 57 23 29Q48 15 39 -10C16 31 -29 -11 12 -36',
    star:'M0 -46L9 -10 40 0 9 9 0 46 -9 9 -40 0 -9 -10Z',
    ray:'M-43 28L-19 -14 0 -22 36 -34 25 -13 40 4 5 8 -6 32 -12 5Z',
    gem:'M0 -40 L32 -6 18 26 0 37 -18 26 -32 -6Z',
    comet:'M-30 -6L21 -38 12 -20 42 -32 18 5A26 26 0 1 1 -30 -6',
    crown:'M-31 20L-42 -24 -15 -7 0 -35 15 -7 42 -24 31 20Z M-30 26H30V33H-30Z',
    bell:'M-31 21Q-20 9 -20 -6Q-20 -26 -5 -28V-36H5V-28Q20 -26 20 -6Q20 9 31 21Z M-9 26H9Q0 44 -9 26Z'
  }
  return path(shapes[type],color,ink,4)+path(shapes[type],'none',ivory,1.6)
}
function tarot(c){
  const fire=c.suit==='fire',tone=fire?gold:aqua
  return svg(158,104,path('M0 0H158V104H0Z',fire?'#902d35':'#09506a')+
    group('translate(79 52)',times(32,i=>group('rotate('+i*11.25+')',path('M0 0L-6 -104H6Z',fire?'#fc82533d':'#39cfc538')))+
    dot(0,0,44,fire?'#cc4636':'#06798a',tone,1.4)+dot(0,0,40,ink,tone)+
    times(12,i=>group('rotate('+i*30+')',dot(0,42,1.4,ivory)))+
    emblem(c.art,fire?'url(#flame)':'url(#ice)')+sparkle(17,-22,10,ivory))+
    times(10,i=>sparkle(i%2?133+i*2:27-i*2,13+i*29%81,3+i%6,tone))+
    times(2,i=>group(i?'translate(158 0) scale(-1 1)':'',path('M0 57Q14 91 44 77Q26 87 61 104H0Z',ink,tone,2)+path('M0 75L33 98H0Z',tone))),'art')
}
