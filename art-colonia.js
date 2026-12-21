'use strict';
/* ---- Unit 9 and 10: the sky over the colonia ---- */
add('nube',()=>`<path d="M-56 -40 q-20 0 -18 -18 q2 -18 22 -16 q4 -26 32 -24 q20 -22 44 -4 q26 -6 30 18 q22 4 18 24 q-4 20 -24 20 z" fill="#fff"/>${face(0,-56,10)}`,'low');
add('lluvia',()=>`<path d="M-50 -90 q-18 0 -16 -16 q2 -16 20 -14 q4 -22 28 -20 q18 -18 38 -2 q22 -4 26 16 q18 4 14 20 q-4 16 -20 16 z" fill="#cfd8e2"/>
  ${R(7,i=>`<path d="M${-40+i*13} ${-70+(i%2)*10} q-4 10 0 14 q4 -4 0 -14z" fill="#7fb6f0" stroke-width="1.8"/>`)}${R(6,i=>`<path d="M${-34+i*13} ${-36+(i%2)*10} q-4 10 0 14 q4 -4 0 -14z" fill="#7fb6f0" stroke-width="1.8"/>`)}`,'low');
add('viento',()=>`<path d="M-60 -70 h70 q20 0 20 -16 q0 -14 -14 -14 q-12 0 -12 12" fill="none" stroke-width="5"/><path d="M-50 -46 h86 q18 0 18 14 q0 14 -14 14 q-10 0 -10 -10" fill="none" stroke-width="5"/>
  <path d="M-60 -70 h70 q20 0 20 -16 q0 -14 -14 -14 q-12 0 -12 12 M-50 -46 h86 q18 0 18 14 q0 14 -14 14 q-10 0 -10 -10" fill="none" stroke="#cfe8f3" stroke-width="2"/>
  <path d="M-30 -96 q6 -8 14 -6 q-2 10 -14 6z M40 -70 q8 -6 14 0 q-6 8 -14 0z" fill="#5fae5a" stroke-width="2"/>`,'low');
