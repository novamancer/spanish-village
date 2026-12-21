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
