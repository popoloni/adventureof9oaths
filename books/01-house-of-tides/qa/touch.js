/*
 * Esegui con Node.js, senza dipendenze esterne. Si usa il gioco incluso
 * nel pacchetto iPad. I gesti passano da event e il tempo avanza con frame.
 * Le letture di stato individuano le aree toccabili e verificano l'esito.
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const route = require('./rotta.json');
const assets = path.resolve(__dirname, '../../../dist/Maree.swiftpm/Resources');
const source = fs.readFileSync(path.join(assets, 'gioco.js'), 'utf8');
const files = new Set(fs.readdirSync(assets));
assert(route.length > 200);
const routeCount = new Set(route.map(row => row[0])).size;

function playthrough(language, guide=true) {
  const trace=[];
  let saved = '', time = 0, events = 0, frames = 0, speech = 0, overlaps = 0;
  let step = 'Titolo', drawing;
  const seen = new Set();
  const g = vm.createContext({persist: value => { saved = value; }});
  vm.runInContext(source, g, {filename: 'gioco.js'});

  function wait(ms = 35) {
    while (ms > 0) {
      const dt = Math.min(50, ms);
      time += dt;
      ms -= dt;
      drawing = JSON.parse(g.frame(time));
      if(process.env.TRACES)trace.push([time,g.S.id,g.U.mode]);
      frames++;
      let depth = 0;
      assert(drawing.length, 'Fotogramma vuoto');
      for (const op of drawing) {
        if (op[0] === 'save') depth++;
        if (op[0] === 'restore') depth--;
        assert(depth >= 0, 'Ripristino grafico senza salvataggio');
        if (op[0] === 'img') {
          assert(files.has(op[1] + '.png') || files.has(op[1] + '.webp'), 'Immagine mancante ' + op[1]);
          assert(op[4] > 0 && op[5] > 0, 'Dimensioni immagine non valide');
        }
        if (op[0] === 'txt') {
          assert(op[1] && op[4] > 0 && op[8] > 0, 'Testo non valido ' + JSON.stringify(op));
        }
      }
      assert.equal(depth, 0, 'Stato grafico non ripristinato');
    }
  }

  function send(type, x, y, finger = 1) {
    assert(x >= 0 && x <= 1500 && y >= 0 && y <= 1000, 'Tocco fuori scena');
    g.event(type, finger, x, y, time);
    if(process.env.TRACES)trace.push([time,type,finger,x,y]);
    events++;
  }

  function point(id) {
    const target = g.targets.find(q => q.id === id);
    assert(target, 'Comando assente ' + id + ' fra ' + g.targets.map(q => q.id).join(', '));
    return [target.x + target.w / 2, target.y + target.h / 2];
  }

  function tap(x, y) {
    send('down', x, y);
    wait(60);
    send('up', x, y);
    wait();
  }

  function button(id) { tap(...point(id)); }

  function slide(x, y, a, b) {
    send('down', x, y);
    for (let k = 1; k <= 6; k++) {
      wait();
      send('move', x + (a - x) * k / 6, y + (b - y) * k / 6);
    }
    send('up', a, b);
    wait();
  }

  function twoFingers(down) {
    send('down', 610, 325);
    send('down', 810, 325, 2);
    wait(down ? 60 : 590);
    const y = down ? 573 : 325;
    if (down) {
      send('move', 610, y);
      send('move', 810, y, 2);
      wait();
    }
    send('up', 610, y);
    send('up', 810, y, 2);
    wait();
  }

  function read() {
    require('../../../tools/solve801')(g,button);
    // Una battuta finale può aprire il dialogo della scena seguente.
    for (let count = 0; g.U.talk; count++) {
      assert(count < 12, 'Ciclo nei dialoghi');
      const current = g.U.talk;
      if (language === 'it' && speech % 4 === 0) {
        button('next');
        assert(current !== g.U.talk || current.index > 0, 'Tocco sul dialogo ignorato');
      }
      require('../../../tools/solve801')(g,button);
      if (g.U.talk === current) {
        twoFingers(true);
        assert.notEqual(g.U.talk, current, 'Scorrimento a due dita ignorato');
        require('../../../tools/solve801')(g,button);
      }
      speech++;
    }
  }

  function arrive() {
    for (let i = 0; i < 100 && (g.U.walk || g.U.reach); i++) wait(50);
    assert(!g.U.walk && !g.U.reach, 'Movimento bloccato');
  }

  function equip(item) {
    if (item) assert(g.S.bag.includes(item), 'Oggetto mancante ' + item);
    if (item && g.U.selected !== item) {
      assert(!g.U.selected, 'Un altro oggetto è ancora selezionato');
      button('bag');
      button('item:' + item);
    }
    assert.equal(g.U.selected, item, 'Oggetto selezionato diverso da quello richiesto');
  }

  try {
    g.boot('');
    wait();
    button(language);
    assert.equal(g.S.lang, language);
    assert(drawing.some(op => op[0] === 'txt' && op[1] === (language === 'it' ? 'Inizia' : 'Begin')));
    button('guide');
    assert.equal(g.S.guida,false);
    button('guide');
    assert(g.S.guida);
    button('help');
    slide(1100, 495, 351, 495);
    assert.equal(g.U.page, 1);
    slide(351, 495, 1100, 495);
    assert.equal(g.U.page, 0);
    slide(650, 761, 650, 293);
    assert.equal(g.U.page, 1);
    slide(650, 293, 650, 761);
    assert.equal(g.U.page, 0);
    button('back');
    button('play');
    assert(g.U.talk, 'Introduzione assente');
    const opening = g.U.talk;
    button('menu');
    assert.equal(g.U.panel, 'menu');
    button('motion6');
    assert(g.S.still6);
    if(guide)button('motion6');
    assert.equal(g.S.still6,!guide);
    button('guide');
    assert.equal(g.S.guida,false);
    button('back');
    assert.equal(g.U.talk, opening);
    assert(!g.targets.some(q=>q.id==='skip'));
    if(guide){
      button('menu');
      button('guide');
      assert(g.S.guida);
      button('back');
    }
    assert.equal(g.U.talk, opening, 'Pausa durante un dialogo');
    if(language==='en' && guide){
      button('skip');
      assert.notEqual(g.U.talk,opening);
      assert(g.S.gesti.skip);
    }
    read();

    step = 'Gesti nel focolare';
    tap(956, 864);
    if(!guide)assert(!g.U.walk);
    arrive();
    assert.equal(g.S.x, 956);
    assert.equal(g.S.y, 864);
    send('down', 806, 314);
    wait(600);
    send('up', 806, 314);
    wait();
    assert(g.U.reveal > time && !g.U.walk, 'Punti interattivi non visibili');
    twoFingers(false);
    assert.equal(g.U.panel, 'log');
    button('back');
    button('bag');
    button('item:diario');
    button('hint');
    assert.equal(g.U.hint, true);
    slide(1100, 516, 435, 516);
    assert.equal(g.U.page, 1);
    button('back');
    assert.equal(g.U.panel, 'bag');
    button('back');
    send('down', 1050, 821);
    send('cancel', 1050, 821);
    wait();
    assert(!g.U.walk, 'Tocco annullato ma personaggio in movimento');

    for (const [i, [scene, id, key, choice]] of route.entries()) {
      step = (i + 1) + '/' + route.length + ' ' + scene + ' → ' + id;
      assert.equal(g.S.id, scene, 'Scena diversa da quella attesa');
      assert.equal(g.S.lang, language);
      assert.equal(g.U.mode, 'play');
      assert(!g.U.panel && !g.U.talk && !g.U.choices);
      assert(g.S.bag.length <= 5, 'Troppi oggetti nella borsa');
      seen.add(scene);
      if (scene === 'partenza' && id === 'fionn') {
        // Simula un nuovo avvio con il salvataggio emesso dal gioco.
        const inventory = [...g.S.bag];
        trace.push(null);g.boot(saved);
        wait();
        button('play');
        assert.equal(!!g.S.still6,!guide);
        assert.equal(g.S.id, scene, 'Ripristino della scena fallito');
        assert.equal(g.S.lang, language);
        assert.deepEqual([...g.S.bag], inventory);
        assert(!g.U.talk);
      }
      if (id === '+') {
        assert(g.S.bag.includes(key) && g.S.bag.includes(choice));
        if (language === 'it') {
          button('bag');
          slide(...point('item:' + key), ...point('item:' + choice));
        } else {
          equip(key);
          if(g.U.panel!=='bag')button('bag');
          button('item:' + choice);
        }
        assert(!g.S.bag.includes(key) && !g.S.bag.includes(choice), 'Combinazione fallita');
        assert(g.S.bag.includes(key === 'lana' ? 'fardello' : 'esca'));
      } else {
        const obj = g.places().find(q => q.id === id);
        assert(obj, 'Punto interattivo assente ' + id);
        if (key) assert.equal(obj.need, key, 'Bersaglio incompatibile');
        equip(key);
        if (i === 0) {
          // La lucerna condivide parte dell'area sensibile con il coltello.
          const other = g.places().find(q => q.id === 'coltello');
          const x = (Math.max(obj.x, other.x) + Math.min(obj.x + obj.w, other.x + other.w)) / 2;
          slide(735, 357, x, obj.my);
          assert.equal(g.U.choices?.title, 'Che cosa scegli?');
        } else tap(obj.mx, obj.my);
        if (g.U.choices && g.U.choices.title === 'Che cosa scegli?') {
          const index = g.U.choices.options.findIndex(q => q[0] === obj.title);
          assert(index >= 0, 'Bersaglio assente fra gli oggetti sovrapposti');
          button('pick:' + index);
          overlaps++;
        }
        arrive();
        require('../../../tools/puzzle-route.js')(g,button);
        if (choice !== null && !(g.S.leaf801 && g.S.leaf801.art === "cross")) {
          assert(g.U.choices && g.U.choices.options[choice], 'Risposta non disponibile ' + choice);
          button('pick:' + choice);
        }
      }
      assert(!g.U.choices, 'Scelta irrisolta');
      read();
    }
    if(process.env.TRACES)fs.writeFileSync(path.join(process.env.TRACES,'1'+language+Number(guide)+'.json'),JSON.stringify(trace));
    assert.equal(seen.size, routeCount);
    assert(Object.keys(g.S.seen).length >= routeCount);
    assert.equal(Object.keys(g.S.memory).length, 20);
    assert.equal(g.U.mode, 'end');
    assert(g.S.won && JSON.parse(saved).won, 'Finale non registrato');
    assert(drawing.some(op => op[0] === 'txt' && op[1] === (language === 'it' ? 'Fine del primo volume' : 'End of Book One')));
    step = 'Riapertura capitolo';
    button('chapters');
    slide(330, 510, 1000, 510);
    button('ch:12');
    button('back');
    assert.equal(g.U.panel, 'chapters');
    button('ch:12');
    button('rewind');
    assert.equal(!!g.S.still6,!guide);
    assert.equal(g.S.id, 'isola');
    assert.equal(g.S.lang, language);
    assert(!g.S.won && g.U.talk);
    assert.deepEqual([...g.S.bag], ['fardello', 'sasso', 'esca']);
    assert.equal(Object.keys(g.S.memory).length, 20);
    step = 'Nuova partita';
    button('menu');
    button('home');
    button('reset');
    button('fresh');
    assert.equal(!!g.S.still6,!guide);
    assert.equal(g.S.id, 'sveglia');
    assert.equal(g.S.lang, language);
    assert.equal(Object.keys(g.S.memory).length, 1);
    assert(!g.S.won && !g.S.bag.length && g.U.talk);
    console.log(language.toUpperCase(), guide?'con guida':'senza guida', seen.size + ' scene, ' + route.length + ' azioni, ' +
      speech + ' dialoghi, scelte tra oggetti ' + overlaps + ', ' + events + ' eventi, ' + frames +
      ' fotogrammi. Finale, ripresa e nuova partita verificati.');
  } catch (error) {
    console.error(language, step, g.S && g.S.id, g.U && g.U.panel, g.S && g.S.log.slice(-2));
    throw error;
  }
}
playthrough('it');
playthrough('en');
playthrough('it',false);
playthrough('en',false);
