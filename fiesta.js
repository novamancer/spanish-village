'use strict';
/* ============ MUSIC, ART AND HUMOR (build 4) ============
   Lia, Dec 21: Spanish is full of music, art and humor, and the game should show it, livelier than the quieter
   Japanese Village. So: little marimba tunes when words arrive and mend, music from the musical things when tapped,
   notes floating over them, neighbors who dance, papel picado over the plaza, jokes from the neighbors and dichos.
   All sound is made here with WebAudio (no files), and Settings can turn it off (S.mute). */
let AC = null;
function actx(){
  if(S && S.mute) return null;
  if(!AC){ const C=window.AudioContext||window.webkitAudioContext; if(!C) return null; try{ AC=new C(); }catch(e){ return null; } }
  if(AC.state==='suspended') AC.resume();
  return AC;
}
const hz = n => 440*Math.pow(2,(n-69)/12);            // MIDI note number to frequency
const NOTE = s => { const m=s.match(/^([A-G])(#?)(\d)$/); return 12*(+m[3]+1)+{C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]?1:0); };
function tone(f,t,d,type='sine',v=.16,glide){
  const a=actx(); if(!a) return; const t0=a.currentTime+t, o=a.createOscillator(), g=a.createGain();
  o.type=type; o.frequency.setValueAtTime(f,t0); if(glide) o.frequency.exponentialRampToValueAtTime(glide,t0+d);
  g.gain.setValueAtTime(0.0001,t0); g.gain.exponentialRampToValueAtTime(v,t0+.012); g.gain.exponentialRampToValueAtTime(.0005,t0+d);
  o.connect(g); g.connect(a.destination); o.start(t0); o.stop(t0+d+.05);
}
// a marimba bar: a warm sine with a quick bright overtone
const mar = (n,t,v=.17) => { const f=hz(typeof n==='string'?NOTE(n):n); tone(f,t,.45,'sine',v); tone(f*4,t,.07,'sine',v*.25); };
function scrape(t,d=.12,v=.09){ // a güiro scrape: filtered noise in little ridges
  const a=actx(); if(!a) return; const t0=a.currentTime+t, len=Math.ceil(a.sampleRate*d), buf=a.createBuffer(1,len,a.sampleRate), x=buf.getChannelData(0);
  for(let i=0;i<len;i++) x[i]=(Math.random()*2-1)*(.5+.5*Math.sin(i/a.sampleRate*2*Math.PI*90));
  const s=a.createBufferSource(), bp=a.createBiquadFilter(), g=a.createGain(); bp.type='bandpass'; bp.frequency.value=3200; bp.Q.value=1.2;
  g.gain.setValueAtTime(v,t0); g.gain.exponentialRampToValueAtTime(.001,t0+d); s.buffer=buf; s.connect(bp); bp.connect(g); g.connect(a.destination); s.start(t0);
}
const seq = (notes,step,f=mar,t0=0) => notes.forEach((n,i)=>{ if(n) f(n,t0+i*step); });
const TUNES = {
  arrive:()=>seq(['G4','C5','E5','G5',null,'E5','G5'],.09),
  mend:()=>seq(['E5','G5','C6'],.08),
  coin:()=>{ tone(hz(NOTE('B5')),0,.08,'square',.05); tone(hz(NOTE('E6')),.08,.25,'square',.05); },
  // the kiosko and the trajinera: a marimba waltz in three
  marimba:()=>{ const bars=[['C4','E5','G5'],['G3','D5','F5'],['G3','B4','F5'],['C4','E5','C6']];
    bars.forEach((b,k)=>{ mar(b[0],k*.75,.14); mar(b[1],k*.75+.25); mar(b[2],k*.75+.5); mar(b[1],k*.75+.5,.08); }); },
  // a mariachi fanfare: trumpets in thirds over a guitarrón
  mariachi:()=>{ const tr=(n,t,d)=>{ tone(hz(NOTE(n)),t,d,'sawtooth',.045); tone(hz(NOTE(n))*1.003,t,d,'square',.02); };
    [['G4','B4',0,.18],['G4','B4',.2,.18],['A4','C5',.4,.18],['B4','D5',.6,.5],['D5','F5',1.15,.18],['C5','E5',1.35,.18],['A4','C5',1.55,.18],['G4','B4',1.75,.6]]
      .forEach(([a,b,t,d])=>{ tr(a,t,d); tr(b,t,d); });
    [0,.6,1.15,1.75].forEach((t,i)=>tone(hz(NOTE(['G2','D2','F2','G2'][i])),t,.4,'triangle',.12)); },
  guitarra:()=>{ const strum=(ch,t)=>ch.forEach((n,i)=>tone(hz(NOTE(n)),t+i*.022,.9,'triangle',.07));
    strum(['E3','B3','E4','G#4','B4','E5'],0); strum(['E3','B3','E4','G#4','B4','E5'],.45); strum(['A3','E4','A4','C#5','E5'],.9); strum(['B3','F#4','B4','D#5'],1.35); strum(['E3','B3','E4','G#4','B4','E5'],1.8); },
  // a cumbia beat: the güiro's long-short-short, a bass on one, marimba on the off-beats
  cumbia:()=>{ for(let bar=0;bar<2;bar++){ const t=bar*1.2; scrape(t,.25); scrape(t+.3,.1); scrape(t+.45,.1); scrape(t+.6,.25); scrape(t+.9,.1); scrape(t+1.05,.1);
    tone(hz(NOTE(bar?'G2':'C3')),t,.3,'triangle',.16); tone(hz(NOTE(bar?'D3':'G2')),t+.6,.3,'triangle',.14);
    mar(bar?'B4':'C5',t+.3,.1); mar(bar?'D5':'E5',t+.9,.1); } },
  canto:()=>seq(['C5','D5','E5','G5','E5','D5','C5'],.18,(n,t)=>{ tone(hz(NOTE(n)),t,.3,'sine',.12); tone(hz(NOTE(n))*2,t,.3,'sine',.02); }),
  pajaro:()=>[0,.18,.32].forEach(t=>tone(2600,t,.1,'sine',.06,3800)),
  colibri:()=>{ for(let i=0;i<10;i++) tone(180+i%2*40,i*.03,.03,'square',.015); tone(3000,.35,.08,'sine',.05,4200); },
  fuegos:()=>{ [0,.5,.9].forEach(t=>{ tone(900,t,.35,'sine',.05,2400); scrape(t+.38,.35,.14); }); },
  pinata:()=>{ tone(260,0,.25,'sawtooth',.05,520); tone(260,.3,.5,'sawtooth',.05,660); },
};
// which things make music when you tap them
const MUSIC_OF = {plaza:'marimba', trajinera:'marimba', mariachi:'mariachi', guitarra:'guitarra', bailar:'cumbia', fiesta:'cumbia',
  cantar:'canto', pajaro:'pajaro', colibri:'colibri', fuegos:'fuegos', pinata:'pinata'};
function play(name){ try{ TUNES[name]&&TUNES[name](); }catch(e){} }
// notes float up over the musical things in the village
function notesSVG(id){
  if(!MUSIC_OF[id] || id==='fuegos' || id==='pinata' || id==='colibri') return '';
  const cs=['#ef6f9a','#7a5cc7','#f59e1b','#2fa5a0'];
  return `<g class="notes" aria-hidden="true">${[0,1,2].map(i=>`<g class="note-f" style="animation-delay:${-(i*1.3+(id.length%3)*.4)}s"><g transform="translate(${-36+i*36} -150) scale(1.8)">${note(0,0,cs[(i+id.length)%4])}</g></g>`).join('')}</g>`;
}
// the neighbors who dance (people and animals with legs; the doctor and teacher keep their dignity)
const DANCERS = new Set(['mujer','hombre','nina','nino','amigo','amiga','hola','adios','buenosdias','gracias','porfavor','denada','jugar','correr','bailar','cantar',
  'mama','papa','hermana','hermano','abuela','abuelo','tia','tio','prima','primo','mariachi','elotero','cartero','mesera','vendedora','dependienta','perro']);
const danceStyle = id => `animation-delay:${-((id.charCodeAt(0)*7+id.length*13)%9)/10}s`;

/* ---- Humor: neighbors tell classic Mexican kids' jokes, and mending sometimes ends with a dicho ---- */
const CHISTES = [
  ['¿Qué le dijo un pez a otro pez?','¡Nada!','<b>Nada</b> means "nothing", and it also means "it swims".'],
  ['¿Qué le dijo el cero al ocho?','¡Qué bonito cinturón!','"What a nice belt!" Look at an 8: it\'s a 0 with a belt.'],
  ['¿Qué le dijo una uva verde a una uva morada?','¡Respira, respira!','"Breathe, breathe!" A purple grape looks like it\'s holding its breath.'],
  ['¿Qué hace una abeja en el gimnasio?','¡Zumba!','<b>Zumba</b> means "it buzzes", and Zumba is the dance class.'],
  ['¿Cuál es el café más peligroso del mundo?','¡El ex-preso!','<b>Ex-preso</b> sounds like espresso, and means "ex-prisoner".'],
  ['¿Qué le dijo una pared a otra pared?','Nos vemos en la esquina.','"See you at the corner." Walls do meet at corners.'],
  ['¿Qué le dijo el jitomate a la cebolla?','¡No me hagas llorar!','"Don\'t make me cry!" Onions make everyone cry.'],
  ['¿Por qué el libro de matemáticas está triste?','Porque tiene muchos problemas.','"Because it has lots of problems." Math problems, that is.'],
  ['¿Cómo se dice pañuelo en japonés?','Saka-moko.','A playground joke: <b>saca moco</b> sounds Japanese and means "pulls out snot". A tissue!'],
  ['¿Qué le dijo un jaguar a otro jaguar?','Jaguar you?','Say <b>jaguar</b> the Spanish way: "ha-guar you?" How are you?'],
  ['Había una vez un perro que se llamaba Pegamento.','Se cayó y se pegó.','The dog was called Glue. <b>Se pegó</b> means "he hurt himself", and also "he stuck".'],
  ['¿Qué le dijo la luna al sol?','¡Tan grande y no te dejan salir de noche!','"So big, and they don\'t let you out at night!"'],
  ['¿Qué le dijo un semáforo a otro?','No me mires, que me estoy cambiando.','"Don\'t look, I\'m changing!" <b>Cambiarse</b> means changing color, and changing clothes.'],
  ['¿Qué le dijo el café al azúcar?','Sin ti, mi vida es amarga.','"Without you, my life is bitter."'],
];
const DICHOS = [
  ['Al mal tiempo, buena cara.','In bad weather, a good face: keep smiling.'],
  ['Poco a poco se anda lejos.','Little by little, you go far.'],
  ['Echando a perder se aprende.','You learn by messing up.'],
  ['Más vale tarde que nunca.','Better late than never.'],
  ['El que es perico, dondequiera es verde.','A parrot is green wherever it goes: talent shows anywhere.'],
  ['De tal palo, tal astilla.','Like the stick, like the splinter: like father, like son.'],
  ['Barriga llena, corazón contento.','Full belly, happy heart.'],
  ['No hay mal que por bien no venga.','Every cloud has a silver lining.'],
  ['Camarón que se duerme se lo lleva la corriente.','The shrimp that falls asleep gets carried off by the current.'],
  ['A darle, que es mole de olla.','Let\'s get to it, it\'s mole de olla: let\'s go!'],
];
const JOKERS = new Set(['mujer','hombre','nina','nino','amigo','amiga','hola','adios','buenosdias','gracias','porfavor','denada','perdon','jugar','cantar',
  'mama','papa','hermana','hermano','abuela','abuelo','tia','tio','prima','primo','mariachi','elotero','cartero','mesera','vendedora','dependienta','policia','maestra','estudiante']);
function tellJoke(id){
  const [q,a,why]=CHISTES[Math.floor(Math.random()*CHISTES.length)];
  openSheet(`<div class="ctop"><span class="step">Un chiste</span>${closeBtn}</div>
    <div style="display:flex;align-items:center;gap:10px"><svg viewBox="-75 -165 150 170" style="width:84px;flex:none"><g class="art">${ART[id]()}</g></svg>
      <div style="flex:1;display:grid;gap:6px"><div class="note" style="text-align:left">Te cuento un chiste… (Let me tell you a joke)</div>
      <button class="hear" data-say="${q}" lang="es" style="font-size:17px;justify-content:flex-start;text-align:left">${q}</button></div></div>
    <div id="punch" class="prompt" style="min-height:2.4em"></div><div class="note" id="note"></div>
    <button class="big go" id="reveal">¿Qué? (What?)</button>`,false);
  speak(q);
  $('reveal').onclick=()=>{ $('punch').innerHTML=`<span lang="es">${a}</span>`; speak(a); setTimeout(()=>{ play('pinata'); },900);
    setNote(why); $('reveal').textContent='¡Jajaja! Another one'; $('reveal').onclick=()=>tellJoke(id); };
}
const dichoLine = () => { const [es,en]=DICHOS[Math.floor(Math.random()*DICHOS.length)]; return `<br><small lang="es"><i>${es}</i></small><br><small style="font-weight:600">${en}</small>`; };

/* ---- Art: papel picado over the plaza, bugambilia on the walls ---- */
function plazaGarlands(){
  if(!learned('plaza')) return '';
  const cs=['#ef6f9a','#f59e1b','#2fa5a0','#ffd54d','#9b7ad6','#7cc48a','#e5484d'];
  const line=(x0,x1,y,sag,off)=>{ let h=`<path d="M${x0} ${y} Q${(x0+x1)/2} ${y+sag*2} ${x1} ${y}" fill="none" stroke="${L}" stroke-width="2"/>`;
    const n=Math.floor((x1-x0)/40); for(let i=0;i<n;i++){ const tt=(i+.5)/n, x=x0+(x1-x0)*tt, yy=y+sag*4*tt*(1-tt);
      h+=`<g class="p-flag" style="animation-delay:${-(i%5)*.6}s"><path d="M${x-15} ${yy} h30 v30 l-4 4 l-4 -4 l-4 4 l-3 -4 l-4 4 l-4 -4 l-4 4 l-3 -4 Z" fill="${cs[(i+off)%7]}" stroke="${L}" stroke-width="1.6"/><path d="M${x} ${yy+8} l5 6 l-5 6 l-5 -6z M${x-8} ${yy+22} h4 M${x+4} ${yy+22} h4" fill="#fffaf0" stroke="none"/></g>`; }
    return h; };
  return `<path d="M470 400 V110 M1215 400 V110" stroke="${L}" stroke-width="7"/><path d="M470 400 V110 M1215 400 V110" stroke="#c98a55" stroke-width="3"/>`
    + line(470,1215,116,30,0) + line(470,1215,150,22,3);
}
function bugambilia(x,y,k=1){ return `<g transform="translate(${x} ${y}) scale(${k})" stroke="${L}" stroke-width="2.4">${[[-30,-10],[-10,-26],[14,-18],[30,-4],[0,-6],[-20,6],[20,8]].map(([a,b],i)=>`<circle cx="${a}" cy="${b}" r="${14-(i%3)*2}" fill="${i%2?'#d94f9a':'#ef5fa0'}"/>`).join('')}${[[-14,-12],[10,-8],[24,2]].map(([a,b])=>`<path d="M${a} ${b} q6 -8 12 0 q-6 8 -12 0z" fill="#5fae5a" stroke-width="1.6"/>`).join('')}</g>`; }

/* ============ LA MÚSICA (build 4.1) ============
   Lia, Dec 21: instruments are part of the curriculum. A unit of music words at la casa de la cultura, each
   instrument with its own picture and its own sound. */
add('cultura',()=>bldg({wall:'#f6c3d6',trim:'#7a5cc7',roof:'tile',door:'#7a5cc7',win:'#fff3c4',sign:sgn(`<path d="M-6 6 v-16 l14 -4 v14" fill="none" stroke-width="2"/><ellipse cx="-9" cy="6" rx="4" ry="3" fill="#7a5cc7" stroke-width="1.6"/><ellipse cx="5" cy="2" rx="4" ry="3" fill="#7a5cc7" stroke-width="1.6"/>`,-95),
  x:`${[-40,40].map(x=>`<g transform="translate(${x} -96)">${note(0,0,'#ef6f9a')}</g>`).join('')}`}),'bldg');
add('musica',()=>`<rect x="-64" y="-140" width="128" height="120" rx="8" fill="#fffaf0"/>${R(5,i=>`<path d="M-54 ${-120+i*12} h108" stroke-width="1.6"/>`)}
  <path d="M-48 -106 c-4 10 6 22 0 34 c-8 8 -14 -4 -6 -8" fill="none" stroke-width="3"/>${[[-20,-84,'#ef6f9a'],[4,-96,'#2fa5a0'],[28,-78,'#f59e1b']].map(([x,y,c])=>`<g transform="translate(${x} ${y}) scale(1.4)">${note(0,0,c)}</g>`).join('')}
  ${sparkle(50,-130)}${sparkle(-56,-40,'#ffe27a',.7)}`,'hi');
add('violin',()=>`<g transform="rotate(-20 0 -70)"><path d="M-22 -40 q-14 -16 0 -30 q-10 -14 6 -26 q16 -6 16 4 q0 -10 16 -4 q16 12 6 26 q14 14 0 30 q-8 26 -22 26 q-14 0 -22 -26z" fill="#c9682a"/>
  <path d="M-8 -64 q-4 6 0 12 M8 -64 q4 6 0 12" fill="none" stroke-width="2.4"/><path d="M-3 -100 V-150 h6 V-100" fill="#3b2b22"/><path d="M-5 -160 q5 -10 10 0 v10 h-10z" fill="#8a4a2a"/><rect x="-8" y="-40" width="16" height="6" rx="2" fill="#3b2b22"/>
  <path d="M-1 -150 V-36 M1 -150 V-36" stroke="#fff" stroke-width=".8"/></g><path d="M-60 -20 L50 -130" stroke="#8a5534" stroke-width="3"/><path d="M-58 -24 L48 -130" stroke="#fffaf0" stroke-width="1.2"/>`,'hi');
add('trompeta',()=>`<path d="M-60 -70 h80 q10 0 14 -10 l26 -24 v60 l-26 -22 q-4 -6 -14 -6 h-80 z" fill="#f2c94c"/><ellipse cx="60" cy="-74" rx="8" ry="30" fill="#e9b23a"/>
  <path d="M-30 -60 q0 22 22 22 h20 q16 0 16 -16 v-4" fill="none" stroke="${L}" stroke-width="8"/><path d="M-30 -60 q0 22 22 22 h20 q16 0 16 -16 v-4" fill="none" stroke="#f2c94c" stroke-width="4"/>
  ${[-26,-12,2].map(x=>`<rect x="${x}" y="-92" width="8" height="18" rx="2" fill="#e9b23a"/><circle cx="${x+4}" cy="-96" r="5" fill="#fff3c4"/>`).join('')}<rect x="-70" y="-76" width="12" height="12" rx="3" fill="#cfd5dc"/>${sparkle(74,-118)}`,'hi');
add('flauta',()=>`<g transform="rotate(-25 0 -70)"><rect x="-80" y="-78" width="160" height="16" rx="8" fill="#c98a55"/>${R(6,i=>`<circle cx="${-30+i*16}" cy="-70" r="3.4" fill="#3b2b22" stroke="none"/>`)}<ellipse cx="-62" cy="-70" rx="5" ry="3.4" fill="#3b2b22" stroke="none"/>
  <path d="M-80 -78 v16 M80 -78 v16" stroke-width="3"/><path d="M-40 -78 h6 M30 -78 h6" stroke="#ef6f9a" stroke-width="4"/></g>${note(50,-120,'#2fa5a0')}`,'hi');
add('cancion',()=>`<g transform="rotate(-4 0 -80)"><path d="M-50 -150 h100 v136 h-100 z" fill="#fff"/>${[0,1,2].map(k=>R(5,i=>`<path d="M-40 ${-136+k*40+i*5} h80" stroke-width="1"/>`)).join('')}
  ${[[-28,-128],[-8,-124],[14,-132],[32,-126],[-24,-86],[0,-92],[24,-84],[-14,-48],[14,-52]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4" ry="3" fill="${L}" stroke="none"/><path d="M${x+4} ${y} v-14" stroke-width="1.6"/>`).join('')}
  <path d="M-46 -142 c-4 6 4 14 0 22" fill="none" stroke-width="2"/></g>${heart(44,-150,.7)}`,'hi');
add('marimba',()=>`<path d="M-70 0 L-60 -60 M70 0 L60 -60 M-60 -40 H60" stroke="${L}" stroke-width="6"/><path d="M-70 0 L-60 -60 M70 0 L60 -60" stroke="#8a5534" stroke-width="2.5"/>
  ${R(10,i=>`<rect x="${-64+i*13}" y="${-82+i*1.2}" width="11" height="${30-i*1.6}" rx="2" fill="${i%2?'#c98a55':'#b8743a'}" stroke-width="2"/><path d="M${-58.5+i*13} ${-52+i} v${22-i*1.6}" stroke="${L}" stroke-width="5"/><path d="M${-58.5+i*13} ${-52+i} v${22-i*1.6}" stroke="#d9a45b" stroke-width="2"/>`)}
  <path d="M-68 -84 h136" stroke="#2fa5a0" stroke-width="3"/><g transform="translate(-30 -100) rotate(-30)"><path d="M0 0 v-30" stroke-width="3"/><circle cy="-34" r="6" fill="#ef6f9a"/></g><g transform="translate(20 -104) rotate(25)"><path d="M0 0 v-30" stroke-width="3"/><circle cy="-34" r="6" fill="#ef6f9a"/></g>`,'std');
add('piano',()=>`<rect x="-70" y="-130" width="140" height="100" rx="6" fill="#3a302b"/><rect x="-74" y="-60" width="148" height="12" fill="#5b5049"/><rect x="-66" y="-60" width="132" height="12" fill="#fff"/>
  ${R(12,i=>`<path d="M${-55+i*11} -60 v12" stroke-width="1.4"/>`)}${[0,1,3,4,5,7,8,10].map(i=>`<rect x="${-63+i*11}" y="-60" width="6" height="7" fill="#3a302b" stroke-width="1"/>`).join('')}
  <path d="M-62 -48 v48 M62 -48 v48" stroke-width="6"/><rect x="-30" y="-120" width="60" height="36" rx="3" fill="#fff" stroke-width="2"/><path d="M-22 -110 h44 M-22 -102 h44 M-22 -94 h44" stroke-width="1"/><path d="M-8 -6 h16" stroke="#e9c35a" stroke-width="4"/>`,'std');
add('guitarron',()=>`<path d="M-50 -40 q0 -56 50 -56 q50 0 50 56 q0 40 -50 40 q-50 0 -50 -40z" fill="#c9682a"/><circle cx="0" cy="-50" r="12" fill="#3b2b22"/>
  <path d="M-6 -94 V-150 h12 V-94" fill="#3b2b22"/><path d="M-10 -150 h20 v-14 h-20z" fill="#8a4a2a"/><path d="M-24 -18 h48" stroke-width="4"/><path d="M-3 -150 V-18 M3 -150 V-18" stroke="#fff" stroke-width="1"/>
  <path d="M-50 -40 q50 20 100 0" fill="none" stroke="#e9c35a" stroke-width="2"/>`,'std');
add('tambor',()=>`<path d="M-44 -86 v66 q44 18 88 0 v-66" fill="#e5484d"/><ellipse cx="0" cy="-86" rx="44" ry="12" fill="#fff3dc"/><path d="M-44 -82 l22 56 l22 -60 l22 60 l22 -56" fill="none" stroke="#ffd54d" stroke-width="3"/>
  <path d="M-44 -22 q44 18 88 0" fill="none" stroke-width="4"/><g transform="translate(-20 -110) rotate(-30)"><path d="M0 0 v-34" stroke="#c98a55" stroke-width="5"/><circle cy="-36" r="5" fill="#fff3dc"/></g><g transform="translate(22 -108) rotate(35)"><path d="M0 0 v-34" stroke="#c98a55" stroke-width="5"/><circle cy="-36" r="5" fill="#fff3dc"/></g>`,'std');
add('acordeon',()=>`<rect x="-66" y="-120" width="34" height="100" rx="6" fill="#e5484d"/><rect x="32" y="-120" width="34" height="100" rx="6" fill="#e5484d"/>
  ${R(3,r=>R(4,c=>`<rect x="${-62+c*7}" y="${-110+r*28}" width="5" height="22" rx="1" fill="#fff" stroke-width="1"/>`))}${R(4,r=>R(3,c=>`<circle cx="${40+c*9}" cy="${-106+r*22}" r="3" fill="#fff" stroke-width="1.2"/>`))}
  <path d="M-32 -116 ${R(8,i=>`L${-32+(i+.5)*8} ${i%2?-116:-112}`)} L32 -116 L32 -24 ${R(8,i=>`L${32-(i+.5)*8} ${i%2?-24:-28}`)} L-32 -24 Z" fill="#fffaf0"/>${R(8,i=>`<path d="M${-28+i*8} -114 v88" stroke-width="1.4"/>`)}`,'std');
add('tocar',()=>person({skin:SKIN[2],style:'short',hair:HAIR.bk,top:'#fffaf0',bot:'#fffaf0',hat:strawHat(),arms:[[-24,-66],[22,-60]],
  x:`<path d="M-40 -96 q-12 0 -14 10" fill="none" stroke="#e5484d" stroke-width="4"/><g transform="translate(0 -64) rotate(-20)"><path d="M-20 0 q0 -14 12 -14 q6 -8 14 0 q12 0 12 14 q0 14 -12 14 q-8 8 -14 0 q-12 0 -12 -14z" fill="#d9a45b"/><circle cx="0" cy="0" r="4" fill="#3b2b22"/><path d="M18 0 h40" stroke-width="5"/><path d="M56 -4 v8" stroke-width="4"/></g>${note(40,-130,'#ef6f9a')}`}),'hi');
add('maracas',()=>[[-20,-20],[22,20]].map(([x,r])=>`<g transform="translate(${x} 0) rotate(${r} 0 -40)"><path d="M0 -40 v38" stroke="${L}" stroke-width="9"/><path d="M0 -40 v38" stroke="#c98a55" stroke-width="4"/><ellipse cx="0" cy="-62" rx="18" ry="24" fill="${r<0?'#ef6f9a':'#2fa5a0'}"/>
  <path d="M-16 -66 q16 8 32 0 M-14 -54 q14 8 28 0" fill="none" stroke="#ffd54d" stroke-width="3"/><circle cx="-6" cy="-76" r="3" fill="#fff" stroke="none"/></g>`).join('')+`<path d="M-50 -100 l-8 -6 M50 -100 l8 -6 M-54 -86 h-10 M54 -86 h10" stroke="#c9b9a6" stroke-width="3"/>`,'low');
add('guiro',()=>`<g transform="rotate(-12 0 -50)"><path d="M-60 -50 q0 -24 60 -24 q60 0 60 24 q0 24 -60 24 q-60 0 -60 -24z" fill="#d9a45b"/>${R(11,i=>`<path d="M${-44+i*9} -72 v44" stroke="#a8702f" stroke-width="2.4"/>`)}
  <path d="M-60 -50 q-10 0 -14 -6" fill="none" stroke-width="3"/><ellipse cx="20" cy="-38" rx="8" ry="4" fill="#8a5534" stroke-width="1.6"/></g><path d="M-30 -100 l70 -16" stroke="${L}" stroke-width="6"/><path d="M-30 -100 l70 -16" stroke="#c98a55" stroke-width="3"/>`,'low');
Object.assign(TUNES,{
  trompeta:()=>[['C5',0,.15],['E5',.17,.15],['G5',.34,.15],['C6',.51,.5],['G5',1.05,.15],['C6',1.22,.6]].forEach(([n,t,d])=>{ tone(hz(NOTE(n)),t,d,'sawtooth',.05); tone(hz(NOTE(n))*1.004,t,d,'square',.02); }),
  violin:()=>[['E5',0,.4],['G5',.4,.4],['A5',.8,.3],['G5',1.1,.3],['E5',1.4,.7]].forEach(([n,t,d])=>{ const a=actx(); if(!a) return; const f=hz(NOTE(n)), t0=a.currentTime+t, o=a.createOscillator(), l=a.createOscillator(), lg=a.createGain(), g=a.createGain(), lp=a.createBiquadFilter();
    o.type='sawtooth'; o.frequency.value=f; l.frequency.value=5.5; lg.gain.value=f*.012; l.connect(lg); lg.connect(o.frequency); lp.type='lowpass'; lp.frequency.value=2600;
    g.gain.setValueAtTime(.0001,t0); g.gain.exponentialRampToValueAtTime(.06,t0+.12); g.gain.setValueAtTime(.06,t0+d-.1); g.gain.exponentialRampToValueAtTime(.0005,t0+d);
    o.connect(lp); lp.connect(g); g.connect(a.destination); o.start(t0); l.start(t0); o.stop(t0+d+.05); l.stop(t0+d+.05); }),
  flauta:()=>seq(['G5','A5','B5','D6','B5','A5','G5'],.2,(n,t)=>{ tone(hz(NOTE(n)),t,.28,'sine',.1); tone(hz(NOTE(n))*2,t,.2,'sine',.015); }),
  piano:()=>{ seq(['C4','E4','G4','C5','E5','G5','C6'],.1,(n,t)=>{ tone(hz(NOTE(n)),t,1.2,'triangle',.08); tone(hz(NOTE(n))*2,t,.4,'sine',.03); }); },
  guitarron:()=>seq(['C3',null,'G2',null,'A2',null,'E2','G2'],.25,(n,t)=>tone(hz(NOTE(n)),t,.45,'triangle',.2)),
  tambor:()=>[0,.25,.5,.62,.75,1.0].forEach((t,i)=>tone(i%3===2?160:110,t,.3,'sine',.3,45)),
  maracas:()=>{ const a=actx(); if(!a) return; [0,.15,.3,.45,.6,.75,.9,1.05].forEach((t,i)=>{ const t0=a.currentTime+t, len=Math.ceil(a.sampleRate*.08), b=a.createBuffer(1,len,a.sampleRate), x=b.getChannelData(0);
    for(let k=0;k<len;k++) x[k]=(Math.random()*2-1)*(1-k/len); const s=a.createBufferSource(), hp=a.createBiquadFilter(), g=a.createGain(); hp.type='highpass'; hp.frequency.value=5000; g.gain.value=i%2?.08:.14;
    s.buffer=b; s.connect(hp); hp.connect(g); g.connect(a.destination); s.start(t0); }); },
  guiro:()=>{ scrape(0,.4,.14); scrape(.5,.12); scrape(.66,.12); scrape(.85,.4,.14); },
  acordeon:()=>{ const ch=(ns,t)=>ns.forEach(n=>{ tone(hz(NOTE(n)),t,.22,'square',.025); tone(hz(NOTE(n))*1.006,t,.22,'square',.02); });
    [['C3',0],['G2',.5],['C3',1],['G2',1.5]].forEach(([b,t])=>{ tone(hz(NOTE(b)),t,.22,'triangle',.14); ch(['E4','G4','C5'],t+.25); }); seq(['E5','G5','E5','C5','D5','E5','C5'],.25,(n,t)=>{ tone(hz(NOTE(n)),t,.22,'square',.03); tone(hz(NOTE(n))*1.008,t,.22,'square',.025); }); },
});
Object.assign(MUSIC_OF,{musica:'marimba', marimba:'marimba', violin:'violin', trompeta:'trompeta', flauta:'flauta', cancion:'canto', piano:'piano', guitarron:'guitarron',
  tambor:'tambor', acordeon:'acordeon', tocar:'guitarra', maracas:'maracas', guiro:'guiro'});
DANCERS.add('tocar'); JOKERS.add('tocar');
SCENES.cultura = W => interior(W,{wall:'#fbe1ec', upper:'#7a5cc7', upperY:-130, band:'#f59e1b', floor:'#e8d6ad', tile:'#d8b98f',
  deco:`${signBoard(W/2,-118,'MÚSICA','#7a5cc7')}<path d="M-200 -60 Q${W/2} -20 ${W+200} -60" fill="none" stroke="${L}" stroke-width="2"/>
    ${R(Math.ceil(W/64)+4,i=>`<path d="M${-60+i*64} -52 h46 v40 l-6 6 l-6 -6 l-6 6 l-6 -6 l-5 6 l-6 -6 l-5 6 l-6 -6 Z" fill="${['#ef6f9a','#f59e1b','#2fa5a0','#ffd54d','#9b7ad6','#7cc48a'][i%6]}" stroke="${L}" stroke-width="2"/>`)}
    <path d="M${W-330} 340 v-60 h260 v60" fill="#c98a55" stroke="${L}" stroke-width="3"/><path d="M${W-340} 280 h280" stroke="${L}" stroke-width="5"/>`});
