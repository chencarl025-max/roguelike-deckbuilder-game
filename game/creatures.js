function lanternShip(){
  const rigging=path('M9 180L100 27 168 69 262 184 M100 3V203 M168 53V192','none',ink,5)
  const canvas=path('M94 44Q90 95 17 145L94 135Z M107 33Q191 93 131 160L107 139Z M173 79Q224 123 221 160L171 152Z','url(#flame)',ink,4)+
    path('M79 87L33 139 87 131 M112 49Q171 96 130 150L111 138 M177 94L211 151 177 146','none',gold,2)+
    group('translate(129 107) scale(.43)',emblem('bell'))+
    path('M100 4Q67 -7 58 15L21 23Q59 29 74 20L100 20Z M167 51L122 58 167 68Z',coral,ink,3)
  const hull=path('M9 155L70 170 107 158 145 174 216 170 268 137 233 205Q143 229 45 208Z',ink,gold,4)+
    path('M22 167Q122 213 247 161L227 189Q143 221 41 193Z','#954335',gold,2)+
    times(6,i=>dot(64+i*26,191+Math.sin(i*.6)*6,5,ivory,ink,2))+
    group('translate(105 177) scale(.46)',compass(39))+
    path('M238 157Q275 125 249 100L267 104 278 133 252 167',gold,ink,4)+
    dot(253,107,42,'url(#haze)')+dot(253,107,9,ivory,gold,3)
  return svg(290,235,group('translate(4 6)',rigging+canvas+hull)+wake())
}
function wake(){
  return times(3,i=>group(`translate(${i*23} ${211+i*9}) scale(${1-i*.17} .8)`,path('M1 0Q24 13 69 3L52 -6 110 5 158 1 151 -6 203 -2 256 -19 242 -7 289 -15Q215 21 1 0',i===1?'#148cab':'#b8fff0')))
}
function giltjaw(){
  return path('M206 112L282 57 266 120 287 162 211 153 M89 77L151 20 154 44 185 27 194 62 239 57 213 96 M151 176L210 211 204 165','url(#flame)',ink,6)+
    path('M32 118Q82 34 187 71L242 133Q171 244 50 190L17 152 75 151Z','url(#flame)',ink,7)+
    path('M41 128Q104 78 135 144Q99 224 19 151L75 150Z',ink,ink,5)+
    times(6,i=>path(`M${42+i*14} ${123-13*Math.sin(i*.65)}l8 21 6 -20M${30+i*15} ${159+18*Math.sin(i*.52)}l11 -20 3 21`,ivory))+
    path('M147 99L219 86 182 111 228 103 177 147 149 131Z','#a72143',ink,5)+
    path('M165 71Q207 136 147 189 M183 78Q226 125 171 179','none',gold,3)+
    dot(115,93,21,ink,gold,3)+dot(111,95,12,gold)+dot(108,94,6,ink)+dot(107,90,3,ivory)+
    path('M131 121Q159 160 107 188L145 178 156 154Z',gold,ink,3)+
    path('M90 70Q56 -21 22 65','none',ink,7)+path('M90 70Q56 -21 22 65','none',gold,2)+dot(22,66,35,'url(#haze)')+dot(22,66,11,ivory,gold,3)+
    times(6,i=>dot(141+i*11,83+i*i*3%32,2.7,ivory))
}
function silkbell(){
  return times(8,i=>{
    const x=74+i*21,d=`M${x} 110q${i%2?48:-45} 33 2 58t${i%2?30:-31} ${23+i*17%35}`
    return path(d,'none',ink,14)+path(d,'none',i%3?aqua:'#5396ff',8)+path(d,'none',ivory,1.3)
  })+path('M34 121C32 -19 250 -29 252 116Q226 154 196 131Q176 160 142 136Q112 160 90 133Q50 146 34 121Z','url(#ice)',ink,6)+
    times(4,i=>path(`M143 16Q${15+82*i} 49 ${62+52*i} 120`,'none','#baffe9',3))+
    path('M42 103Q117 57 243 99L225 123Q130 99 64 121Z',ink,aqua,3)+
    dot(118,93,28,ink,ivory,3)+dot(118,93,19,aqua)+dot(112,94,11,ink)+sparkle(108,91,9,ivory)+
    times(11,i=>dot(67+i*15,68-28*Math.sin(i*.3),3+i%3,ivory))+
    times(8,i=>dot(23+i*37%246,33+i*59%143,i%5+2,'none',aqua,2))
}
function deepRegent(royal){
  return times(6,i=>group(i%2?'translate(290 0) scale(-1 1)':'',group(`translate(${13*(i>>1)} ${(i>>1)*21})`,path('M150 122C116 190 27 186 20 112Q9 75 46 71Q21 50 9 81C-4 169 58 208 150 156Z',i%3?'#9340b2':'#d33e79',ink,5)+times(5,j=>dot(18+j*14,132+Math.sin(j*.32)*39,4,gold)))))+
    path('M57 101Q59 16 145 19Q243 23 233 121L183 171 145 198 106 169Z','#863395',ink,7)+
    path('M63 80Q142 45 229 78L201 132 144 153 91 137Z',ink,coral,5)+
    dot(145,108,39,ivory,gold,4)+dot(139,108,31,'#e94a6b')+dot(137,108,20,ink)+sparkle(127,97,12,ivory)+
    (royal?group('translate(143 36) scale(1.24 .95)',emblem('crown')):sparkle(144,44,23,gold))
}
function creature(kind){
  return svg(290,235,(kind==='fang'?giltjaw():kind==='silk'?silkbell():deepRegent(kind==='king'))+wake())
}
