'use strict';
/* ---- Unit 4: the classroom ---- */
add('pizarron',()=>`<rect x="-80" y="-120" width="160" height="104" rx="4" fill="#8a5534"/><rect x="-72" y="-112" width="144" height="88" fill="#3f6b4f"/>
  <path d="M-58 -94 q10 -10 20 0 q10 10 20 0 M-56 -70 h40 M-2 -96 l16 22 M14 -96 l-16 22 M30 -84 h30 M45 -99 v30" fill="none" stroke="#f3f1e6" stroke-width="2.4"/>
  <path d="M-78 -16 h156 v8 h-156z" fill="#a47a55"/><rect x="40" y="-22" width="18" height="6" rx="2" fill="#fff" stroke-width="1.6"/><rect x="-50" y="-22" width="22" height="8" rx="2" fill="#5b4636" stroke-width="1.6"/>`,'hi');
add('libro',()=>`<path d="M-50 -10 q24 -14 50 0 q26 -14 50 0 v-58 q-24 -14 -50 0 q-26 -14 -50 0z" fill="#fffaf0"/><path d="M0 -68 v58" stroke-width="2.4"/>
  <path d="M-54 -6 q26 -12 54 2 q28 -14 54 -2 v-6 q-26 -12 -54 2 q-28 -14 -54 -2z" fill="#e5484d"/>
  ${R(4,i=>`<path d="M-40 ${-56+i*10} q16 -6 32 0 M8 ${-56+i*10} q16 -6 32 0" fill="none" stroke="#c9b9a6" stroke-width="2"/>`)}`,'low');
add('cuaderno',()=>`<g transform="rotate(-6)"><rect x="-34" y="-96" width="68" height="90" rx="4" fill="#4f7fc9"/><rect x="-34" y="-96" width="68" height="90" rx="4" fill="url(#none)"/>
  ${R(6,i=>`<path d="M-24 ${-90+i*14} h58" stroke="#9fc6ec" stroke-width="3"/>`)}${R(7,i=>`<circle cx="-34" cy="${-88+i*12}" r="4" fill="#cfd5dc" stroke-width="1.6"/>`)}
  <rect x="-12" y="-66" width="36" height="20" rx="3" fill="#fff" stroke-width="2"/></g>`,'low');
add('lapiz',()=>`<g transform="rotate(-35 0 -40)"><path d="M-10 -100 h20 v80 l-10 22 l-10 -22z" fill="#ffd54d"/><path d="M-10 -20 l10 22 l10 -22 z" fill="#f3d6b0"/><path d="M-3 -6 l3 8 l3 -8z" fill="${L}"/>
  <path d="M-3 -100 v80 M3 -100 v80" stroke="#e9b23a" stroke-width="2"/><rect x="-10" y="-112" width="20" height="12" fill="#cfd5dc"/><path d="M-10 -116 h20 v-8 q-10 -8 -20 0z" fill="#f4a6c0"/></g>`,'low');
add('pluma',()=>`<g transform="rotate(30 0 -40)"><rect x="-8" y="-110" width="16" height="84" rx="6" fill="#4f7fc9"/><path d="M-8 -26 h16 l-4 18 h-8z" fill="#cfd5dc"/><path d="M-2 -8 l2 8 l2 -8z" fill="#3a5a8c"/>
  <path d="M6 -104 h6 v40 h-4" fill="none" stroke-width="3"/><rect x="-5" y="-118" width="10" height="10" rx="2" fill="#3a5a8c"/></g><path d="M-40 -6 q12 -10 24 0 q12 10 24 0" fill="none" stroke="#4f7fc9" stroke-width="3"/>`,'low');
add('goma',()=>`<path d="M-40 -10 l20 -40 h60 l-20 40z" fill="#f4a6c0"/><path d="M-40 -10 v12 h60 l20 -40 v-12" fill="#e57fa0"/><path d="M-40 2 h60" stroke-width="3"/><path d="M20 -10 v12" stroke-width="3"/>
  <path d="M-14 -36 h34" stroke="#fff" stroke-width="3"/>${R(4,i=>`<circle cx="${-56+i*7}" cy="${-4-i*2}" r="2" fill="#f4a6c0" stroke="none"/>`)}`,'low');
