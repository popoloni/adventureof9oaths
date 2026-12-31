// Validate the exact extra panel setup used by the iPad simulator against
// the JavaScript from the archive. This also runs without an Apple runtime.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = process.argv[2] || path.join(__dirname, '../dist');
const probe = fs.readFileSync(path.join(__dirname, 'apple_probe.swift'), 'utf8');
const setup = probe.match(/let extras = try resumed\.evaluate\("""([\s\S]*?)"""/);
assert(setup, 'Missing iPad panel probe');
const game = fs.readFileSync(path.join(root, 'UltimoRomano.swiftpm/Resources/gioco.js'), 'utf8');
for (const lang of ['it', 'en']) {
  const g = vm.createContext({persist: () => true});
  vm.runInContext(game, g);
  const panels = vm.runInContext(setup[1], g);
  const areas = [];
  for (const prepare of panels) {
    g.boot('');
    g.S.lang = lang;
    g.U.mode = 'play';
    g.enter(g.buildList[0]);
    g.U.talk = g.U.choices = null;
    vm.runInContext(prepare, g);
    g.U.entered = -500;
    g.frame(100);
    assert(g.U.panel && g.commands.length, prepare);
    if (g.U.panel !== 'explore6') continue;
    const area = g.walkingAtlas6.area().id;
    areas.push(area);
    if (area === 'canale') {
      assert(g.f('c05s2') && !g.f('c05s3'));
      assert(g.boot(g.save()));
      g.play();
      g.frame(420);
      assert.equal(g.U.panel, 'explore6');
      assert.equal(g.walkingAtlas6.area().id, 'canale');
    }
  }
  assert(areas.includes('canale'));
  assert.deepEqual(areas, Array.from(g.expeditions6.areas, a => a.id));
  console.log('PASS II', lang, panels.length, 'iPad panels, including', areas.join(', '));
}