add('nieve',()=>`<path d="M-50 -100 q-18 0 -16 -16 q2 -16 20 -14 q4 -22 28 -20 q18 -18 38 -2 q22 -4 26 16 q18 4 14 20 q-4 16 -20 16 z" fill="#fff"/>
  ${[[-36,-70],[-10,-56],[18,-72],[40,-52],[-30,-34],[4,-28],[30,-20]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M0 -8 V8 M-7 -4 L7 4 M-7 4 L7 -4" stroke="#9fc6ec" stroke-width="3"/><path d="M0 -8 V8 M-7 -4 L7 4 M-7 4 L7 -4" stroke="#fff" stroke-width="1.2"/></g>`).join('')}`,'low');
add('estrella',()=>`<path d="M0 -110 l14 30 l32 4 l-24 22 l7 32 l-29 -16 l-29 16 l7 -32 l-24 -22 l32 -4z" fill="#ffd54d"/>${face(0,-66,8)}${sparkle(40,-112,'#fff6c8')}${sparkle(-44,-100,'#fff6c8',.7)}`,'low');
add('arcoiris',()=>R(6,i=>`<path d="M${-80+i*7} -10 A${80-i*7} ${80-i*7} 0 0 1 ${80-i*7} -10" fill="none" stroke="${['#e5484d','#f59e1b','#ffd54d','#7cc48a','#4f7fc9','#7a5cc7'][i]}" stroke-width="8"/>`)
  +`<path d="M-80 -10 A80 80 0 0 1 80 -10 M-38 -10 A38 38 0 0 1 38 -10" fill="none" stroke-width="2"/><path d="M-96 -6 q-10 -16 6 -20 q4 -12 18 -8 q12 -4 16 8 q12 2 8 16z M60 -6 q-6 -16 8 -18 q6 -12 18 -6 q14 -2 14 10 q10 4 4 14z" fill="#fff"/>`,'low');
add('pajaro',()=>`<path d="M-30 -60 q16 -30 40 -24 q20 6 24 24 q-6 22 -32 24 q-26 0 -32 -24z" fill="#4f9ad6"/><path d="M-6 -66 q14 -26 32 -14 q-10 18 -32 14z" fill="#7fc0e4" stroke-width="2.4"/>
  <circle cx="20" cy="-72" r="13" fill="#4f9ad6"/>${eye(24,-74)}<path d="M32 -72 l12 3 l-12 4z" fill="#f59e1b" stroke-width="2"/><path d="M-30 -60 l-16 -6 l4 14z" fill="#3f78b8" stroke-width="2"/>${note(-20,-100,'#4f9ad6')}`,'low');
add('mariposa',()=>`<path d="M0 -60 q-30 -50 -50 -30 q-12 20 18 34 q-24 6 -16 26 q14 14 48 -24z" fill="#f59e1b"/><path d="M0 -60 q30 -50 50 -30 q12 20 -18 34 q24 6 16 26 q-14 14 -48 -24z" fill="#f59e1b"/>
  <path d="M-4 -60 q-20 -30 -38 -24 M-4 -58 q-20 4 -26 20 M4 -60 q20 -30 38 -24 M4 -58 q20 4 26 20" fill="none" stroke="#3a302b" stroke-width="3"/>${R(4,i=>`<circle cx="${[-40,-34,40,34][i]}" cy="${[-82,-26,-82,-26][i]}" r="3" fill="#fff" stroke="none"/>`)}
  <ellipse cx="0" cy="-56" rx="4" ry="16" fill="#3a302b"/><path d="M-2 -70 q-6 -12 -12 -12 M2 -70 q6 -12 12 -12" fill="none" stroke-width="2"/>`,'low');
add('papalote',()=>`<path d="M0 -150 L36 -100 L0 -40 L-36 -100 Z" fill="#ef6f9a"/><path d="M0 -150 V-40 M-36 -100 H36" stroke-width="2.4"/><path d="M0 -150 L36 -100 L0 -100 Z M0 -100 L-36 -100 L0 -40 Z" fill="#ffd54d" stroke-width="2"/>
  <path d="M0 -40 q-10 14 4 26 q10 12 -6 26" fill="none" stroke-width="2"/>${R(3,i=>`<path d="M${-4+i*2} ${-28+i*14} l-8 -4 l2 8 z M${-4+i*2} ${-28+i*14} l8 -4 l-2 8 z" fill="${['#2fa5a0','#7a5cc7','#e5484d'][i]}" stroke-width="1.4"/>`)}`,'low');
add('globo',()=>[[-24,-100,'#e5484d'],[6,-116,'#ffd54d'],[30,-94,'#4f7fc9'],[-2,-86,'#7cc48a']].map(([x,y,c])=>`<path d="M${x} ${y+22} Q0 -40 0 -10" fill="none" stroke-width="1.6"/><ellipse cx="${x}" cy="${y}" rx="17" ry="21" fill="${c}"/><path d="M${x-3} ${y+21} l3 5 l3 -5z" fill="${c}" stroke-width="1.6"/><path d="M${x-8} ${y-10} q2 -6 8 -8" fill="none" stroke="#fff" stroke-width="2.4"/>`).join(''),'low');
add('fuegos',()=>[[-36,-96,'#ef6f9a',30],[30,-110,'#ffd54d',34],[0,-60,'#7fc0e4',24]].map(([x,y,c,r])=>R(12,i=>{const a=i*Math.PI/6;return `<path d="M${(x+Math.cos(a)*r*.35).toFixed(1)} ${(y+Math.sin(a)*r*.35).toFixed(1)} L${(x+Math.cos(a)*r).toFixed(1)} ${(y+Math.sin(a)*r).toFixed(1)}" stroke="${c}" stroke-width="4"/>`;})+`<circle cx="${x}" cy="${y}" r="4" fill="#fff6c8" stroke-width="1.4"/>`).join('')+sparkle(-60,-40,'#fff6c8',.7)+sparkle(54,-56,'#fff6c8',.7),'low');
add('colibri',()=>`<path d="M-4 -70 q-30 -40 -44 -26 q4 20 40 30z" fill="#bfe8e0" stroke-width="2.4"/><path d="M-30 -60 q18 -22 46 -14 q14 10 6 22 q-26 14 -52 -8z" fill="#2fa58a"/>
  <path d="M-6 -56 q10 6 20 2" fill="none" stroke="#e5484d" stroke-width="4"/><circle cx="20" cy="-72" r="10" fill="#2fa58a"/>${eye(23,-74)}<path d="M29 -72 l36 6" stroke-width="3"/><path d="M-30 -60 l-18 10 l4 -14z" fill="#1f7a66" stroke-width="2"/>
  <path d="M-10 -64 q-6 -36 22 -46 q0 30 -22 46z" fill="#d6f5ee" stroke-width="2.4" opacity=".9"/>`,'low');

/* ---- the west end: volcano, forest, the parque and the seasons ---- */
add('volcan',()=>`<path d="M-90 0 L-26 -116 Q0 -128 26 -116 L90 0 Z" fill="#a8b4a0"/><path d="M-36 -98 L-26 -116 Q0 -128 26 -116 L36 -98 q-12 10 -18 0 q-8 12 -18 2 q-10 10 -18 -2 q-8 8 -18 -2z" fill="#fbfdff"/>
  <g class="p-glow"><circle cx="-6" cy="-138" r="10" fill="#e6e2dc" stroke-width="2"/><circle cx="10" cy="-150" r="13" fill="#e6e2dc" stroke-width="2"/><circle cx="-4" cy="-166" r="9" fill="#e6e2dc" stroke-width="2"/></g>
  <path d="M-60 -30 q20 -10 30 4 M30 -40 q20 -6 34 10" fill="none" stroke="#8a9a86" stroke-width="2.4"/>`,'hi');
add('bosque',()=>[[-40,0,1],[0,-6,1.25],[40,0,1.05]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-4 0 v-16 h8 v16" fill="#8a5534"/><path d="M0 -110 L22 -66 h-10 L28 -36 h-12 L32 -14 h-64 L-16 -36 h-12 L-12 -66 h-10 Z" fill="#3f8f5a"/></g>`).join('')+`<path d="M-24 -70 l8 6 M14 -90 l8 6" stroke="#2c6b44" stroke-width="2"/>`,'hi');
add('maguey',()=>[[-50,-80],[-30,-120],[-8,-140],[14,-138],[36,-118],[54,-78],[0,-100]].map(([x,y])=>`<path d="M${x>0?6:-6} 0 Q${x*0.4} ${y*0.6} ${x} ${y} Q${x*0.7} ${y*0.4} ${x>0?16:-16} 0 Z" fill="${x===0?'#7fb59a':'#6aa58a'}"/><path d="M${x*.5} ${y*.5} l${x>0?4:-4} -2" stroke-width="1.6"/>`).join('')+`<path d="M-26 -2 h52" stroke-width="4"/>`,'hi');
add('parque',()=>`<path d="M50 0 V-120" stroke="${L}" stroke-width="8"/><path d="M50 0 V-120" stroke="#3f6b4f" stroke-width="4"/><path d="M38 -124 h24 l-4 -18 h-16z" fill="#fff6c8"/><circle class="p-glow" cx="50" cy="-130" r="24" fill="#fff6c8" stroke="none"/>
  <path d="M-64 -44 h92 v-8 h-92z M-64 -58 h92 v-8 h-92z" fill="#c98a55"/><path d="M-56 -36 h76" stroke="${L}" stroke-width="7"/><path d="M-56 -36 h76" stroke="#3f6b4f" stroke-width="3"/>
  <path d="M-58 -36 v36 M22 -36 v36 M-58 -66 v-10 M22 -66 v-10" stroke="${L}" stroke-width="6"/>`,'hi');
add('futbol',()=>`<path d="M-70 0 V-90 H70 V0" fill="none" stroke="${L}" stroke-width="9"/><path d="M-70 0 V-90 H70 V0" fill="none" stroke="#fff" stroke-width="5"/>
  ${R(7,i=>`<path d="M${-60+i*20} -86 v86" stroke="#c9b9a6" stroke-width="1.4"/>`)}${R(4,i=>`<path d="M-66 ${-70+i*20} h132" stroke="#c9b9a6" stroke-width="1.4"/>`)}
  <circle cx="20" cy="-16" r="15" fill="#fff"/><path d="M20 -24 l7 5 l-3 8 h-8 l-3 -8z" fill="${L}"/><path d="M20 -24 v-7 M27 -19 l7 -2 M24 -11 l4 6 M16 -11 l-4 6 M13 -19 l-7 -2" stroke-width="1.6"/>`,'hi');
