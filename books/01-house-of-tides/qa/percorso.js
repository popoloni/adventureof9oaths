#!/usr/bin/env node
/*
 * La Casa delle Maree • Collaudo della sceneggiatura, senza dipendenze esterne.
 *
 * node qa/percorso.js
 * node qa/percorso.js Maree.swiftpm/Resources/gioco.js
 *
 * Il percorso in rotta.json contiene la soluzione. Le scelte partono da 0.
 * Una riga indica scena, punto interattivo, oggetto e risposta. Con "+" al
 * posto del punto, gli ultimi due campi indicano gli oggetti da combinare.
 * Queste prove usano il motore narrativo. Non richiedono un display.
 */
'use strict';
const solveLeaf801=require('../../../tools/solve801').unit;
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '../../../dist');
const dir = path.join(root, 'engine');
const read = f => fs.readFileSync(f, 'utf8');
const readJSON = f => JSON.parse(read(f));
const route = readJSON(path.join(__dirname, 'rotta.json'));
const parts = fs.existsSync(dir) ? fs.readdirSync(dir).filter(p => p.endsWith('.js')).sort() : [];
const bundle = process.argv[2] ? path.resolve(process.argv[2]) :
  parts.length ? null : path.join(root, 'Maree.swiftpm/Resources/gioco.js');
const source = bundle ? read(bundle) : parts.map(f => read(path.join(dir, f))).join('\n');
const code = new vm.Script(source, {filename: bundle || 'engine.js'});
const clone = obj => JSON.parse(JSON.stringify(obj));
let context = 'avvio', loads = 0, pending = 0, wrongItemTests = 0;
const canonicalScenes = [...new Set(route.map(r => r[0]))];

// Quando si collaudano i singoli sorgenti, la grafica e le intestazioni
// possono essere esterne. Nel pacchetto completo si usa tutto il contenuto.
function game() {
  const box = {};
  const g = vm.createContext({persist: text => { box.raw = text; }});
  if (!bundle) {
    for (const kind of ['cast', 'props']) g[kind] = readJSON(path.join(root, kind + '.json'));
    g.translations = {};
    g.titles = Array.from({length: 20}, (_, i) => ['Capitolo ' + i, '']);
  }
  code.runInContext(g);
  g.boot('');
  return {g, box};
}

function verifyBag(g) {
  const bag = g.S.bag;
  assert.equal(new Set(bag).size, bag.length, 'Oggetti duplicati');
  for (const item of bag) assert.ok(g.labels[item], 'Oggetto privo di etichetta • ' + item);
}
function spot(g, name) {
  const match = g.places().filter(h => h.id === name);
  assert.equal(match.length, 1, 'Punto mancante o ambiguo • ' + name);
  return match[0];
}
function inspectScene(g, stats) {
  if (g.S.walk6) {
    assert.equal(g.S.walk6.id, g.S.id, 'Escursione fuori capitolo');
    assert.equal(g.house6[g.S.walk6.where][0],g.S.room,'Luogo di ritorno errato');
  } else assert.equal(g.page().room, g.S.room);
  assert.ok(g.hint()?.trim());
  const ids = new Set();
  for (const p of g.places()) {
    assert.ok(p.title && typeof p.action === 'function', p.id);
    assert.ok(!ids.has(p.id), 'Punto ripetuto nella scena • ' + p.id);
    ids.add(p.id);
    assert.ok([p.x,p.y,p.mx,p.my,p.w,p.h,p.px,p.py].every(Number.isFinite), p.id);
    assert.ok(p.mx >= 0 && p.mx <= 1500 && p.my >= 0 && p.my <= 1000 && p.w > 0 && p.h > 0);
    if (p.actor) assert.ok(g.cast[p.actor], p.actor);
    if (p.need) assert.ok(g.labels[p.need], p.need);
    stats.points.add(g.S.id + '/' + p.id);
  }
  verifyBag(g);
  stats.rooms.add(g.S.room);
  stats.levels.add(g.S.id);
  stats.chapters.add(g.page().ch);
  for (const k of g.S.bag) stats.items.add(k);
  stats.peak = Math.max(stats.peak,g.S.bag.length);
}
function finishSpeech(g, skip = true, stats = null, checkpoint = null) {
  let n = 0;
  while (g.U.talk || g.S.leaf801) {
    if(g.S.leaf801){solveLeaf801(g);continue;}
    const d = g.U.talk;
    assert.ok(++n < 250, 'Dialogo ciclico');
    assert.ok(d.index >= 0 && d.index < d.lines.length);
    if (stats && d.index === 0) {
      ++stats.dialogues;
      stats.lines += d.lines.length;
      for (const [who, text] of d.lines) {
        assert.ok(who && text?.trim(), 'Battuta vuota');
        stats.voices.add(who);
      }
    }
    if (checkpoint) checkpoint();
    g.advance(skip);
  }
}
function select(g, index) {
  assert.ok(g.U.choices, 'Scelta mancante');
  assert.ok(Number.isInteger(index) && index >= 0 && index < g.U.choices.options.length);
  assert.ok(g.U.choices.options[index][0]?.trim(), 'Risposta priva di testo');
  g.decision(index);
}
function action(g, step, reverse = false) {
  const [id, point, obj, choice] = step;
  assert.equal(g.S.id, id, 'Scena diversa da quella attesa');
  assert.ok(!g.S.won && !g.U.talk && !g.U.choices);
  if (obj) assert.ok(g.has(obj), 'Manca in inventario • ' + obj);
  if (point === '+') {
    assert.ok(g.has(choice));
    g.combine(...(reverse ? [choice,obj] : [obj,choice]));
    assert.ok(!g.has(obj) && !g.has(choice), 'Combinazione non riuscita');
  } else {
    const h = spot(g, point);
    if (obj) assert.equal(h.need, obj, 'Oggetto errato per il punto');
    g.act(h,obj);
    assert.equal(!!g.U.choices, choice !== null, 'Numero di scelte inatteso');
  }
}