add('mochila',()=>`<path d="M-30 -110 q30 -24 60 0" fill="none" stroke="${L}" stroke-width="8"/><path d="M-30 -110 q30 -24 60 0" fill="none" stroke="#2f8f85" stroke-width="4"/>
  <path d="M-44 -4 v-86 q0 -26 44 -26 q44 0 44 26 v86 q0 6 -6 6 h-76 q-6 0 -6 -6z" fill="#2fa5a0"/><path d="M-32 -10 v-40 q32 -10 64 0 v40z" fill="#ffd54d"/>
  <path d="M-32 -50 q32 -10 64 0" stroke-width="2.4" fill="none"/><path d="M-8 -48 v10" stroke-width="3"/><path d="M-44 -76 q44 -14 88 0" fill="none" stroke-width="2" stroke-dasharray="4 4"/>`,'hi');
add('mesa',()=>`<path d="M-70 -62 h140 l-10 14 h-120z" fill="#c99a6b"/><path d="M-60 -48 v48 M60 -48 v48 M-50 -48 v40 M50 -48 v40" stroke="${L}" stroke-width="6"/><path d="M-60 -48 v48 M60 -48 v48" stroke="#a47a55" stroke-width="2.5"/>
  <rect x="-40" y="-72" width="34" height="10" rx="2" fill="#e5484d"/><path d="M20 -70 l22 -4" stroke="#ffd54d" stroke-width="5"/>`,'std');
add('silla',()=>`<path d="M-28 -120 v120 M28 -120 v60 M28 -50 v50" stroke="${L}" stroke-width="9"/><path d="M-28 -120 v120 M28 -120 v60 M28 -50 v50" stroke="#c98a55" stroke-width="4"/>
  <rect x="-32" y="-124" width="64" height="18" rx="5" fill="#e5484d"/><rect x="-32" y="-100" width="64" height="12" rx="4" fill="#e5484d"/><path d="M-36 -56 h76 v10 h-76z" fill="#c98a55"/>`,'hi');
add('mapa',()=>`<rect x="-76" y="-130" width="152" height="110" rx="4" fill="#cfe8f3"/>
  <path d="M-62 -116 q20 -2 34 6 q14 4 18 20 q6 12 20 18 q12 4 16 16 q10 -2 16 -10 q4 -8 14 -6 l-6 12 q-10 10 -20 14 q-12 0 -18 -6 q-14 -6 -24 -18 q-8 -12 -20 -18 q-14 -6 -24 -20 z" fill="#8cc47c" stroke-width="2.4"/>
  <circle cx="-2" cy="-70" r="4" fill="#e5484d" stroke-width="1.6"/><path d="M50 -120 l4 8 l-8 0z M50 -124 v-4" fill="#fff" stroke-width="1.6"/><text x="52" y="-110" font-size="9" fill="${L}" stroke="none" font-weight="800">N</text>
  <path d="M-80 -134 h160 v8 h-160z M-80 -24 h160 v8 h-160z" fill="#a47a55"/>`,'hi');
add('reloj',()=>`<circle cx="0" cy="-60" r="46" fill="#fffaf0"/><circle cx="0" cy="-60" r="46" fill="none" stroke="#e5484d" stroke-width="6"/><circle cx="0" cy="-60" r="49" fill="none" stroke-width="2"/>
  ${R(12,i=>{const a=i*Math.PI/6;return `<path d="M${(Math.cos(a)*34).toFixed(1)} ${(-60+Math.sin(a)*34).toFixed(1)} L${(Math.cos(a)*40).toFixed(1)} ${(-60+Math.sin(a)*40).toFixed(1)}" stroke-width="${i%3?2:4}"/>`;})}
  <path d="M0 -60 V-88" stroke-width="4"/><path d="M0 -60 L20 -48" stroke-width="5"/><circle cx="0" cy="-60" r="4" fill="${L}"/>`,'hi');
add('ventana',()=>`<rect x="-60" y="-140" width="120" height="130" rx="6" fill="#fffaf0"/><rect x="-50" y="-130" width="100" height="110" fill="#cde9f6"/>
  <circle cx="22" cy="-100" r="14" fill="#ffd54d" stroke-width="2"/><path d="M-50 -46 q20 -20 40 -8 q20 -20 60 -4 v38 h-100z" fill="#8cc47c" stroke-width="2"/>
  <path d="M0 -130 v110 M-50 -75 h100" stroke-width="5"/><path d="M-66 -12 h132 v10 h-132z" fill="#c99a6b"/>
  <path d="M-60 -140 q-14 60 -4 128 l14 0 q-6 -70 4 -128z" fill="#ef6f9a" stroke-width="2.4"/><path d="M60 -140 q14 60 4 128 l-14 0 q6 -70 -4 -128z" fill="#ef6f9a" stroke-width="2.4"/>`,'hi');