add('columpio',()=>`<path d="M-60 0 L-46 -130 H46 L60 0 M-34 0 L-46 -130 M34 0 L46 -130" fill="none" stroke="${L}" stroke-width="8"/><path d="M-60 0 L-46 -130 H46 L60 0 M-34 0 L-46 -130 M34 0 L46 -130" fill="none" stroke="#e5484d" stroke-width="4"/>
  <g class="p-sway" style="transform-origin:50% 0"><path d="M-14 -128 V-40 M14 -128 V-40" stroke-width="2.4"/><rect x="-20" y="-42" width="40" height="8" rx="3" fill="#ffd54d"/></g>`,'hi');
const seasonTree = (crown, extra='') => `<path d="M-8 0 Q-4 -30 -10 -50 Q0 -46 2 -58 Q6 -40 12 -50 Q6 -30 10 0 Z" fill="#a47a55"/>${crown}${extra}`;
const blob = c => `<path d="M-52 -70 Q-58 -100 -32 -106 Q-24 -132 4 -128 Q30 -138 42 -114 Q64 -104 56 -80 Q62 -56 36 -56 Q16 -46 0 -56 Q-20 -46 -36 -56 Q-58 -54 -52 -70 Z" fill="${c}"/>`;
add('primavera',()=>seasonTree(blob('#fff') + R(12,i=>`<circle cx="${-40+(i*29)%84}" cy="${-70-((i*37)%56)}" r="5" fill="#f4a6c0" stroke-width="1.4"/>`),R(3,i=>`<circle cx="${-30+i*30}" cy="-8" r="3" fill="#f4a6c0" stroke="none"/>`)),'hi');
add('verano',()=>seasonTree(blob('#4f9a52') + `<path d="M-30 -84 q8 -4 14 0 M10 -110 q8 -4 14 0 M24 -76 q8 -4 14 0" fill="none" stroke="#3a7a3e" stroke-width="2.4"/>`,`<circle cx="52" cy="-130" r="14" fill="#ffd54d" stroke-width="2"/>`),'hi');
add('otono',()=>seasonTree(blob('#f59e1b') + R(8,i=>`<circle cx="${-36+(i*23)%76}" cy="${-72-((i*31)%50)}" r="6" fill="${i%2?'#e5484d':'#ffd54d'}" stroke-width="1.4"/>`),R(4,i=>`<path d="M${-40+i*24} ${-6-(i%2)*4} q6 -6 10 0 q-4 6 -10 0z" fill="${i%2?'#e5484d':'#f59e1b'}" stroke-width="1.4"/>`)),'hi');
add('invierno',()=>`<path d="M-8 0 Q-4 -30 -10 -50 Q0 -46 2 -58 Q6 -40 12 -50 Q6 -30 10 0 Z" fill="#a47a55"/><path d="M-6 -50 L-36 -100 M-20 -76 L-46 -80 M4 -58 L10 -128 M8 -100 L30 -118 M10 -52 L44 -96 M30 -76 L54 -70" fill="none" stroke="${L}" stroke-width="7"/>
  <path d="M-6 -50 L-36 -100 M-20 -76 L-46 -80 M4 -58 L10 -128 M8 -100 L30 -118 M10 -52 L44 -96 M30 -76 L54 -70" fill="none" stroke="#a47a55" stroke-width="3"/>${R(5,i=>`<path d="M${[-36,10,44,-46,30][i]} ${[-100,-128,-96,-80,-118][i]} l2 -6 h-4z" fill="#fff" stroke-width="1"/>`)}
  <path d="M-50 -2 q50 -14 100 0" fill="#fff" stroke-width="2"/>${R(4,i=>`<circle cx="${-40+i*28}" cy="${-140+(i%2)*20}" r="3" fill="#fff" stroke-width="1"/>`)}`,'hi');
add('pelota',()=>`<ellipse cx="0" cy="-2" rx="26" ry="5" fill="#000" opacity=".12" stroke="none"/><circle cx="0" cy="-32" r="30" fill="#fff"/><path d="M-27 -45 Q0 -30 27 -45 L29 -38 Q0 -20 -29 -38 Z" fill="#e5484d" stroke-width="2"/><path d="M-29 -26 Q0 -8 29 -26 L26 -18 Q0 0 -26 -18 Z" fill="#4f7fc9" stroke-width="2"/><path d="M-20 -54 Q0 -44 20 -54 L24 -49 Q0 -36 -24 -49 Z" fill="#ffd54d" stroke-width="2"/><circle cx="0" cy="-32" r="30" fill="none"/><path d="M-14 -54 q6 -6 12 -6" fill="none" stroke="#fff" stroke-width="3"/>`,'low');
add('bicicleta',()=>`<circle cx="-40" cy="-28" r="26" fill="none" stroke-width="5"/><circle cx="40" cy="-28" r="26" fill="none" stroke-width="5"/><circle cx="-40" cy="-28" r="4" fill="${L}"/><circle cx="40" cy="-28" r="4" fill="${L}"/>
  <path d="M-40 -28 L-10 -28 L16 -68 L-22 -68 Z M-10 -28 L-26 -78 M16 -68 L40 -28 M16 -68 l-4 -14 h14" fill="none" stroke="${L}" stroke-width="8"/><path d="M-40 -28 L-10 -28 L16 -68 L-22 -68 Z M-10 -28 L-26 -78 M16 -68 L40 -28 M16 -68 l-4 -14 h14" fill="none" stroke="#e5484d" stroke-width="4"/>
  <path d="M-36 -82 h20" stroke-width="7"/><path d="M28 -96 h22 l-4 16 h-16z" fill="#d9a45b"/>`,'low');