// Controllo indipendente della stringa davvero affidata a persist(). Nessun
// salto diretto di scena dopo il primo ingresso della partita principale.
function journey(verbose) {
  const {g,box} = game();
  const mirror = verbose ? game().g : null;
  const stats = {rooms:new Set(),levels:new Set(),chapters:new Set(),items:new Set(),
    voices:new Set(),points:new Set(),lines:0,dialogues:0,peak:0,choices:0};
  const alternatives = [], entries = [], first = new Map();
  let prior = '';
  function checkpoint() {
    const stored = JSON.parse(box.raw);
    assert.deepEqual(stored,clone(g.S),'Il salvataggio non rispecchia la partita');
    assert.ok(mirror.boot(box.raw),'Salvataggio rifiutato');
    assert.deepEqual(clone(mirror.S),stored,'Dati persi al caricamento');
    assert.deepEqual(clone(g.U.talk),stored.talk,'Posizione nel dialogo non salvata');
    mirror.play();
    assert.equal(mirror.U.mode,stored.won?'end':'play','Ripresa nella modalità errata');
    assert.deepEqual(clone(mirror.U.talk),stored.talk,'La ripresa ha saltato una battuta');
    assert.equal(mirror.U.light,g.U.light,'Persa la posizione della lucerna');
    assert.deepEqual(clone(mirror.S.log),stored.log,'Battute duplicate alla ripresa');
    ++loads;
  }
  const drain = () => finishSpeech(g,!verbose,stats,verbose ? checkpoint : null);
  g.U.mode = 'play';
  g.enter('sveglia');
  drain();
  for (const [i, step] of route.entries()) {
    const [id,point,obj,choice] = step;
    context = 'azione ' + (i+1) + ' • ' + JSON.stringify(step);
    inspectScene(g,stats);
    const before = box.raw;
    const key = [id,g.S.room,g.S.walk6?.where].join('/');
    if (verbose && key !== prior) entries.push([id,before]);
    if (verbose && !first.has(g.page().ch)) first.set(g.page().ch,JSON.parse(before));
    prior = key;
    if (verbose && point !== '+') {
      const wrong = g.S.bag.find(item => item !== spot(g,point).need);
      if (wrong) {
        assert.ok(mirror.boot(before));
        mirror.U.mode = 'play';
        mirror.act(spot(mirror,point),wrong);
        finishSpeech(mirror);
        assert.equal(mirror.S.id,id);
        assert.deepEqual(clone(mirror.S.flags),clone(g.S.flags));
        assert.deepEqual(clone(mirror.S.bag),clone(g.S.bag));
        ++wrongItemTests;
      }
    }
    action(g,step,!verbose);
    if (g.U.choices) {
      stats.choices++;
      if (verbose) {
        // Un'interruzione mentre si sceglie non deve consumare un oggetto.
        const old = JSON.parse(before);
        assert.ok(mirror.boot(box.raw),'Salvataggio rifiutato');
        assert.deepEqual(clone(mirror.S.bag),old.bag,'Oggetto perso durante la scelta');
        assert.deepEqual(clone(mirror.S.flags),old.flags,'Stato alterato durante la scelta');
        mirror.play();
        assert.deepEqual(clone(mirror.U.choices?.options||[]),clone(g.U.choices.options),'Scelta persa alla ripresa');
        ++pending;
        for (let j=0; j<g.U.choices.options.length; ++j) {
          if (j !== choice) alternatives.push({i,choice:j,before,light:g.U.light});
        }
      }
      select(g,choice);
    }
    assert.ok(!g.U.choices);
    drain();
    if (verbose) checkpoint();

  }
  assert.ok(g.S.won && g.U.mode === 'end','Finale non raggiunto');
  assert.deepEqual([...stats.levels],canonicalScenes);
  // A replay follows one valid route. Optional paths are explored separately.
  for (const key of canonicalScenes) assert.ok(g.S.seen[key], 'Visita non registrata: '+key);
  for (const key of Object.keys(g.S.seen)) assert.ok(g.scenes[key], 'Scena sconosciuta: '+key);
  assert.equal(stats.chapters.size,20);
  assert.equal(g.S.log.length,stats.lines + stats.chapters.size,'Cronologia incompleta');
  assert.ok(g.S.flags.padre && g.S.flags.brigid && g.S.flags.voce && g.S.flags.latino);
  assert.ok(!g.has('lettera') && !g.has('rapporto'));
  return {stats,alternatives,entries,first,finale:box.raw};
}