add('puerta',()=>`<rect x="-48" y="-158" width="96" height="158" fill="#c99a6b"/><rect x="-40" y="-150" width="80" height="150" fill="#3f78b8"/>
  <rect x="-30" y="-140" width="60" height="50" rx="4" fill="#cfe8f3"/><path d="M0 -140 v50 M-30 -115 h60" stroke-width="2"/>
  <rect x="-28" y="-76" width="56" height="60" rx="3" fill="none" stroke-width="2.4"/><circle cx="28" cy="-80" r="5" fill="#e9c35a"/>`,'hi');
add('computadora',()=>`<path d="M-56 -36 h112 v6 h-112z" fill="#c99a6b"/><path d="M-48 -30 v30 M48 -30 v30" stroke-width="5"/>
  <rect x="-42" y="-120" width="84" height="62" rx="6" fill="#5f6b78"/><rect x="-34" y="-112" width="68" height="46" rx="2" fill="#9fdce8"/>
  ${face(0,-90,10)}<path d="M-8 -58 h16 l4 14 h-24z" fill="#cfd5dc"/><rect x="-36" y="-46" width="52" height="10" rx="3" fill="#e9eef2"/><ellipse cx="32" cy="-40" rx="7" ry="5" fill="#e9eef2"/>`,'std');
add('papel',()=>`<g transform="rotate(8 0 -50)"><path d="M-36 -100 h56 l16 16 v84 h-72z" fill="#fff"/><path d="M20 -100 v16 h16" fill="#e9eef2"/>
  ${R(5,i=>`<path d="M-26 ${-78+i*14} h${i===4?30:50}" stroke="#c9b9a6" stroke-width="2.4"/>`)}</g>`,'low');
add('tarea',()=>`<g transform="rotate(-5 0 -50)"><rect x="-38" y="-104" width="76" height="100" rx="3" fill="#fff"/>
  ${R(5,i=>`<path d="M-28 ${-80+i*14} h${36+((i*13)%20)}" stroke="#9fc6ec" stroke-width="2.4"/>`)}
  <path d="M-30 -96 l6 6 l10 -14" fill="none" stroke="#e5484d" stroke-width="3.4"/><text x="0" y="-90" font-size="14" font-weight="800" fill="#e5484d" stroke="none">10</text></g>
  ${sparkle(32,-100,'#ffd54d',1.6)}`,'low');

/* ---- Unit 5: numbers. Pennant flags with the digits and that many dots (up to 10). ---- */
const NUMS = {uno:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,veinte:20,cincuenta:50,cien:100};
const NUMC = ['#ef6f9a','#f59e1b','#ffd54d','#7cc48a','#2fa5a0','#9fc6ec','#7a5cc7','#f4a6c0','#e5484d','#8cc63f','#4f7fc9','#e9c35a','#ef6f9a'];
Object.entries(NUMS).forEach(([id,n],i)=>add(id,()=>{
  const d=String(n), fs=d.length>2?40:d.length>1?50:62, dots=n<=10?R(n,k=>`<circle cx="${-36+ (k%5)*18}" cy="${-36+Math.floor(k/5)*14}" r="5" fill="#fffaf0" stroke-width="1.6"/>`):'';
  return `<path d="M-60 -150 Q0 -140 60 -150" fill="none" stroke-width="2"/><path d="M-50 -148 h100 v${n<=10?136:120} l-50 ${n<=10?14:28} l-50 ${n<=10?-14:-28}z" fill="${NUMC[i]}"/>
    <text x="0" y="${n<=10?-64:-56}" text-anchor="middle" font-size="${fs}" font-weight="900" fill="#fffaf0" stroke="${L}" stroke-width="2.6" paint-order="stroke" style="font-family:ui-rounded,Nunito,system-ui,sans-serif">${d}</text>${dots}`;
},()=>cobweb(-50,-148)));