add('patineta',()=>`<path d="M-56 -26 q-6 -12 6 -12 h100 q12 0 6 12 z" fill="#7a5cc7"/><path d="M-40 -32 l14 4 M-10 -34 l20 -2 M20 -32 l14 2" stroke="#ffd54d" stroke-width="3"/>
  <circle cx="-34" cy="-12" r="9" fill="#f59e1b"/><circle cx="34" cy="-12" r="9" fill="#f59e1b"/><path d="M-60 -50 h-14 M-56 -60 h-10" stroke="#c9b9a6" stroke-width="3"/>`,'low');
add('guitarra',()=>`<g transform="rotate(-18 0 -60)"><path d="M-30 -30 q0 -26 18 -28 q-4 -18 12 -20 q16 2 12 20 q18 2 18 28 q0 30 -30 30 q-30 0 -30 -30z" fill="#e9a94f"/><circle cx="0" cy="-40" r="9" fill="#3b2b22"/>
  <path d="M-4 -76 V-150 h8 V-76" fill="#8a5534"/><path d="M-8 -150 h16 v-14 h-16z" fill="#5b3a2a"/>${R(3,i=>`<path d="M-2 ${-150+i*5} h-6 M2 ${-150+i*5} h6" stroke-width="2"/>`)}<path d="M-16 -16 h32" stroke-width="4"/><path d="M-2 -150 V-16 M2 -150 V-16" stroke="#fff" stroke-width="1"/></g>`,'std');
add('alberca',()=>`<path d="M-76 -4 l10 -30 h132 l10 30 z" fill="#fffaf0"/><path d="M-64 -10 l6 -18 h116 l6 18 z" fill="#5fb8e6"/><path d="M-50 -20 q10 -4 20 0 q10 4 20 0 M10 -18 q10 -4 20 0 q10 4 20 0" fill="none" stroke="#fff" stroke-width="2"/>
  <path d="M52 -34 v-36 M66 -34 v-36 M52 -60 h14 M52 -48 h14" stroke-width="4"/><circle cx="-30" cy="-22" r="10" fill="none" stroke="#e5484d" stroke-width="5"/><circle cx="-30" cy="-22" r="10" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="5 5"/>`,'low');
add('hoja',()=>`<path d="M-50 -10 Q-56 -90 40 -100 Q46 -20 -50 -10 Z" fill="#5fae5a"/><path d="M-50 -10 Q-4 -50 38 -96 M-20 -38 l-6 -22 M0 -58 l-4 -22 M-28 -30 l22 2 M-6 -50 l22 0" fill="none" stroke="#3f8f3a" stroke-width="2.4"/>${face(-4,-58,8)}`,'low');
add('piedra',()=>`<path d="M-50 -4 q-6 -34 20 -46 q26 -12 50 0 q30 10 28 46 z" fill="#b8b2a8"/><path d="M-30 -34 q10 -8 20 -4 M14 -40 q8 -2 12 4" fill="none" stroke="#fff" stroke-width="2.4"/>${face(0,-24,9)}`,'low');
add('pasto',()=>`<path d="M-60 0 q60 -16 120 0z" fill="#8cc47c"/>${R(11,i=>`<path d="M${-54+i*11} -2 q${i%2?-6:6} -20 ${i%2?-2:4} ${-28-(i*7)%16}" fill="none" stroke="${L}" stroke-width="5"/><path d="M${-54+i*11} -2 q${i%2?-6:6} -20 ${i%2?-2:4} ${-28-(i*7)%16}" fill="none" stroke="#5fae5a" stroke-width="2.4"/>`)}${R(2,i=>`<circle cx="${-20+i*40}" cy="-34" r="5" fill="#fff" stroke-width="1.6"/><circle cx="${-20+i*40}" cy="-34" r="2" fill="#ffd54d" stroke="none"/>`)}`,'low');
add('canal',()=>`<path d="M-80 -4 q20 -26 80 -26 q60 0 80 26 z" fill="#6aa58a"/><path d="M-60 -10 q10 -4 20 0 q10 4 20 0 M10 -16 q10 -4 20 0 q10 4 20 0" fill="none" stroke="#bfe3c4" stroke-width="2"/>
  <path d="M-80 -4 q-8 -20 6 -34 M80 -4 q8 -20 -6 -34" fill="none" stroke="#5f9a52" stroke-width="5"/>${[-72,70].map(x=>`<path d="M${x} -36 q-10 -30 4 -60 q10 30 -4 60z" fill="#4f9a52" stroke-width="2"/>`).join('')}`,'low');
add('trajinera',()=>`<path d="M-70 -14 q70 18 140 0 l-8 -16 h-124 z" fill="#2fa5a0"/><path d="M-62 -30 h124" stroke="#ffd54d" stroke-width="4"/>
  <path d="M-56 -30 v-44 M56 -30 v-44" stroke-width="4"/><path d="M-64 -74 Q0 -96 64 -74 v20 h-128 z" fill="#e5484d"/><path d="M-60 -60 h120" stroke-width="2"/>
  ${R(5,i=>`<path d="M${-60+i*26} -76 l13 -10 l13 10" fill="${['#ffd54d','#7cc48a','#ef6f9a','#9fc6ec','#f59e1b'][i]}" stroke-width="1.8"/>`)}<path d="M-80 -6 q80 10 160 0" fill="none" stroke="#6aa58a" stroke-width="5"/>
  <path d="M60 -20 l20 -60" stroke="#c98a55" stroke-width="4"/>`,'low');
add('ajolote',()=>`<path d="M-60 -4 q60 -14 120 0" fill="#6aa58a"/><path d="M-30 -24 q30 -18 66 -4 q16 8 0 14 q-36 8 -66 -10z" fill="#f4b6c8"/><path d="M34 -16 q20 -2 30 -12" fill="none" stroke="#f4b6c8" stroke-width="8"/><path d="M34 -16 q20 -2 30 -12" fill="none" stroke-width="2"/>
  <circle cx="-30" cy="-34" r="20" fill="#f4b6c8"/>${R(3,i=>`<path d="M-46 ${-46+i*8} l-14 ${-6+i*2} M-14 ${-46+i*8} l14 ${-6+i*2}" stroke="#ef6f9a" stroke-width="4"/>`)}${face(-30,-36,7)}<path d="M-36 -26 q6 5 12 0" fill="none" stroke-width="2"/>`,'low');

