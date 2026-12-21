'use strict';
/* ============ ART FOR SPANISH 101 AND 102 (build 3) ============
   Same hand as builds 1 and 2: thick brown outlines, flat warm colors, little faces. Every word has its own picture.
   Each entry returns the inside of a G() group; the wrapper adds the outline style and the wear marks (cracks, dust,
   cobwebs) that show when the thing is due for mending. Ground is y=0; things stand roughly within x ±70 and y 0 to -160. */
const ART2 = {};
const WEARS = {
  std:()=>crack(-14,-40)+dust(12,-24),
  hi:()=>crack(-20,-90)+dust(14,-60)+cobweb(-46,-120),
  low:()=>crack(-10,-16)+dust(8,-12),
  bldg:()=>crack(-50,-30)+crack(30,-90)+cobweb(-62,-112),
};
// add(id, inner, wear): register a picture. wear is a key of WEARS or a function.
const add = (id, f, wear='std') => { ART2[id] = () => G(f() + (typeof wear==='function'?wear():WEARS[wear]())); };
const R = (n,f) => [...Array(n)].map((_,i)=>f(i)).join('');
const sparkle = (x,y,c='#ffe27a',k=1) => `<path d="M${x} ${y-7*k} l${2*k} ${5*k} l${5*k} ${2*k} l${-5*k} ${2*k} l${-2*k} ${5*k} l${-2*k} ${-5*k} l${-5*k} ${-2*k} l${5*k} ${-2*k}z" fill="${c}" stroke-width="1.6"/>`;
const heart = (x,y,k=1,c='#ef6f9a') => `<path d="M${x} ${y+8*k} q${-14*k} ${-10*k} ${-10*k} ${-18*k} q${4*k} ${-6*k} ${10*k} 0 q${6*k} ${-6*k} ${10*k} 0 q${4*k} ${8*k} ${-10*k} ${18*k} z" fill="${c}" stroke-width="2"/>`;
const note = (x,y,c='#7a5cc7') => `<path d="M${x} ${y} v-16 l10 -3 v14" fill="none" stroke-width="2.4"/><ellipse cx="${x-3}" cy="${y}" rx="4" ry="3" fill="${c}" stroke-width="2"/><ellipse cx="${x+7}" cy="${y-3}" rx="4" ry="3" fill="${c}" stroke-width="2"/>`;
// a speech bubble with a little picture inside
const bubble = (x,y,w,h,inner,fill='#fff') => `<g transform="translate(${x} ${y})"><path d="M${-w/2} ${-h} h${w} q6 0 6 6 v${h-12} q0 6 -6 6 h${-w/2+16} l-12 12 l2 -12 h${-w/2+4} q-6 0 -6 -6 v${-h+12} q0 -6 6 -6z" fill="${fill}" stroke-width="2.6"/>${inner}</g>`;
const stick2 = (d,c,w) => `<path d="${d}" fill="none" stroke="${L}" stroke-width="${w+5}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const SKIN = ['#f3c9a3','#d9a07a','#b97c55','#8d5a3b','#e8b48f'];
const HAIR = {dk:'#3b2b22', br:'#6b4a3a', bk:'#2a201b', gr:'#d8d4cf', au:'#a0522d'};

/* A person. Feet at y=0, head at about -108 (adults). o: skin, hair, style (short, long, bun, braids, pony, curly, gray, none),
   top, bot (pants color), dress (dress color: draws a dress instead of top and pants), skirt (skirt color), shoe,
   arms ([[lx,ly],[rx,ry]] hand positions, shoulders at ±19,-84), k (scale), mouth ('open' sings), stache, specs, pre/x (extra svg
   drawn behind / in front), apron, legs ([[lx,ly],[rx,ry]] foot positions, hips at ±10,-46). */
function person(o){
  const sk=o.skin||SKIN[1], hc=o.hair||HAIR.dk, st=o.style||'short', top=o.dress||o.top||'#2fa5a0', bot=o.bot||'#4f6d9a', shoe=o.shoe||'#5b4636';
  const [lh,rh]=o.arms||[[-27,-52],[27,-52]], [lf,rf]=o.legs||[[-12,-3],[12,-3]];
  const hair = ({
    short:`<path d="M-20 -108 Q-22 -132 0 -131 Q22 -132 20 -108 Q16 -122 0 -121 Q-16 -122 -20 -108Z" fill="${hc}"/>`,
    long:`<path d="M-20 -108 Q-22 -132 0 -131 Q22 -132 20 -108 Q12 -124 -4 -118 Q-14 -116 -20 -108Z" fill="${hc}"/>`,
    bun:`<circle cx="0" cy="-131" r="9" fill="${hc}"/><path d="M-20 -106 Q-22 -131 0 -130 Q22 -131 20 -106 Q16 -121 0 -120 Q-16 -121 -20 -106Z" fill="${hc}"/>`,
    braids:`<path d="M-20 -107 Q-22 -131 0 -130 Q22 -131 20 -107 Q16 -121 0 -119 Q-16 -121 -20 -107Z" fill="${hc}"/>`,
    pony:`<path d="M16 -124 q20 4 16 34 q-8 -10 -14 -22z" fill="${hc}"/><path d="M-20 -107 Q-22 -131 0 -130 Q22 -131 20 -107 Q16 -121 0 -119 Q-16 -121 -20 -107Z" fill="${hc}"/>`,
    curly:R(7,i=>{const a=Math.PI*(1+i/6);return `<circle cx="${(Math.cos(a)*18).toFixed(1)}" cy="${(-112+Math.sin(a)*18).toFixed(1)}" r="8" fill="${hc}"/>`;}),
    gray:`<path d="M-20 -104 q-4 -10 2 -16 M20 -104 q4 -10 -2 -16" fill="none" stroke="${L}" stroke-width="7"/><path d="M-20 -104 q-4 -10 2 -16 M20 -104 q4 -10 -2 -16" fill="none" stroke="${HAIR.gr}" stroke-width="4"/>`,
    none:'',
  })[st];
  const back = st==='long'?`<path d="M-21 -112 Q-26 -78 -16 -74 H16 Q26 -78 21 -112 Z" fill="${hc}"/>`
    : st==='braids'?`<path d="M-18 -106 q-6 18 -3 36 M18 -106 q6 18 3 36" fill="none" stroke="${L}" stroke-width="10"/><path d="M-18 -106 q-6 18 -3 36 M18 -106 q6 18 3 36" fill="none" stroke="${hc}" stroke-width="6" stroke-dasharray="5 2"/><circle cx="-21" cy="-70" r="4" fill="#ef6f9a" stroke-width="2"/><circle cx="21" cy="-70" r="4" fill="#ef6f9a" stroke-width="2"/>`:'';
  const legs = o.dress ? stick2(`M-8 -40 L${lf[0]} ${lf[1]-2}`,sk,6)+stick2(`M8 -40 L${rf[0]} ${rf[1]-2}`,sk,6)
    : stick2(`M-10 -46 L${lf[0]} ${lf[1]-2}`,bot,10)+stick2(`M10 -46 L${rf[0]} ${rf[1]-2}`,bot,10);
  const feet = `<ellipse cx="${lf[0]-2}" cy="${lf[1]}" rx="8" ry="4.5" fill="${shoe}"/><ellipse cx="${rf[0]+2}" cy="${rf[1]}" rx="8" ry="4.5" fill="${shoe}"/>`;
  const body = o.dress ? `<path d="M-18 -90 Q0 -96 18 -90 L30 -34 Q0 -26 -30 -34 Z" fill="${top}"/><path d="M-26 -40 Q0 -33 26 -40" fill="none" stroke="#fffaf0" stroke-width="2.4"/>`
    : `<path d="M-21 -46 Q-25 -88 0 -91 Q25 -88 21 -46 Z" fill="${top}"/>` + (o.skirt?`<path d="M-21 -54 L-28 -26 Q0 -20 28 -26 L21 -54 Z" fill="${o.skirt}"/>`:'');
  const apron = o.apron?`<path d="M-14 -80 h28 v30 q-14 8 -28 0 z" fill="${o.apron}" stroke-width="2.4"/>`:'';
  const arms = stick2(`M-18 -84 L${lh[0]} ${lh[1]}`,o.sleeve||top,7)+stick2(`M18 -84 L${rh[0]} ${rh[1]}`,o.sleeve||top,7)
    + `<circle cx="${lh[0]}" cy="${lh[1]}" r="5.5" fill="${sk}"/><circle cx="${rh[0]}" cy="${rh[1]}" r="5.5" fill="${sk}"/>`;
  const mouth = o.mouth==='open'?`<ellipse cx="0" cy="-98" rx="4" ry="5" fill="#b3261e" stroke-width="2"/>`:'';
  const head = `<path d="M-6 -92 v-6 h12 v6" fill="${sk}" stroke-width="2"/><circle cx="0" cy="-108" r="19" fill="${sk}"/>${o.closed?sleepy(0,-106,7):face(0,-106,7)}${mouth}`
    + (o.stache?`<path d="M-9 -99 q4 -4 9 -1 q5 -3 9 1 q-4 3 -9 1 q-5 2 -9 -1z" fill="${hc===HAIR.gr?'#bbb':hc}" stroke-width="1.6"/>`:'')
    + (o.specs?`<circle cx="-7" cy="-107" r="6" fill="none" stroke-width="2"/><circle cx="7" cy="-107" r="6" fill="none" stroke-width="2"/><path d="M-1 -107 h2" stroke-width="2"/>`:'');
  const inner = (o.pre||'') + back + legs + feet + body + apron + (o.armsBehind?'':'') + head + hair + (o.hat||'') + arms + (o.x||'');
  return o.k&&o.k!==1 ? `<g transform="scale(${o.k})">${inner}</g>` : inner;
}
const strawHat = (y=-122,c='#e8c77a') => `<ellipse cx="0" cy="${y+4}" rx="34" ry="7" fill="${c}"/><path d="M-16 ${y+3} Q-16 ${y-20} 0 ${y-20} Q16 ${y-20} 16 ${y+3} Z" fill="${c}"/><path d="M-16 ${y-2} h32" stroke="#b3261e" stroke-width="3"/>`;
const capHat = (c='#4f7fc9') => `<path d="M-20 -116 Q-20 -136 0 -136 Q20 -136 20 -116 Z" fill="${c}"/><path d="M14 -118 h20 q2 4 -4 5 h-16 z" fill="${c}"/>`;

/* ---- Unit 3: people and greetings ---- */
add('mujer',()=>person({skin:SKIN[1],style:'long',hair:HAIR.dk,dress:'#ef6f9a',x:`<circle cx="-14" cy="-120" r="5" fill="#f59e1b" stroke-width="2"/>`}),'hi');
add('hombre',()=>person({skin:SKIN[2],style:'short',top:'#fffaf0',bot:'#5b6b8a',stache:true,hat:strawHat()}),'hi');
add('nina',()=>person({k:.78,skin:SKIN[0],style:'braids',hair:HAIR.br,top:'#ffd54d',skirt:'#7a5cc7',bot:SKIN[0],arms:[[-30,-60],[30,-60]]}),'std');
add('nino',()=>person({k:.78,skin:SKIN[3],style:'short',top:'#e5484d',bot:'#4f6d9a',arms:[[-30,-96],[28,-58]],legs:[[-18,-3],[14,-3]]}),'std');
add('bebe',()=>(`<path d="M-44 -26 h70 l10 -36 q-30 -30 -60 -10 z" fill="#9fc6ec"/><path d="M-44 -26 h70 l10 -36" fill="none" stroke-width="3"/>
  <path d="M-34 -66 q30 -26 60 -6" fill="none" stroke-width="2"/><circle cx="-26" cy="-8" r="10" fill="#fffaf0"/><circle cx="24" cy="-8" r="10" fill="#fffaf0"/>
  <path d="M36 -62 l14 -30 h10" fill="none" stroke-width="4"/><circle cx="-6" cy="-58" r="15" fill="${SKIN[0]}"/>${sleepy(-6,-58,6)}
  <path d="M-12 -72 q6 -6 10 2" fill="none" stroke-width="2"/><path d="M-30 -44 q24 -10 50 0 v16 h-50 z" fill="#fff3c4" stroke-width="2.4"/>
  <text x="36" y="-82" font-size="14" font-weight="800" fill="${L}" stroke="none">z</text><text x="46" y="-96" font-size="11" font-weight="800" fill="${L}" stroke="none">z</text>`),'low');
const pair = (a,b) => `<g transform="translate(-22 0) scale(.86)">${person(a)}</g><g transform="translate(22 0) scale(.86)">${person(b)}</g>`;
add('amigo',()=>pair({skin:SKIN[2],top:'#4f7fc9',bot:'#5b4636',arms:[[-26,-52],[40,-84]]},{skin:SKIN[0],style:'curly',hair:HAIR.au,top:'#f59e1b',bot:'#4f6d9a',arms:[[-40,-84],[26,-52]]})+heart(0,-160,.7),'hi');
add('amiga',()=>pair({skin:SKIN[3],style:'pony',top:'#2fa5a0',skirt:'#ffd54d',bot:SKIN[3],arms:[[-26,-52],[40,-84]]},{skin:SKIN[1],style:'bun',hair:HAIR.br,dress:'#c9b6ec',arms:[[-40,-84],[26,-52]]})+heart(0,-160,.7),'hi');
add('hola',()=>person({skin:SKIN[1],style:'short',top:'#7cc48a',bot:'#5b4636',arms:[[-27,-52],[36,-128]],x:`<path d="M44 -138 q8 4 8 12 M48 -146 q12 6 12 20" fill="none" stroke-width="2.4"/>`}),'hi');
add('adios',()=>person({skin:SKIN[0],style:'long',hair:HAIR.au,top:'#9fc6ec',skirt:'#4f7fc9',bot:SKIN[0],arms:[[-36,-128],[24,-50]],
  x:`<path d="M-46 -140 q-8 4 -8 12 M-50 -148 q-12 6 -12 20" fill="none" stroke-width="2.4"/><rect x="22" y="-54" width="22" height="26" rx="4" fill="#d9a45b"/><path d="M26 -54 q7 -10 14 0" fill="none" stroke-width="2.4"/>`}),'hi');
add('buenosdias',()=>`<g transform="translate(40 -96)"><circle r="18" fill="#ffd54d"/>${R(8,i=>{const a=i*Math.PI/4;return `<path d="M${(Math.cos(a)*24).toFixed(1)} ${(Math.sin(a)*24).toFixed(1)} L${(Math.cos(a)*31).toFixed(1)} ${(Math.sin(a)*31).toFixed(1)}" stroke="#f2a93b" stroke-width="4"/>`;})}</g>`
  +`<g transform="translate(-14 0)">${person({skin:SKIN[2],style:'curly',hair:HAIR.dk,top:'#fff3c4',bot:'#9fc6ec',arms:[[-30,-132],[30,-132]],closed:true,mouth:'open'})}</g>`,'hi');
add('gracias',()=>person({skin:SKIN[3],style:'bun',hair:HAIR.bk,dress:'#f59e1b',arms:[[-8,-74],[8,-74]],x:`<path d="M0 -74 v-24" stroke="#5f9a52" stroke-width="3"/><circle cx="0" cy="-102" r="8" fill="#f59e1b" stroke-width="2"/>${heart(30,-150,.7)}${heart(-30,-140,.5)}`}),'hi');
add('porfavor',()=>person({skin:SKIN[0],style:'short',hair:HAIR.br,top:'#c9b6ec',bot:'#5b6b8a',arms:[[-3,-80],[3,-80]],
  x:`<path d="M-6 -92 q6 -10 12 0 l-2 14 h-8 z" fill="${SKIN[0]}" stroke-width="2"/>${bubble(38,-140,40,32,heart(0,-24,.7))}`}),'hi');
add('denada',()=>person({skin:SKIN[4],style:'pony',hair:HAIR.dk,top:'#ffd54d',bot:'#2fa5a0',arms:[[-27,-52],[34,-96]],
  x:`<path d="M30 -98 v-14 q4 -2 6 2 v10" fill="${SKIN[4]}" stroke-width="2"/>${sparkle(44,-128)}${sparkle(-34,-138,'#ffe27a',.7)}`}),'hi');
add('perdon',()=>`<g transform="translate(-26 0) rotate(-8)">${person({k:.84,skin:SKIN[1],style:'short',top:'#e5484d',bot:'#5b4636',arms:[[-30,-110],[30,-60]]})}</g>`
  +`<g transform="translate(26 0) rotate(8)">${person({k:.84,skin:SKIN[3],style:'long',dress:'#4f7fc9',arms:[[-30,-60],[34,-110]]})}</g>`
  +`<path d="M-6 -150 l6 10 l6 -10 M0 -160 v8" fill="none" stroke="#e5484d" stroke-width="3"/>${R(3,i=>`<circle cx="${-10+i*10}" cy="-40" r="5" fill="${['#f59e1b','#e5484d','#ffd54d'][i]}" stroke-width="2"/>`)}`,'hi');

/* ---- Unit 4: school people and doing words ---- */
add('maestra',()=>person({skin:SKIN[1],style:'bun',hair:HAIR.br,top:'#7a5cc7',skirt:'#5b4636',bot:SKIN[1],specs:true,arms:[[-27,-52],[40,-120]],
  x:`<path d="M40 -120 L62 -150" stroke="#a47a55" stroke-width="4"/><rect x="-46" y="-80" width="24" height="30" rx="3" fill="#e5484d" transform="rotate(-10 -34 -65)"/>`}),'hi');
add('estudiante',()=>person({k:.82,skin:SKIN[2],style:'short',top:'#fffaf0',bot:'#5b6b8a',arms:[[-27,-52],[30,-132]],
  x:`<path d="M-24 -96 q-10 0 -12 16 v26 h22" fill="#4f7fc9" stroke-width="2.4"/><path d="M-20 -60 h-18" stroke="#e5484d" stroke-width="3"/>`}),'hi');
add('leer',()=>`<path d="M-40 0 v-46 h80 v46" fill="none" stroke="${L}" stroke-width="5"/><path d="M-48 -50 h96 v8 h-96z" fill="#c99a6b"/>`
  +person({k:.8,skin:SKIN[0],style:'pony',hair:HAIR.br,top:'#ef6f9a',bot:'#4f6d9a',arms:[[-14,-80],[14,-80]],legs:[[-14,-3],[14,-3]],
  x:`<path d="M-24 -90 q12 -8 24 2 q12 -10 24 -2 v20 q-12 -8 -24 2 q-12 -10 -24 -2z" fill="#9fc6ec" stroke-width="2.4"/><path d="M0 -88 v20" stroke-width="2"/>`}),'std');
add('escribir',()=>`<path d="M-52 -40 h104 v8 h-104z" fill="#c99a6b"/><path d="M-44 -32 v32 M44 -32 v32" stroke-width="5"/>`
  +`<g transform="translate(-8 0)">${person({k:.8,skin:SKIN[3],style:'long',hair:HAIR.bk,top:'#ffd54d',bot:'#5b6b8a',arms:[[-20,-56],[28,-54]]})}</g>`
  +`<path d="M-8 -44 l36 -6 l6 6 l-36 6 z" fill="#fff" stroke-width="2"/><path d="M26 -50 l14 -20" stroke="#ffd54d" stroke-width="5"/><path d="M26 -50 l14 -20" stroke="${L}" stroke-width="1.4"/><path d="M0 -44 q8 -4 14 0 q6 -4 12 -2" fill="none" stroke="#4f7fc9" stroke-width="1.6"/>`,'std');

/* ---- Unit 8: family (in the sala) ---- */
add('mama',()=>person({skin:SKIN[1],style:'long',hair:HAIR.dk,top:'#ef6f9a',skirt:'#4f7fc9',bot:SKIN[1],arms:[[-26,-52],[30,-70]],
  x:`<path d="M24 -74 h20 v18 q-10 6 -20 0z" fill="#2fa5a0" stroke-width="2.4"/><path d="M28 -74 q6 -10 12 0" fill="none" stroke-width="2"/>`}),'hi');
add('papa',()=>person({skin:SKIN[1],style:'short',hair:HAIR.dk,top:'#4f7fc9',bot:'#5b4636',stache:true,arms:[[-26,-52],[26,-52]]}),'hi');
add('hermana',()=>person({k:.86,skin:SKIN[1],style:'pony',hair:HAIR.dk,top:'#7cc48a',bot:'#5b6b8a',arms:[[-30,-110],[28,-54]]}),'hi');
add('hermano',()=>person({k:.8,skin:SKIN[1],style:'short',hair:HAIR.dk,top:'#f59e1b',bot:'#4f6d9a',arms:[[-26,-52],[26,-52]],
  x:`<circle cx="30" cy="-44" r="9" fill="#fffaf0"/><path d="M22 -46 q8 6 16 0" fill="none" stroke-width="1.6"/>`}),'hi');
add('abuela',()=>person({k:.92,skin:SKIN[2],style:'bun',hair:HAIR.gr,dress:'#7a5cc7',specs:true,arms:[[-14,-70],[14,-70]],
  x:`<path d="M-24 -92 Q0 -80 24 -92 L28 -60 Q0 -50 -28 -60 Z" fill="#2fa5a0" stroke-width="2.4"/><path d="M-26 -72 Q0 -62 26 -72" fill="none" stroke="#ffd54d" stroke-width="2"/><path d="M-26 -64 Q0 -54 26 -64" fill="none" stroke="#e5484d" stroke-width="2"/>`}),'hi');
add('abuelo',()=>person({k:.92,skin:SKIN[2],style:'gray',top:'#c99a6b',bot:'#5b6b8a',stache:true,hair:HAIR.gr,arms:[[-26,-52],[32,-58]],
  hat:`<path d="M-20 -118 Q-18 -134 0 -134 Q18 -134 20 -118 Z" fill="#8a6b4a"/><ellipse cx="0" cy="-118" rx="26" ry="5" fill="#8a6b4a"/>`,x:`<path d="M32 -58 V-2" stroke="#8a5534" stroke-width="5"/><path d="M32 -58 q0 -8 -8 -8" fill="none" stroke="#8a5534" stroke-width="5"/>`}),'hi');
add('tia',()=>person({skin:SKIN[0],style:'curly',hair:HAIR.au,dress:'#ffd54d',arms:[[-26,-52],[34,-90]],x:`<circle cx="34" cy="-94" r="2" fill="#fff" stroke="none"/><path d="M-12 -92 q12 8 24 0" fill="none" stroke="#e5484d" stroke-width="3"/>`}),'hi');
add('tio',()=>person({skin:SKIN[3],style:'short',hair:HAIR.bk,top:'#e5484d',bot:'#5b4636',stache:true,arms:[[-26,-52],[26,-52]],hat:capHat('#2fa5a0')}),'hi');
add('prima',()=>person({k:.74,skin:SKIN[0],style:'braids',hair:HAIR.au,dress:'#9fc6ec',arms:[[-30,-60],[30,-60]],x:`<circle cx="-30" cy="-60" r="2" fill="#fff" stroke="none"/>`}),'std');
add('primo',()=>person({k:.74,skin:SKIN[2],style:'curly',hair:HAIR.dk,top:'#7cc48a',bot:'#5b6b8a',arms:[[-26,-52],[34,-60]],x:`<g transform="translate(40 -70)"><rect x="-8" y="-12" width="16" height="12" rx="2" fill="#e5484d" stroke-width="2"/><circle cx="-5" cy="2" r="3" fill="#5b4636" stroke-width="1.4"/><circle cx="5" cy="2" r="3" fill="#5b4636" stroke-width="1.4"/></g>`}),'std');

/* ---- Unit 9: doing words in the parque ---- */
add('jugar',()=>`<g transform="translate(-26 0)">${person({k:.7,skin:SKIN[1],style:'pony',top:'#ef6f9a',bot:'#5b6b8a',arms:[[-30,-110],[30,-100]],legs:[[-18,-3],[16,-3]]})}</g>`
  +`<g transform="translate(28 0)">${person({k:.7,skin:SKIN[3],style:'short',top:'#ffd54d',bot:'#4f6d9a',arms:[[-36,-80],[30,-110]],legs:[[-20,-3],[14,-3]]})}</g><circle cx="0" cy="-110" r="10" fill="#e5484d"/><path d="M-10 -110 q10 6 20 0" fill="none" stroke="#fff" stroke-width="2"/>`,'std');
add('correr',()=>person({k:.9,skin:SKIN[2],style:'pony',hair:HAIR.dk,top:'#7cc48a',bot:'#2fa5a0',shoe:'#e5484d',arms:[[-30,-96],[28,-58]],legs:[[-26,-8],[20,-3]],
  x:`<path d="M-50 -60 h-20 M-46 -44 h-24 M-52 -28 h-14" fill="none" stroke="#c9b9a6" stroke-width="3"/>`}),'hi');
add('nadar',()=>`<ellipse cx="0" cy="-10" rx="62" ry="14" fill="#7fc0e4"/><path d="M-50 -12 q10 -6 20 0 q10 6 20 0 M10 -12 q10 -6 20 0 q10 6 20 0" fill="none" stroke="#fff" stroke-width="2"/>`
  +`<circle cx="-6" cy="-28" r="15" fill="${SKIN[1]}"/><path d="M-21 -30 Q-20 -46 -6 -46 Q8 -46 9 -30 Z" fill="#e5484d"/><ellipse cx="-12" cy="-30" rx="5" ry="4" fill="#cfe8f3" stroke-width="2"/><ellipse cx="2" cy="-30" rx="5" ry="4" fill="#cfe8f3" stroke-width="2"/>`
  +stick2('M10 -22 q20 -30 36 -14',SKIN[1],7)+`<path d="M40 -38 q6 -4 10 0 M-40 -24 q-4 -6 0 -10" fill="none" stroke="#7fc0e4" stroke-width="3"/>`,'low');
add('bailar',()=>person({skin:SKIN[1],style:'bun',hair:HAIR.dk,top:'#fffaf0',bot:SKIN[1],arms:[[-40,-60],[36,-124]],legs:[[-8,-3],[16,-10]],
  pre:`<path d="M-21 -60 C-70 -40 -60 -10 -40 -16 C-20 -6 20 -6 40 -16 C60 -10 70 -40 21 -60 Z" fill="#e5484d"/><path d="M-50 -24 q20 10 50 4 q30 6 50 -4" fill="none" stroke="#ffd54d" stroke-width="3"/><path d="M-46 -34 q20 10 46 4 q26 6 46 -4" fill="none" stroke="#2fa5a0" stroke-width="3"/>`,
  x:`<path d="M-40 -60 q-12 10 -6 26" fill="#e5484d" stroke-width="2"/><circle cx="-12" cy="-128" r="5" fill="#ef6f9a" stroke-width="2"/>`}),'hi');
add('cantar',()=>person({skin:SKIN[3],style:'short',hair:HAIR.bk,top:'#2fa5a0',bot:'#5b4636',mouth:'open',arms:[[-36,-100],[36,-100]],
  x:note(38,-130)+note(-50,-136,'#ef6f9a')+note(10,-150,'#f59e1b')}),'hi');

/* ---- Unit 11: the shop clerk ---- */
add('dependienta',()=>person({skin:SKIN[1],style:'pony',hair:HAIR.br,top:'#fffaf0',skirt:'#7a5cc7',bot:SKIN[1],arms:[[-27,-52],[30,-84]],
  x:`<path d="M-21 -88 l21 10 l21 -10" fill="none" stroke="#7a5cc7" stroke-width="3"/><path d="M30 -84 q8 -2 14 -10" fill="none" stroke-width="2"/><g transform="translate(46 -96)"><path d="M0 -10 L-14 6 H14 Z" fill="none" stroke-width="2.4"/><circle cy="-12" r="2.6" fill="none" stroke-width="2"/></g>
  <rect x="-10" y="-76" width="14" height="8" rx="2" fill="#fff" stroke-width="1.6"/>`}),'hi');

/* ---- Unit 12: at the fonda ---- */
add('mesera',()=>person({skin:SKIN[2],style:'braids',hair:HAIR.bk,top:'#ef6f9a',skirt:'#2fa5a0',bot:SKIN[2],apron:'#fffaf0',arms:[[-30,-74],[30,-70]],
  x:`<rect x="-44" y="-92" width="22" height="28" rx="2" fill="#fff" stroke-width="2"/><path d="M-40 -84 h14 M-40 -78 h14 M-40 -72 h10" stroke-width="1.4"/><path d="M30 -70 l10 -18" stroke="#ffd54d" stroke-width="4"/>`}),'hi');
const tableTop = `<path d="M-56 -44 h112 v8 h-112z" fill="#c99a6b"/><path d="M-46 -36 v36 M46 -36 v36" stroke-width="5"/>`;
add('comer',()=>tableTop+`<g transform="translate(0 0)">${person({k:.8,skin:SKIN[1],style:'curly',hair:HAIR.dk,top:'#ffd54d',bot:'#5b6b8a',arms:[[-20,-58],[22,-80]]})}</g>`
  +`<path d="M-34 -48 h52 q-4 10 -26 10 q-22 0 -26 -10z" fill="#e9eef2"/><path d="M-26 -50 q8 -14 18 -4 q8 -10 14 4" fill="#f59e1b" stroke-width="2"/>`
  +`<path d="M18 -78 l6 -12" stroke="#cfd5dc" stroke-width="3"/><path d="M14 -92 q8 -6 14 2" fill="#e5484d" stroke-width="1.6"/>`,'std');
add('beber',()=>person({skin:SKIN[0],style:'long',hair:HAIR.au,top:'#9fc6ec',bot:'#4f6d9a',arms:[[-26,-52],[14,-104]],
  x:`<path d="M10 -100 l16 -24 l10 6 l-12 26 z" fill="#d6efff" stroke-width="2.4"/><path d="M14 -104 l16 -16" stroke="#f59e1b" stroke-width="4"/>${sparkle(42,-130,'#9fc6ec',.7)}`}),'hi');

/* ---- Unit 14: doing words at home ---- */
add('cocinar',()=>person({k:.92,skin:SKIN[1],style:'short',hair:HAIR.dk,top:'#fffaf0',bot:'#5b6b8a',apron:'#ef6f9a',arms:[[-20,-58],[22,-70]],
    hat:`<path d="M-18 -124 q-12 -22 6 -24 q6 -14 12 0 q18 2 6 24 z" fill="#fff" stroke-width="2.4"/>`})
  +`<rect x="-54" y="-46" width="108" height="46" fill="#e9eef2"/><path d="M-54 -46 h108" stroke-width="4"/><circle cx="-28" cy="-24" r="5" fill="#5b4636"/><circle cx="28" cy="-24" r="5" fill="#5b4636"/>
  <path d="M-38 -48 q-8 -2 -6 -12 h40 q2 10 -6 12z" fill="#8a5534"/><path d="M-46 -60 h44" stroke-width="3"/><path d="M-10 -52 q-4 -6 0 -6" fill="none"/><path d="M18 -66 l-26 4" stroke="#c99a6b" stroke-width="4"/>
  <path d="M-30 -70 q-4 -8 2 -14 M-16 -72 q-4 -8 2 -14" fill="none" stroke="#c9b9a6" stroke-width="2.4"/>`,'std');
add('limpiar',()=>person({skin:SKIN[3],style:'bun',hair:HAIR.bk,top:'#2fa5a0',bot:'#5b4636',apron:'#ffd54d',arms:[[-22,-70],[38,-110]],
  x:`<rect x="34" y="-122" width="18" height="14" rx="3" fill="#ffd54d" stroke-width="2"/>${sparkle(56,-140)}${sparkle(40,-150,'#ffe27a',.6)}<path d="M-26 -70 l-6 -10 h12 l-2 -10 h10 v24 h-14z" fill="#9fc6ec" stroke-width="2"/>`}),'hi');
add('dormir',()=>`<path d="M-62 -6 h124 v-28 h-124z" fill="#c99a6b"/><path d="M-62 -30 q62 -24 124 0 v8 h-124z" fill="#9fc6ec"/><path d="M-50 -26 q50 -18 100 0" fill="none" stroke="#fff" stroke-width="2"/>`
  +`<ellipse cx="-38" cy="-38" rx="20" ry="10" fill="#fff"/><circle cx="-36" cy="-48" r="14" fill="${SKIN[1]}"/>${sleepy(-36,-48,5)}<path d="M-50 -54 q8 -16 24 -6" fill="${HAIR.dk}" stroke-width="2"/>`
  +`<text x="-10" y="-70" font-size="16" font-weight="800" fill="${L}" stroke="none">z</text><text x="4" y="-86" font-size="12" font-weight="800" fill="${L}" stroke="none">z</text><text x="14" y="-98" font-size="9" font-weight="800" fill="${L}" stroke="none">z</text>`,'low');

/* ---- Unit 15: at the doctor's ---- */
add('doctora',()=>person({skin:SKIN[1],style:'long',hair:HAIR.dk,top:'#fffaf0',bot:'#4f6d9a',specs:true,arms:[[-27,-52],[26,-60]],
  x:`<path d="M-21 -88 L-21 -40 M21 -88 L21 -40" fill="none" stroke-width="2"/><path d="M-8 -90 q-4 24 8 28 q12 -4 8 -28" fill="none" stroke="#5b6b8a" stroke-width="3"/><circle cx="0" cy="-60" r="5" fill="#cfd5dc" stroke-width="2"/>
  <rect x="22" y="-70" width="18" height="24" rx="2" fill="#c99a6b" stroke-width="2"/><rect x="25" y="-66" width="12" height="16" fill="#fff" stroke-width="1.4"/>`}),'hi');
add('enfermero',()=>person({skin:SKIN[2],style:'short',hair:HAIR.bk,top:'#7fc0e4',bot:'#7fc0e4',arms:[[-27,-52],[26,-52]],
  hat:`<path d="M-16 -124 h32 l-4 -12 h-24 z" fill="#fff" stroke-width="2.4"/><path d="M-3 -132 h6 M0 -135 v6" stroke="#e5484d" stroke-width="2.4"/>`,x:`<path d="M-8 -78 h6 M-5 -81 v6" stroke="#fff" stroke-width="2.4"/>`}),'hi');

/* ---- Unit 16: people of the calle ---- */
add('cartero',()=>person({skin:SKIN[2],style:'short',top:'#e9c35a',bot:'#5b4636',stache:true,hat:capHat('#5b4636'),arms:[[-27,-52],[30,-58]],
  x:`<path d="M-20 -88 L22 -46" stroke="#8a5534" stroke-width="4"/><rect x="10" y="-66" width="34" height="28" rx="4" fill="#8a5534"/><rect x="16" y="-74" width="20" height="12" fill="#fff" stroke-width="2" transform="rotate(-8 26 -68)"/>`}),'hi');
add('policia',()=>person({skin:SKIN[1],style:'bun',hair:HAIR.dk,top:'#3a5a8c',bot:'#2c3e5c',arms:[[-27,-52],[34,-96]],
  hat:`<path d="M-20 -118 Q-20 -138 0 -138 Q20 -138 20 -118 Z" fill="#2c3e5c"/><path d="M-24 -118 h48 v5 h-48z" fill="#1d2a40"/><circle cx="0" cy="-128" r="4" fill="#e9c35a" stroke-width="1.6"/>`,
  x:`<path d="M8 -80 l4 4 l4 -4 l-4 8z" fill="#e9c35a" stroke-width="1.4"/><path d="M38 -100 l10 -6" stroke-width="3"/>`}),'hi');
add('mariachi',()=>person({skin:SKIN[2],style:'short',hair:HAIR.bk,top:'#2a201b',bot:'#2a201b',stache:true,arms:[[-30,-66],[24,-60]],
  hat:`<ellipse cx="0" cy="-120" rx="44" ry="9" fill="#2a201b"/><path d="M-16 -120 Q-16 -150 0 -150 Q16 -150 16 -120 Z" fill="#2a201b"/><path d="M-40 -118 q40 10 80 0" fill="none" stroke="#e9c35a" stroke-width="2.4"/><path d="M-14 -126 h28" stroke="#e9c35a" stroke-width="2"/>`,
  x:`<path d="M-20 -88 v40 M20 -88 v40" stroke="#e9c35a" stroke-width="2" stroke-dasharray="3 3"/><path d="M-12 -86 l12 6 l12 -6" fill="none" stroke="#e5484d" stroke-width="4"/>
  <g transform="translate(-6 -60) rotate(-30)"><path d="M-26 0 q0 -16 14 -14 q8 -10 18 0 q14 -2 14 14 q0 16 -14 14 q-8 10 -18 0 q-14 2 -14 -14z" fill="#c98a55"/><circle cx="0" cy="0" r="5" fill="#3b2b22"/><path d="M26 0 h34" stroke-width="5"/><path d="M58 -4 v8" stroke-width="4"/></g>`}),'hi');
add('elotero',()=>`<g transform="translate(-30 0)">${person({k:.9,skin:SKIN[2],style:'short',top:'#fffaf0',bot:'#5b6b8a',stache:true,hat:strawHat(-122,'#e8c77a'),arms:[[22,-60],[30,-58]]})}</g>`
  +`<rect x="2" y="-70" width="60" height="44" rx="4" fill="#e9eef2"/><path d="M2 -70 h60" stroke-width="4"/><circle cx="14" cy="-12" r="10" fill="#5b4636"/><circle cx="50" cy="-12" r="10" fill="#5b4636"/><path d="M2 -26 h60" stroke-width="3"/>`
  +R(3,i=>`<g transform="translate(${16+i*16} -78) rotate(${-10+i*10})"><ellipse rx="5" ry="13" fill="#ffd54d" stroke-width="2"/><path d="M-5 6 q-6 6 -2 14 M5 6 q6 6 2 14" fill="#8cc47c" stroke-width="2"/></g>`)
  +`<path d="M2 -70 v-40 h60 v40" fill="none" stroke-width="3"/><path d="M-4 -114 h72 l-6 10 h-60z" fill="#ef6f9a"/>`,'hi');