/* ---- Unit 6: colors. A pot of each paint with a brush. ---- */
const COLS = {rojo:'#e5484d',azul:'#3f78b8',amarillo:'#ffd54d',verde:'#5fae5a',anaranjado:'#f59e1b',morado:'#7a5cc7',rosa:'#ef5fa0',blanco:'#ffffff',negro:'#3a302b',gris:'#a3a6ab',cafe_c:'#8a5a36',azulcielo:'#8fcdf2'};
const pot = c => `<path d="M-34 -70 L-28 0 H28 L34 -70 Z" fill="#e9eef2"/><path d="M-30 -40 H30" stroke="#cfd5dc" stroke-width="3"/><ellipse cx="0" cy="-70" rx="34" ry="9" fill="${c}"/>
  <path d="M-34 -70 q4 18 10 20 q4 0 4 -12 q6 30 12 30 q6 0 6 -30 q8 22 14 20 q6 -2 6 -16" fill="${c}" stroke-width="2.6"/>
  <path d="M6 -74 L34 -128" stroke="#c98a55" stroke-width="6"/><path d="M6 -74 L34 -128" stroke="${L}" stroke-width="1.4"/><path d="M2 -66 l2 -14 l10 4 z" fill="${c}" stroke-width="2"/>`;
Object.entries(COLS).forEach(([id,c])=>add(id,()=>pot(c),'low'));
add('color',()=>`<path d="M-60 -50 q0 -50 60 -50 q64 0 60 44 q-2 26 -30 18 q-20 -6 -22 12 q-2 22 -30 18 q-38 -4 -38 -42z" fill="#f3d6b0"/><ellipse cx="-12" cy="-28" rx="9" ry="7" fill="#fdf3e1"/>
  ${[[-38,-56,'#e5484d'],[-18,-80,'#ffd54d'],[10,-84,'#5fae5a'],[36,-68,'#3f78b8'],[-40,-30,'#7a5cc7']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="10" fill="${c}" stroke-width="2"/>`).join('')}
  <path d="M30 -20 L70 -110" stroke="#c98a55" stroke-width="6"/><path d="M26 -12 l2 -14 l10 4 z" fill="#ef5fa0" stroke-width="2"/>`,'low');

/* ---- Unit 7: days. Calendar pages: the day's letter, and its place in the week lit up. ---- */
const DAYS = ['lunes','martes','miercoles','jueves','viernes','sabado','domingo'], DAYL='LMMJVSD';
const pageTop = (hc='#e5484d') => `<rect x="-50" y="-140" width="100" height="130" rx="6" fill="#fffaf0"/><path d="M-50 -134 q0 -6 6 -6 h88 q6 0 6 6 v18 h-100z" fill="${hc}"/><circle cx="-26" cy="-138" r="4" fill="#cfd5dc" stroke-width="2"/><circle cx="26" cy="-138" r="4" fill="#cfd5dc" stroke-width="2"/>`;
const weekRow = (on,y=-30) => R(7,k=>`<rect x="${-44+k*12.6}" y="${y}" width="11" height="11" rx="2" fill="${on===k||on==='all'?(k>4?'#ef6f9a':'#ffd54d'):'#efe6d4'}" stroke-width="1.4"/>`);
DAYS.forEach((id,i)=>add(id,()=>pageTop(i>4?'#ef6f9a':'#2fa5a0')
  +`<text x="0" y="-48" text-anchor="middle" font-size="56" font-weight="900" fill="${i>4?'#e5484d':L}" stroke="none" style="font-family:ui-rounded,Nunito,system-ui,sans-serif">${DAYL[i]}</text>`+weekRow(i),()=>cobweb(-50,-140)));
add('semana',()=>`<rect x="-80" y="-110" width="160" height="80" rx="6" fill="#fffaf0"/><path d="M-80 -104 q0 -6 6 -6 h148 q6 0 6 6 v14 h-160z" fill="#2fa5a0"/>
  ${R(7,k=>`<rect x="${-74+k*21}" y="-84" width="18" height="44" rx="3" fill="${k>4?'#f4a6c0':'#ffe29a'}" stroke-width="1.8"/><text x="${-65+k*21}" y="-56" text-anchor="middle" font-size="13" font-weight="800" fill="${L}" stroke="none">${DAYL[k]}</text>`)}`,()=>cobweb(-80,-110));
add('hoy',()=>pageTop('#e5484d')+`<text x="0" y="-52" text-anchor="middle" font-size="50" font-weight="900" fill="${L}" stroke="none" style="font-family:ui-rounded,Nunito,system-ui,sans-serif">21</text>
  <ellipse cx="0" cy="-68" rx="36" ry="30" fill="none" stroke="#e5484d" stroke-width="4"/><circle cx="40" cy="-110" r="12" fill="#ffd54d" stroke-width="2"/>${face(40,-110,4)}`,()=>cobweb(-50,-140));
add('manana',()=>`<g transform="translate(-24 6) scale(.8)">${pageTop('#9fc6ec')}<text x="0" y="-52" text-anchor="middle" font-size="46" font-weight="900" fill="#c9b9a6" stroke="none">21</text></g>
  <g transform="translate(26 0) scale(.8)">${pageTop('#2fa5a0')}<text x="0" y="-52" text-anchor="middle" font-size="46" font-weight="900" fill="${L}" stroke="none">22</text></g>
  <path d="M-30 -130 q26 -30 56 -6" fill="none" stroke="#e5484d" stroke-width="4"/><path d="M26 -136 l-12 -2 l6 -10z" fill="#e5484d" stroke-width="2"/>`,()=>cobweb(-60,-110));
add('calendario',()=>`<rect x="-60" y="-150" width="120" height="146" rx="6" fill="#fffaf0"/><rect x="-60" y="-150" width="120" height="56" rx="6" fill="#9fc6ec"/>
  <path d="M-50 -104 l20 -24 l14 14 l16 -22 l26 32z" fill="#fff" stroke-width="2"/><path d="M-30 -128 l6 6 l-10 0z" fill="#fff" stroke-width="1.4"/>
  ${R(5,r=>R(7,k=>`<rect x="${-54+k*15.5}" y="${-86+r*15.5}" width="13" height="13" rx="2" fill="${(r*7+k)===17?'#ef6f9a':'#efe6d4'}" stroke-width="1.2"/>`))}
  ${R(6,k=>`<circle cx="${-40+k*16}" cy="-150" r="3" fill="#cfd5dc" stroke-width="1.6"/>`)}`,()=>cobweb(-60,-150));

/* ---- Unit 11: clothes ---- */
const hanger = `<path d="M0 -150 q0 -10 6 -10 q6 0 6 6 q0 6 -12 10 l-34 14 h68 z" fill="none" stroke-width="2.6"/>`;
const onHanger = (garment) => hanger + garment;
add('camisa',()=>onHanger(`<path d="M-34 -134 L-60 -116 L-50 -84 L-36 -94 L-36 -10 H36 L36 -94 L50 -84 L60 -116 L34 -134 L14 -134 L0 -118 L-14 -134Z" fill="#9fc6ec"/>
  <path d="M0 -118 V-10" stroke-width="2"/>${R(4,i=>`<circle cx="5" cy="${-104+i*24}" r="2.6" fill="#fff" stroke-width="1.4"/>`)}<path d="M-14 -134 l6 18 l8 -2 M14 -134 l-6 18 l-8 -2" fill="#fff" stroke-width="2"/><rect x="-28" y="-92" width="14" height="12" fill="none" stroke-width="2"/>`),'hi');
add('playera',()=>onHanger(`<path d="M-30 -134 L-62 -114 L-50 -90 L-34 -98 L-34 -14 H34 L34 -98 L50 -90 L62 -114 L30 -134 Q0 -118 -30 -134Z" fill="#fffaf0"/>
  <circle cx="0" cy="-72" r="14" fill="#ffd54d" stroke-width="2"/>${R(8,i=>{const a=i*Math.PI/4;return `<path d="M${(Math.cos(a)*18).toFixed(1)} ${(-72+Math.sin(a)*18).toFixed(1)} L${(Math.cos(a)*24).toFixed(1)} ${(-72+Math.sin(a)*24).toFixed(1)}" stroke="#f2a93b" stroke-width="3"/>`;})}`),'hi');
add('sueter',()=>onHanger(`<path d="M-32 -134 L-56 -110 L-60 -26 L-46 -26 L-40 -96 L-36 -20 H36 L40 -96 L46 -26 L60 -26 L56 -110 L32 -134 Q0 -120 -32 -134Z" fill="#e5484d"/>
  <path d="M-36 -26 h72 M-58 -34 h12 M46 -34 h12" stroke-width="4" stroke="#b3261e"/>${R(3,i=>`<path d="M${-24+i*24} -80 l6 8 l-6 8 l-6 -8z" fill="#fffaf0" stroke-width="1.6"/>`)}<path d="M-30 -60 h60" stroke="#fffaf0" stroke-width="3" stroke-dasharray="4 4"/>`),'hi');
add('chamarra',()=>onHanger(`<path d="M-32 -134 L-58 -112 L-60 -24 L-44 -24 L-40 -96 L-38 -16 H38 L40 -96 L44 -24 L60 -24 L58 -112 L32 -134 L16 -134 L0 -110 L-16 -134Z" fill="#5f9a52"/>
  <path d="M0 -110 V-16" stroke-width="2.4"/><path d="M0 -110 V-16" stroke="#e9c35a" stroke-width="1.4" stroke-dasharray="2 2"/><path d="M-16 -134 l-6 20 l16 8 M16 -134 l6 20 l-16 8" fill="#4d8343" stroke-width="2"/>
  <path d="M-30 -60 h20 M10 -60 h20" stroke-width="2.4"/><rect x="-38" y="-24" width="76" height="8" fill="#4d8343"/>`),'hi');
add('vestido',()=>onHanger(`<path d="M-22 -134 L-30 -96 L-62 -6 Q0 6 62 -6 L30 -96 L22 -134 Q0 -120 -22 -134Z" fill="#fffaf0"/>
  <path d="M-22 -134 Q0 -114 22 -134" fill="none" stroke-width="2.4"/>${[[-14,-110,'#e5484d'],[0,-104,'#2fa5a0'],[14,-110,'#f59e1b'],[-6,-92,'#7a5cc7'],[8,-92,'#ef6f9a']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="4" fill="${c}" stroke-width="1.4"/>`).join('')}
  <path d="M-50 -24 Q0 -12 50 -24" fill="none" stroke="#e5484d" stroke-width="4"/><path d="M-54 -14 Q0 -2 54 -14" fill="none" stroke="#2fa5a0" stroke-width="3"/>`),'hi');