/* ---- the calle at the east end: doors into new places, and the city ---- */
// a building front. o: w (half width), h, wall, trim, roof ('flat' or 'tile'), sign (svg drawn on the sign board at y -h+18), door color, win (window color)
const bldg = o => { const w=o.w||66, h=o.h||120, wall=o.wall, trim=o.trim||'#fffaf0';
  const roof = o.roof==='tile' ? `<path d="M${-w-10} ${-h+4} L0 ${-h-34} L${w+10} ${-h+4} Z" fill="#d8794f"/><path d="M${-w+6} ${-h-6} q8 5 16 0 q8 5 16 0 q8 5 16 0 q8 5 16 0 q8 5 16 0 q8 5 16 0 q8 5 16 0" fill="none" stroke="#a94f33" stroke-width="2"/>`
    : `<rect x="${-w-6}" y="${-h-8}" width="${2*w+12}" height="12" fill="${trim}"/>`;
  return `<rect x="${-w}" y="${-h}" width="${2*w}" height="${h}" fill="${wall}"/>${roof}
    <rect x="${-w+16}" y="${-h+8}" width="${2*w-32}" height="26" rx="6" fill="${trim}"/>${o.sign||''}
    <path d="M-16 0 V-44 A16 16 0 0 1 16 -44 V0 Z" fill="${o.door||'#8a5534'}"/><circle cx="9" cy="-22" r="2.4" fill="#f2c94c"/>
    ${[-w+12,w-40].map(x=>`<rect x="${x}" y="-74" width="28" height="30" rx="3" fill="${o.win||'#cfe8f3'}"/><path d="M${x} -59 h28 M${x+14} -74 v30" stroke-width="2"/><path d="M${x-2} -44 h32" stroke-width="4"/>`).join('')}
    <path d="M${-w} -4 h${2*w}" fill="none" stroke="${trim}" stroke-width="5"/>${o.x||''}`; };
const sgn = (inner,y) => `<g transform="translate(0 ${y})">${inner}</g>`;
add('escuela',()=>bldg({wall:'#f7e1a0',trim:'#3f78b8',h:130,door:'#3f78b8',sign:sgn(`<path d="M-14 -6 l14 -8 l14 8 l-14 8z" fill="#3f78b8" stroke-width="1.6"/><path d="M-8 -2 v8 q8 6 16 0 v-8" fill="none" stroke-width="1.6"/><path d="M14 -6 v10" stroke-width="1.6"/>`,-109),
  x:`<path d="M44 -130 v-30" stroke-width="3"/><path d="M44 -160 h24 v16 h-24z" fill="#5fae5a" stroke-width="2"/><path d="M52 -160 h8 v16 h-8z" fill="#fff" stroke-width="1"/><path d="M60 -160 h8 v16 h-8z" fill="#e5484d" stroke-width="1"/><circle cx="56" cy="-152" r="2" fill="#c98a55" stroke="none"/>`}),'bldg');
add('tienda',()=>bldg({wall:'#c9b6ec',trim:'#fffaf0',door:'#7a5cc7',sign:sgn(`<path d="M-12 -6 L-4 -12 h8 L12 -6 l-4 4 l-2 -2 v10 h-12 v-10 l-2 2 z" fill="#ef6f9a" stroke-width="1.6"/>`,-95),
  x:`<path d="M-70 -112 h140 l4 14 ${R(7,()=>'q-10 10 -20 0')} z" fill="#ef6f9a"/>`}),'bldg');
add('fonda',()=>bldg({wall:'#f08a64',trim:'#ffd54d',roof:'tile',door:'#2fa5a0',win:'#fff3c4',sign:sgn(`<path d="M-14 -2 q14 10 28 0 z" fill="#b8643a" stroke-width="1.6"/><path d="M-6 -6 q-4 -6 2 -10 M4 -6 q-4 -6 2 -10" fill="none" stroke-width="1.6"/>`,-95),
  x:`<path d="M-66 -82 h132" stroke-width="2"/>${R(6,i=>`<path d="M${-60+i*22} -82 h18 v16 l-9 4 l-9 -4z" fill="${['#ef6f9a','#ffd54d','#2fa5a0','#7a5cc7','#f59e1b','#e5484d'][i]}" stroke-width="1.4"/>`)}`}),'bldg');
add('consultorio',()=>bldg({wall:'#e6f4f1',trim:'#7cc48a',door:'#7cc48a',sign:sgn(`<path d="M-4 -12 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8 v-8 h8z" fill="#e5484d" stroke-width="1.6"/>`,-99)}),'bldg');
add('banco',()=>bldg({wall:'#dfe6ee',trim:'#5b6b8a',h:132,door:'#5b6b8a',sign:sgn(`<text x="0" y="7" text-anchor="middle" font-size="20" font-weight="900" fill="#e9c35a" stroke="${L}" stroke-width="1.4" paint-order="stroke">$</text>`,-111),
  x:R(4,i=>`<rect x="${-58+i*36}" y="-96" width="10" height="52" fill="#fffaf0" stroke-width="2"/>`)}),'bldg');
add('correo',()=>bldg({wall:'#f7d27a',trim:'#2f6b3f',door:'#2f6b3f',sign:sgn(`<rect x="-12" y="-8" width="24" height="16" rx="2" fill="#fff" stroke-width="1.6"/><path d="M-12 -8 l12 9 l12 -9" fill="none" stroke-width="1.6"/>`,-95),
  x:`<rect x="40" y="-40" width="22" height="36" rx="4" fill="#2f6b3f"/><path d="M44 -32 h14" stroke="#fff" stroke-width="2"/>`}),'bldg');
add('farmacia',()=>bldg({wall:'#fffaf0',trim:'#5fae5a',door:'#5fae5a',sign:sgn(`<path d="M-4 -12 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8 v-8 h8z" fill="#5fae5a" stroke-width="1.6"/>`,-95),
  x:`<path d="M-66 -110 h132" stroke="#5fae5a" stroke-width="4"/>`}),'bldg');