// Esecuzione di una sezione senza saltare i rientri nello stesso luogo.
function continueGame(g, start, end = route.length) {
  for (let i=start; i<end; ++i) {
    const step = route[i];
    action(g,step);
    if (g.U.choices) select(g,step[3]);
    finishSpeech(g);
  }
  if (end === route.length) assert.ok(g.S.won && g.U.mode === 'end');
  else assert.equal(g.S.id,route[end][0]);
}
// A different answer can change the next room, the number of turns in the
// fog or another character's response. Check it from the real pre-action
// save. The local graph below verifies recovery without prescribing a script.
function variations(alternatives) {
  const {g,box} = game(), mirror = game().g;
  for (const a of alternatives) {
    const step = route[a.i];
    context = 'variante ' + JSON.stringify(step) + ' • risposta ' + a.choice;
    assert.ok(g.boot(a.before));
    g.play();
    g.U.light = a.light;
    action(g,step);
    select(g,a.choice);
    finishSpeech(g);
    verifyBag(g);
    assert.ok(mirror.boot(box.raw));
    mirror.play();
    assert.deepEqual(clone(mirror.S),clone(g.S),'Esito alternativo perso alla ripresa');
    if (!g.S.won) {
      const ids = x => Array.from(x.places(),p=>p.id);
      assert.ok(ids(g).length,'Nessuna azione disponibile');
      assert.deepEqual(ids(mirror),ids(g),'Punti diversi dopo la ripresa');
    }
  }
}
function chapters(save,first) {
  const {g} = game();
  const starts = route.map(([id]) => g.scenes[id].ch);
  for (let ch=0; ch<20; ++ch) {
    context = 'riavvio capitolo ' + ch;
    assert.ok(g.boot(save));
    const snap = JSON.parse(g.S.memory[ch]);
    g.rewind(ch);
    if(ch===0) assert.equal(Object.keys(g.S.gesti).length,0);
    assert.equal(g.S.id,snap.id);
    // enter() takes the chapter snapshot before the introduction. Some
    // introductions record the arrival itself. Compare after hearing it.
    finishSpeech(g);
    const original = first.get(ch);
    for(const key of ['id','room','bag','flags','notes']){
      assert.deepEqual(clone(g.S[key]),original[key],'Ripresa del capitolo: '+key);
    }
    continueGame(g, starts.indexOf(ch), starts.lastIndexOf(ch)+1);
  }
}