add('falda',()=>onHanger(`<path d="M-26 -130 h52 v10 h-52z" fill="#7a5cc7"/><path d="M-26 -120 L-62 -14 Q0 0 62 -14 L26 -120 Z" fill="#9b7ad6"/>
  <path d="M-14 -120 L-30 -8 M0 -120 V-6 M14 -120 L30 -8" fill="none" stroke="#7a5cc7" stroke-width="2.4"/><path d="M-56 -26 Q0 -12 56 -26" fill="none" stroke="#ffd54d" stroke-width="3"/>`),'hi');
add('pantalones',()=>onHanger(`<path d="M-30 -134 h60 l6 126 h-28 l-8 -94 l-8 94 h-28 z" fill="#8a6b4a"/><path d="M-30 -122 h60" stroke-width="2"/><path d="M0 -122 v-12" stroke-width="2"/>
  <path d="M-30 -108 q10 6 14 -14 M30 -108 q-10 6 -14 -14" fill="none" stroke-width="2"/>`),'hi');
add('jeans',()=>onHanger(`<path d="M-30 -134 h60 l6 126 h-28 l-8 -94 l-8 94 h-28 z" fill="#4f7fc9"/><path d="M-30 -122 h60" stroke="#e9c35a" stroke-width="2" stroke-dasharray="3 2"/>
  <path d="M-30 -108 q10 6 14 -14 M30 -108 q-10 6 -14 -14" fill="none" stroke="#e9c35a" stroke-width="2" stroke-dasharray="3 2"/><path d="M-34 -16 h24 M10 -16 h24" stroke="#9fc6ec" stroke-width="3"/><circle cx="0" cy="-128" r="3" fill="#e9c35a" stroke-width="1.4"/>`),'hi');