add('iglesia',()=>`<rect x="-56" y="-110" width="112" height="110" fill="#f3e3c0"/><path d="M-62 -110 L0 -146 L62 -110 Z" fill="#f3e3c0"/>
  <rect x="-18" y="-196" width="36" height="86" fill="#f3e3c0"/><path d="M-22 -196 L0 -222 L22 -196 Z" fill="#d8794f"/><path d="M0 -222 v-16 M-6 -232 h12" stroke-width="3"/>
  <path d="M-9 -150 V-170 A9 9 0 0 1 9 -170 V-150 Z" fill="#8a5534"/><path d="M-6 -156 q6 -10 12 0 z" fill="#e9c35a" stroke-width="1.6"/>
  <path d="M-20 0 V-56 A20 20 0 0 1 20 -56 V0 Z" fill="#8a5534"/><path d="M0 0 V-74" stroke-width="2"/><circle cx="0" cy="-92" r="12" fill="#9fc6ec"/><path d="M0 -104 v24 M-12 -92 h24" stroke-width="1.6"/>
  ${[-42,30].map(x=>`<path d="M${x} -40 V-74 A6 6 0 0 1 ${x+12} -74 V-40 Z" fill="#9fc6ec"/>`).join('')}`,'bldg');
add('biblioteca',()=>bldg({wall:'#b8d8d0',trim:'#8a5534',h:130,door:'#8a5534',sign:sgn(`<path d="M-14 6 v-12 q7 -4 14 0 q7 -4 14 0 v12 q-7 -4 -14 0 q-7 -4 -14 0z" fill="#fff" stroke-width="1.6"/><path d="M0 -6 v12" stroke-width="1.4"/>`,-109),
  x:`<path d="M-34 -40 h68" stroke-width="2"/>`}),'bldg');
add('museo',()=>`<path d="M-72 -110 L0 -150 L72 -110 Z" fill="#efe6d4"/><path d="M-60 -116 L0 -144 L60 -116 Z" fill="none" stroke-width="2"/><circle cx="0" cy="-126" r="7" fill="#e9c35a"/>
  <rect x="-72" y="-110" width="144" height="12" fill="#efe6d4"/>${R(5,i=>`<rect x="${-62+i*28}" y="-98" width="16" height="84" fill="#fffaf0"/><path d="M${-62+i*28} -90 h16 M${-62+i*28} -22 h16" stroke-width="1.6"/>`)}
  <path d="M-78 -14 h156 v8 h-156z M-84 -6 h168 v6 h-168z" fill="#efe6d4"/><path d="M-10 -14 V-56 h20 V-14" fill="#8a5534"/>`,'bldg');
add('calle',()=>`<path d="M-80 0 L-60 -40 H60 L80 0 Z" fill="#8a8f96"/>${R(5,i=>`<path d="M${-56+i*24} -6 L${-44+i*20} -34 h12 L${-30+i*24} -6 z" fill="#fff" stroke-width="1.6"/>`)}
  <path d="M-60 -40 H60" stroke="#f3e3c0" stroke-width="5"/><path d="M60 -40 V-120" stroke="${L}" stroke-width="5"/><rect x="34" y="-136" width="58" height="22" rx="4" fill="#3f78b8"/><path d="M40 -125 h46" stroke="#fff" stroke-width="3" stroke-dasharray="6 3"/>`,'low');
add('semaforo',()=>`<path d="M0 0 V-80" stroke="${L}" stroke-width="9"/><path d="M0 0 V-80" stroke="#5f6b78" stroke-width="5"/><rect x="-20" y="-150" width="40" height="74" rx="8" fill="#3a302b"/>
  <circle cx="0" cy="-136" r="8" fill="#6b3a3a"/><circle cx="0" cy="-113" r="8" fill="#6b5a2a"/><circle cx="0" cy="-90" r="8" fill="#5fe07a"/><circle class="p-glow" cx="0" cy="-90" r="16" fill="#bff5c8" stroke="none"/>`,'hi');
add('carro',()=>`<path d="M-66 -20 q0 -24 20 -26 l14 -30 q4 -6 12 -6 h44 q8 0 12 6 l18 30 q16 2 16 26 v8 h-136z" fill="#2fa5a0"/><path d="M-26 -48 l10 -24 h22 v24z M14 -48 v-24 h18 l14 24z" fill="#cfe8f3" stroke-width="2.4"/>
  <circle cx="-38" cy="-12" r="13" fill="#3a302b"/><circle cx="38" cy="-12" r="13" fill="#3a302b"/><circle cx="-38" cy="-12" r="5" fill="#cfd5dc"/><circle cx="38" cy="-12" r="5" fill="#cfd5dc"/><circle cx="62" cy="-30" r="5" fill="#ffd54d" stroke-width="2"/>${face(0,-30,8)}`,'low');
add('fiesta',()=>`<path d="M-70 0 V-150 M70 0 V-150" stroke="${L}" stroke-width="6"/><path d="M-70 -146 Q0 -110 70 -146 M-70 -110 Q0 -76 70 -110" fill="none" stroke-width="2"/>
  ${[[-146,-110],[-110,-76]].map(([a,b],r)=>R(6,i=>{const x=-56+i*22, y=a+Math.sin((i+.5)/6*Math.PI)*(b-a+30)*.5+2;return `<path d="M${x-9} ${y} h18 v20 l-3 3 l-3 -3 l-3 3 l-3 -3 l-3 3 l-3 -3z" fill="${['#ef6f9a','#f59e1b','#2fa5a0','#ffd54d','#7a5cc7','#7cc48a'][(i+r*2)%6]}" stroke-width="1.6"/><circle cx="${x}" cy="${y+9}" r="2.4" fill="#fffaf0" stroke="none"/>`;})).join('')}`,'hi');