// Per ciascuna scena si parte dall'ingresso della partita di riferimento.
// Si esplorano anche le azioni fuori ordine, i dialoghi opzionali e gli usi
// corretti degli oggetti prima che lo chiedano gli altri personaggi.
// L'equivalenza riguarda le condizioni degli enigmi. Testo letto, coordinate,
// preferenze e cronologia non cambiano la disponibilità delle azioni.
function exits(entries) {
  const {g} = game();
  let states = 0, edges = 0;
  for (const [id, initial] of entries) {
    const start = JSON.parse(initial);
    const origin = start.walk6?.where;
    context = 'raggiungibilità dell’uscita • ' + id + ' / ' + start.room;
    const queue = [], known = new Map(), parents = [], exits = new Set();
    function add() {
      // A bearing of 1 and a bearing of 2 are different puzzle states.
      // The short log of old orders and the clock of the arrival gesture
      // have no effect on available moves.
      const flags = Object.keys(g.S.flags)
        .filter(k => !['v6Trail','p14Ora'].includes(k))
        .sort().map(k=>[k,g.S.flags[k]]);
      const signature = JSON.stringify([flags, [...g.goods()].sort(), g.U.light]);
      if (known.has(signature)) return known.get(signature);
      const n = queue.length;
      assert.ok(n < 4096, 'Espansione degli stati imprevista');
      known.set(signature,n);
      parents.push(new Set());
      queue.push({snapshot:JSON.stringify({...g.S,log:[]}), light:g.U.light, signature});
      return n;
    }
    function restore(state) {
      assert.ok(g.boot(state.snapshot),'Ripristino stato locale rifiutato');
      g.U.mode = 'play';
      g.U.light = state.light;
    }
    restore({snapshot:initial,light:start.light||0});
    add();
    for (let i=0; i<queue.length; ++i) {
      restore(queue[i]);
      const moves = [];
      for (const p of g.places()) {
        moves.push([p.id,'']);
        if (p.need && g.has(p.need)) moves.push([p.id,p.need]);
      }
      for (const [a,b] of [['lana','disco'],['pietra','pezza']]) {
        if (g.has(a) && g.has(b)) moves.push(['+',a,b]);
      }
      for (const [name,item,other] of moves) {
        let answers = 1;
        for (let index=0; index<answers; index++) {
          restore(queue[i]);
          if (name === '+') g.combine(item,other);
          else g.act(spot(g,name),item);
          if (g.U.choices) {
            answers = g.U.choices.options.length;
            select(g,index);
          }
          finishSpeech(g);
          assert.ok(!g.U.choices, 'Scelta in sospeso • ' + name);
          verifyBag(g);
          ++edges;
          if (g.S.id !== id || g.S.room !== start.room || g.S.walk6?.where !== origin || g.S.won) {
            assert.ok(g.validStory(g.S),'Dati invalidi all’uscita da '+id);
            if (g.S.won) assert.equal(g.scenes[id].ch,19);
            else {
              assert.ok(g.scenes[g.S.id], 'Uscita verso una scena inesistente');
              assert.ok([0,1].includes(g.page().ch-g.scenes[id].ch),'Salto di capitolo da '+id+' a '+g.S.id);
              assert.ok(g.places().length,'Destinazione senza azioni: '+g.S.id);
            }
            exits.add(i);
          } else parents[add()].add(i);
        }
      }
    }
    // Risalendo il grafo dalle uscite, ogni stato raggiungibile deve avere
    // almeno un cammino che porti alla scena successiva.
    for (const state of exits) for (const parent of parents[state]) exits.add(parent);
    for (const [i,state] of queue.entries()) {
      assert.ok(exits.has(i),'Stato senza uscita • ' + state.signature);
    }
    states += queue.length;
  }
  return {states,edges};
}

try {
  const {stats:s, alternatives, entries, first, finale} = journey(true);
  const skipped = journey(false);
  const {gesti:gestiLettura,...letto}=JSON.parse(finale);
  const {gesti:gestiSalto,...saltato}=JSON.parse(skipped.finale);
  assert(gestiSalto.skip && gestiLettura.dialogo);
  assert.deepEqual(saltato,letto,'Saltare le battute modifica la storia');
  variations(alternatives);
  chapters(finale,first);
  const graph = exits(entries);
  const end = JSON.parse(finale);
  console.log([
    (bundle ? path.basename(bundle) : parts.length + ' moduli sorgente') + ' • Percorso completato',
    s.chapters.size + ' sezioni, ' + s.levels.size + ' scene, ' + s.rooms.size + ' ambienti, ' + s.points.size + ' punti interattivi distinti per scena.',
    route.length + ' azioni, ' + s.choices + ' scelte, ' + route.filter(a=>a[1]==='+').length + ' combinazioni, ' + route.filter(a=>a[1]!=='+' && a[2]).length + ' usi di oggetti.',
    s.dialogues + ' sequenze, ' + s.lines + ' battute e righe narrative, ' + s.voices.size + ' voci, ' + end.log.length + ' righe di cronologia con intestazioni.',
    s.items.size + ' oggetti, massimo ' + s.peak + ' simultanei. ' + [...s.items].join(', ') + '.',
    Object.keys(end.flags).length + ' variabili attivate, ' + end.notes.length + ' annotazioni.',
    loads + ' salvataggi riletti, ' + pending + ' scelte sospese, ' + wrongItemTests + ' usi errati, ' + alternatives.length + ' risposte alternative eseguite e ricaricate.',
    graph.states + ' stati locali degli enigmi, ' + graph.edges + ' transizioni. Ogni stato esplorato permette di uscire dalla scena.',
    'Verificati dialoghi saltati, ordine inverso delle combinazioni e riavvio di ogni sezione.'
  ].join('\n'));
} catch (error) {
  console.error('Errore durante ' + context);
  throw error;
}