add('bufanda',()=>onHanger(`<path d="M-30 -134 q30 14 60 0 l-2 14 q-28 12 -56 0 z" fill="#ef6f9a"/><path d="M8 -124 l-6 100 h22 l4 -100 z" fill="#ef6f9a"/><path d="M-10 -122 l-14 90 h20 l10 -90z" fill="#f4a6c0"/>
  ${R(4,i=>`<path d="M-22 ${-104+i*20} h20 M4 ${-104+i*20} h24" stroke="#fffaf0" stroke-width="4"/>`)}<path d="M-24 -32 v12 M-18 -32 v12 M-12 -32 v12 M2 -24 v12 M10 -24 v12 M18 -24 v12" stroke-width="2"/>`),'hi');
add('corbata',()=>onHanger(`<path d="M-10 -134 h20 l-4 14 h-12 z" fill="#e5484d"/><path d="M-6 -120 h12 l12 84 l-18 22 l-18 -22 z" fill="#e5484d"/>
  ${R(4,i=>`<path d="M-8 ${-104+i*18} l20 -10" stroke="#ffd54d" stroke-width="4"/>`)}`),'hi');
add('rebozo',()=>onHanger(`<path d="M-36 -134 h72 l4 110 h-80 z" fill="#2fa5a0"/>${R(5,i=>`<path d="M-37 ${-118+i*20} h74" stroke="${['#e5484d','#ffd54d','#fffaf0','#7a5cc7','#f59e1b'][i]}" stroke-width="5"/>`)}
  ${R(9,i=>`<path d="M${-36+i*9} -24 v16" stroke-width="2"/>`)}`),'hi');