add('pinata',()=>`<path d="M0 -160 V-120" stroke-width="2.4"/><circle cx="0" cy="-86" r="26" fill="#ef6f9a"/>${R(7,i=>{const a=-Math.PI/2+i*2*Math.PI/7, x=Math.cos(a)*26, y=-86+Math.sin(a)*26;return `<path d="M${(x*.7).toFixed(1)} ${(-86+Math.sin(a)*18).toFixed(1)} L${(Math.cos(a)*56).toFixed(1)} ${(-86+Math.sin(a)*56).toFixed(1)} L${(Math.cos(a+.3)*22).toFixed(1)} ${(-86+Math.sin(a+.3)*22).toFixed(1)}z" fill="${['#ffd54d','#2fa5a0','#f59e1b','#7a5cc7','#e5484d','#7cc48a','#9fc6ec'][i]}" stroke-width="2"/>`;})}
  <circle cx="0" cy="-86" r="20" fill="#ef6f9a" stroke-width="2"/>${R(7,i=>{const a=-Math.PI/2+i*2*Math.PI/7;return `<path d="M${(Math.cos(a)*56).toFixed(1)} ${(-86+Math.sin(a)*56).toFixed(1)} q-4 10 0 16" fill="none" stroke="#ef6f9a" stroke-width="2"/>`;})}${face(0,-86,7)}`,'low');
add('calavera',()=>`<path d="M-40 -60 q0 -46 40 -46 q40 0 40 46 q0 20 -14 26 v18 q0 8 -8 8 h-36 q-8 0 -8 -8 v-18 q-14 -6 -14 -26z" fill="#fffaf0"/>
  <path d="M-30 -66 q14 -20 26 0 q-12 14 -26 0z M4 -66 q14 -20 26 0 q-12 14 -26 0z" fill="#2fa5a0" stroke-width="2"/><circle cx="-17" cy="-66" r="4" fill="#fff" stroke="none"/><circle cx="17" cy="-66" r="4" fill="#fff" stroke="none"/>
  <path d="M-4 -46 l4 -8 l4 8z" fill="#ef6f9a" stroke-width="1.6"/>${R(5,i=>`<path d="M${-16+i*8} -30 v10" stroke-width="2"/>`)}<path d="M-20 -30 h40" stroke-width="2"/>
  ${R(5,i=>`<circle cx="${-24+i*12}" cy="-96" r="4" fill="${['#e5484d','#ffd54d','#7a5cc7','#7cc48a','#f59e1b'][i]}" stroke-width="1.4"/>`)}<path d="M-26 -84 q6 -6 12 0 M14 -84 q6 -6 12 0" fill="none" stroke="#ef6f9a" stroke-width="2"/>`,'low');

/* ============ PLACES (build 3) ============
   Inside places share one plan, like the mercado: a wall, a band along the floor, a tiled floor and the door out on the left. */
function exitDoor(label){ return `<g class="exit" data-go="colonia" style="cursor:pointer"><path d="M20 340 V170 A55 55 0 0 1 130 170 V340 Z" fill="#fff3c4" stroke="${L}" stroke-width="4"/>
  <path d="M30 340 L60 260 L100 260 L120 340 Z" fill="#c9d6c4" opacity=".8"/><path d="M48 250 q27 -40 54 0" fill="#3fa39a" stroke="${L}" stroke-width="2"/>
  <g class="tag" transform="translate(75 352)"><rect x="-66" y="0" width="132" height="30" rx="12"/><text x="0" y="22">${label||'← la colonia'}</text></g></g>`; }