add('zapatos',()=>`<g transform="scale(1.45)">${R(2,i=>`<g transform="translate(${i?28:-28} 0)"><path d="M-30 -6 q0 -24 14 -26 q10 0 14 10 q20 2 28 14 v8 h-56z" fill="#5b3a2a"/><path d="M-30 -2 h56" stroke-width="4"/><path d="M-12 -28 q6 6 14 4" fill="none" stroke="#fff" stroke-width="2"/></g>`)+sparkle(0,-50)}</g>`,'low');
add('tenis',()=>`<g transform="scale(1.45)">${R(2,i=>`<g transform="translate(${i?28:-28} 0)"><path d="M-30 -6 q0 -30 12 -34 h12 q4 14 14 18 q18 4 18 16 v6 h-56z" fill="#fff"/><path d="M-30 -6 h56 v6 h-56z" fill="#e5484d"/>
  <path d="M-16 -34 l14 6 M-18 -26 l14 6" stroke-width="2"/><path d="M8 -20 q8 -6 12 2" fill="none" stroke="#4f7fc9" stroke-width="3"/></g>`)}</g>`,'low');
add('huaraches',()=>`<g transform="scale(1.45)">${R(2,i=>`<g transform="translate(${i?26:-26} 0)"><path d="M-26 -2 q-2 -20 14 -22 q24 -2 38 14 q2 8 -6 8 z" fill="#c98a55"/>
  ${R(4,k=>`<path d="M${-14+k*8} -24 l6 20" stroke="#8a5534" stroke-width="3"/>`)}<path d="M-14 -20 q16 -6 32 8" fill="none" stroke="#8a5534" stroke-width="3"/><path d="M-26 -2 h50" stroke-width="3"/></g>`)}</g>`,'low');
add('botas',()=>R(2,i=>`<g transform="translate(${i?24:-30} 0)"><path d="M-18 -84 h28 l2 54 q24 6 26 24 v6 h-58 z" fill="#a0522d"/><path d="M-20 -84 h32 v8 h-32z" fill="#8a4a2a"/>
  <path d="M-10 -64 q6 10 0 20 M2 -64 q-6 10 0 20" fill="none" stroke="#e9c35a" stroke-width="2"/><path d="M-18 -2 h56" stroke-width="4"/><path d="M-18 -6 v-4 h8 v4" fill="#5b3a2a" stroke-width="2"/></g>`),'std');
add('calcetines',()=>R(2,i=>`<g transform="translate(${i?24:-24} 0) rotate(${i?8:-8})"><path d="M-12 -90 h24 v60 q0 6 6 10 q14 8 10 18 q-4 8 -18 4 l-14 -6 q-8 -4 -8 -14 z" fill="#fffaf0"/>
  ${R(4,k=>`<path d="M-12 ${-84+k*14} h24" stroke="${i?'#2fa5a0':'#ef6f9a'}" stroke-width="5"/>`)}</g>`),'std');