function interior(W, o){
  let tiles=''; for(let r=0;r<5;r++) for(let c=-4;c<W/50+4;c++) if((r+c)%2) tiles+=`<rect x="${c*50}" y="${340+r*48}" width="50" height="48" fill="${o.tile}"/>`;
  return `<rect x="-200" y="-400" width="${W+400}" height="760" fill="${o.wall}"/>${o.upper?`<rect x="-200" y="-400" width="${W+400}" height="${400+o.upperY}" fill="${o.upper}"/><path d="M-200 ${o.upperY} H${W+200}" stroke="${L}" stroke-width="3"/>`:''}
    ${o.deco||''}<rect x="-200" y="${o.bandY||300}" width="${W+400}" height="${340-(o.bandY||300)}" fill="${o.band}"/><path d="M-200 ${o.bandY||300} H${W+200} M-200 340 H${W+200}" stroke="${L}" stroke-width="3"/>
    <rect x="-200" y="340" width="${W+400}" height="240" fill="${o.floor}"/>${tiles}${o.front||''}${exitDoor(o.exit)}`;
}
const winAt = (x,y=-20,w=50,h=100) => `<path d="M${x-w} ${y+h} V${y} A${w} ${w} 0 0 1 ${x+w} ${y} V${y+h} Z" fill="#cfe8f3" stroke="${L}" stroke-width="3"/><path d="M${x} ${y-w} V${y+h} M${x-w} ${y+30} H${x+w}" stroke="${L}" stroke-width="2.4"/>`;
const signBoard = (x,y,text,c) => `<g stroke="${L}" stroke-width="3"><rect x="${x-150}" y="${y}" width="300" height="60" rx="12" fill="#fffaf0"/></g><text x="${x}" y="${y+43}" text-anchor="middle" font-size="36" font-weight="800" fill="${c}" letter-spacing="5" style="font-family:ui-rounded,Nunito,system-ui,sans-serif">${text}</text>`;
const SCENES = {
  escuela: W => interior(W,{wall:'#dfeee0', upper:'#f3f1e6', upperY:-120, band:'#b8d8d0', floor:'#e8d6ad', tile:'#d8c08f',
    deco:`${[1650,1950].map(x=>winAt(x,40,60,110)).join('')}<path d="M-200 -110 H${W+200}" stroke="#c9b9a6" stroke-width="2"/>`}),
  casa: W => interior(W,{wall:'#f7d9c4', band:'#e9a97f', floor:'#f3e3c8', tile:'#e2c7a0', exit:'← afuera',
    deco:[[1500,2250,'#cfe3f6'],[2250,2850,'#e6dcf5'],[2850,W+200,'#d6f0ec']].map(([a,b,c])=>`<rect x="${a}" y="-400" width="${b-a}" height="700" fill="${c}"/><path d="M${a} -400 V340" stroke="${L}" stroke-width="5"/>`).join('')
      +`${winAt(700,-10,55,110)}${R(12,i=>`<rect x="${1500+(i%6)*42}" y="${180+Math.floor(i/6)*40}" width="42" height="40" fill="${i%2?'#fff':'#9fc6ec'}" stroke="${L}" stroke-width="1.4"/>`)}${R(14,i=>`<rect x="${2850+i*40}" y="200" width="40" height="40" fill="${i%2?'#fff':'#9fdce8'}" stroke="${L}" stroke-width="1.4"/>`)}
      <g stroke="${L}" stroke-width="3"><rect x="1600" y="60" width="300" height="12" fill="#c98a55"/>${R(5,i=>`<ellipse cx="${1630+i*60}" cy="44" rx="22" ry="16" fill="${['#b8643a','#3f78b8','#ffd54d','#b8643a','#2fa5a0'][i]}"/>`)}<rect x="1980" y="-40" width="160" height="120" rx="6" fill="#cfe8f3"/><path d="M2060 -40 v120 M1980 20 h160" stroke-width="2.4"/></g>
      ${winAt(2550,0,60,110)}<path d="M2480 -70 q-10 90 0 190 h20 q-6 -100 4 -190z M2620 -70 q10 90 0 190 h-20 q6 -100 -4 -190z" fill="#c9b6ec" stroke="${L}" stroke-width="2.4"/><path d="M2470 -72 h160" stroke="${L}" stroke-width="5"/>
      <ellipse cx="3150" cy="60" rx="70" ry="90" fill="#e9c35a" stroke="${L}" stroke-width="3"/><ellipse cx="3150" cy="60" rx="58" ry="78" fill="#d6efff" stroke="${L}" stroke-width="2.4"/><path d="M3120 20 l20 -24 M3116 50 l40 -46" stroke="#fff" stroke-width="5"/>
      <g stroke="${L}" stroke-width="3"><path d="M260 -80 q40 -40 80 0 q-40 30 -80 0z M1060 -80 q40 -40 80 0 q-40 30 -80 0z" fill="#f59e1b"/><path d="M300 -80 v-40 M1100 -80 v-40" stroke-width="2"/></g>`}),
  tienda: W => interior(W,{wall:'#f6e3f0', band:'#c9b6ec', floor:'#f3ece0', tile:'#e6d6ee',
    deco:`<path d="M-200 -40 H${W+200}" stroke="${L}" stroke-width="6"/><path d="M-200 -40 H${W+200}" stroke="#cfd5dc" stroke-width="2"/>${signBoard(W/2,-120,'ROPA','#7a5cc7')}`}),
  fonda: W => interior(W,{wall:'#fde7b8', upper:'#f08a64', upperY:-130, band:'#2fa5a0', floor:'#f3e3c8', tile:'#e9b48f',
    deco:`${R(Math.ceil(W/64)+4,i=>`<path d="M${-60+i*64} -60 h46 v46 l-6 6 l-6 -6 l-6 6 l-6 -6 l-5 6 l-6 -6 l-5 6 l-6 -6 Z" fill="${['#ef6f9a','#f59e1b','#2fa5a0','#ffd54d','#9b7ad6','#7cc48a'][i%6]}" stroke="${L}" stroke-width="2"/>`)}<path d="M-200 -60 Q${W/2} -20 ${W+200} -60" fill="none" stroke="${L}" stroke-width="2"/>
      ${winAt(1000,60,55,100)}${winAt(1700,60,55,100)}${R(Math.ceil(W/48)+8,i=>`<path d="M${-180+i*48} 318 l12 12 l-12 12 l-12 -12z" fill="#f2c94c" stroke="${L}" stroke-width="1.6"/>`)}
`, front:`<rect x="680" y="410" width="${W-560}" height="62" fill="#c98a55" stroke="${L}" stroke-width="3"/><rect x="670" y="402" width="${W-540}" height="12" rx="3" fill="#e9c35a" stroke="${L}" stroke-width="3"/>${R(Math.ceil((W-560)/60),i=>`<path d="M${700+i*60} 430 l12 12 l-12 12 l-12 -12z" fill="#2fa5a0" stroke="${L}" stroke-width="1.6"/>`)}`}),
  consultorio: W => interior(W,{wall:'#e6f4f1', upper:'#fffaf0', upperY:-150, band:'#7cc48a', floor:'#eef3f2', tile:'#d6e6e2',
    deco:`${winAt(W-220,20,55,110)}<path d="M-200 -142 H${W+200}" stroke="#7cc48a" stroke-width="4"/>`}),
};
// The colonia grows sideways: the parque and the canals to the west, the calle to the east. Drawn behind the original colonia.
function coloniaWings(){
  return `<path d="M-1700 300 Q-1300 240 -900 290 Q-500 250 -200 300 L-200 700 L-1700 700 Z" fill="#cfe5bd"/>
    <path d="M-1700 370 Q-1100 340 -200 360 L-200 700 L-1700 700 Z" fill="#dcebc6"/>
    ${R(9,i=>`<path d="M${-1560+i*170} 300 l-4 -9 M${-1560+i*170} 300 l0 -11 M${-1560+i*170} 300 l4 -9" stroke="#9cbf7a" stroke-width="3" stroke-linecap="round" fill="none"/>`)}
    <path d="M-1700 470 Q-1100 440 -320 480" fill="none" stroke="#ead8b6" stroke-width="20" stroke-linecap="round"/>
    <path d="M1700 300 L3200 300 L3200 700 L1700 700 Z" fill="#efe3c6"/><rect x="1500" y="395" width="1700" height="16" fill="#d8ccb4" stroke="${L}" stroke-width="2"/>
    <rect x="1500" y="411" width="1700" height="100" fill="#a9adb3"/><path d="M1500 461 H3200" stroke="#f3e3c0" stroke-width="5" stroke-dasharray="40 30"/><rect x="1500" y="511" width="1700" height="12" fill="#d8ccb4" stroke="${L}" stroke-width="2"/>
    <g class="city" opacity=".85">${R(9,i=>`<rect x="${1700+i*160}" y="${200+(i*37)%50}" width="${44+(i*13)%30}" height="${100-(i*37)%50}" fill="#b8c3cf"/>`)}</g>`;
}