add('sombrero',()=>`<path d="M-6 0 v-60 M6 0 v-60" stroke="${L}" stroke-width="6"/><path d="M-30 -2 h60" stroke-width="6"/>
  <ellipse cx="0" cy="-64" rx="70" ry="16" fill="#e8c77a"/><path d="M-26 -66 Q-26 -116 0 -118 Q26 -116 26 -66 Z" fill="#e8c77a"/><path d="M-26 -78 Q0 -70 26 -78" fill="none" stroke="#b3261e" stroke-width="5"/>
  <path d="M-60 -60 q60 14 120 0" fill="none" stroke="#c9a85a" stroke-width="2"/>`,'std');
add('gorra',()=>`<path d="M-6 0 v-50 M6 0 v-50" stroke="${L}" stroke-width="6"/><path d="M-30 -2 h60" stroke-width="6"/>
  <path d="M-36 -54 Q-36 -104 0 -104 Q36 -104 36 -54 Z" fill="#4f7fc9"/><path d="M24 -56 h40 q6 8 -4 10 h-36 z" fill="#3a5a8c"/><circle cx="0" cy="-104" r="4" fill="#3a5a8c"/>
  <path d="M0 -104 V-56 M-18 -100 q-10 20 -8 44 M18 -100 q10 20 8 44" fill="none" stroke="#3a5a8c" stroke-width="2"/><circle cx="-6" cy="-76" r="9" fill="#ffd54d" stroke-width="2"/>`,'std');
add('lentes',()=>`<path d="M-50 -6 h100 l-10 -30 h-80z" fill="#fffaf0"/><path d="M-50 -6 h100" stroke-width="4"/>
  <circle cx="-22" cy="-62" r="18" fill="#cfe8f3"/><circle cx="22" cy="-62" r="18" fill="#cfe8f3"/><path d="M-4 -64 q4 -6 8 0" fill="none" stroke-width="3"/>
  <path d="M-40 -66 l-14 -6 M40 -66 l14 -6" stroke-width="3"/><path d="M-30 -70 l8 -6 M14 -70 l8 -6" stroke="#fff" stroke-width="3"/><path d="M-30 -36 l8 -10 M30 -36 l-8 -10" stroke-width="3"/>`,'std');
add('bolsa',()=>`<path d="M-24 -76 q24 -46 48 0" fill="none" stroke="${L}" stroke-width="7"/><path d="M-24 -76 q24 -46 48 0" fill="none" stroke="#c98a55" stroke-width="3"/>
  <path d="M-44 -76 h88 l-6 76 h-76 z" fill="#e8c77a"/>${R(4,i=>`<path d="M-44 ${-62+i*16} h88" stroke="${['#e5484d','#2fa5a0','#7a5cc7','#f59e1b'][i]}" stroke-width="4"/>`)}
  ${R(5,i=>`<path d="M${-30+i*15} -76 v76" stroke="#c9a85a" stroke-width="1.6"/>`)}`,'std');
add('espejo',()=>`<path d="M-30 0 l10 -20 h40 l10 20" fill="#c98a55"/><ellipse cx="0" cy="-90" rx="40" ry="66" fill="#e9c35a"/><ellipse cx="0" cy="-90" rx="32" ry="58" fill="#d6efff"/>
  <path d="M-18 -120 l14 -16 M-20 -100 l24 -28" stroke="#fff" stroke-width="4"/>${sparkle(26,-140)}`,'hi');
add('probador',()=>`<path d="M-56 -160 h112" stroke="${L}" stroke-width="6"/><path d="M-56 -160 v160 M56 -160 v160" stroke="${L}" stroke-width="5"/>
  <path d="M-52 -156 q10 6 20 0 q10 6 20 0 q10 6 20 0 l-4 150 q-30 8 -56 0 z" fill="#ef6f9a"/><path d="M-36 -150 l-6 140 M-16 -150 v142" stroke="#d94f86" stroke-width="2"/>
  <path d="M8 -156 q10 6 20 0 q10 6 22 0 l-2 156 h-34 q-12 -80 -6 -156 z" fill="#f4a6c0"/><ellipse cx="0" cy="-2" rx="10" ry="4" fill="#5b3a2a"/><ellipse cx="14" cy="-2" rx="10" ry="4" fill="#5b3a2a"/>`,'hi');
