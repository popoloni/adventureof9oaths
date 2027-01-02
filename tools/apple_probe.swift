// CI only. Appended to a temporary copy of Motore.swift for the simulator.
// Production sources and packages contain no diagnostic or scripting interface.
import UIKit

func verify(_ value: Bool, _ why: String) throws {
    if !value { throw NSError(domain: "AppleProbe", code: 1, userInfo: [NSLocalizedDescriptionKey: why]) }
}

@MainActor
extension Motore {
    func evaluate(_ expression: String) throws -> JSValue {
        guard let result = contesto?.evaluateScript(expression), problema == nil else {
            throw NSError(domain: "AppleProbe", code: 2,
                          userInfo: [NSLocalizedDescriptionKey: problema ?? expression])
        }
        return result
    }

    func drawFrame(_ ms: Double, with renderer: Disegnatore, capture: URL? = nil) throws {
        _ = aggiorna(ms)
        try verify(problema == nil && !comandi.isEmpty, problema ?? "Empty command stream")
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        let image = UIGraphicsImageRenderer(size: CGSize(width: 720, height: 540), format: format).image { c in
            let screen = CGRect(x: 0, y: 0, width: 720, height: 540)
            let stage = CGRect(x: 0, y: 30, width: 720, height: 480)
            renderer.sottofondo(self.comandi, in: screen, scena: stage, contesto: c.cgContext)
            c.cgContext.clip(to: stage)
            c.cgContext.translateBy(x: 0, y: 30)
            c.cgContext.scaleBy(x: 0.48, y: 0.48)
            renderer.disegna(self.comandi, in: c.cgContext)
        }
        try verify(renderer.problema == nil && image.cgImage != nil,
                   renderer.problema ?? "No bitmap rendered")
        if let file = capture {
            guard let png = image.pngData() else {
                throw NSError(domain: "AppleProbe.PNG", code: 3)
            }
            try png.write(to: file, options: .atomic)
        }
    }

    // Report simulated game time, not the wall time of a CI machine.
    func timedWalk(to x: Int, y: Int, interval: Double, with renderer: Disegnatore,
                   progress: (String) throws -> Void) throws -> Int {
        let start = try evaluate("T").toDouble()
        _ = try evaluate("depart(\(x),\(y))")
        let direct = try evaluate("U.walk.x===\(x) && U.walk.y===\(y) && !U.walk.via?.length")
        try verify(direct.toBool(), "Expected an unobstructed walk")
        let limit = interval == 330 ? 1650.0 : 1400.0
        for i in 1...Int(limit / interval) {
            let elapsed = Double(i) * interval
            try autoreleasepool { try drawFrame(start + elapsed, with: renderer) }
            // The simulator watchdog tracks completed renders. Keep its
            // inactivity deadline independent of the speed of the CI host.
            if i == 1 || i.isMultiple(of: 10) {
                try progress("Walk to \(x), interval \(Int(interval)) ms, rendered frame \(i)")
            }
            if try evaluate("!U.walk").toBool() {
                let arrived = try evaluate("S.x===\(x) && S.y===\(y) && !U.reach").toBool()
                try verify(arrived && elapsed >= 1050, "Incorrect walking arrival at \(elapsed) ms")
                return Int(elapsed.rounded())
            }
            // Book I uses the four walking cells of Einar's sheet. The
            // other six projects issue polygon clips for articulated limbs.
            let pose = try evaluate("""
                book.volume===1
                  ? commands.some(c=>c[0]==='img' && c[1]==='einar' && c[6]+c[7]>0)
                  : commands.some(c=>c[0]==='cut')
                """).toBool()
            try verify(pose, "Missing walking pose at \(elapsed) ms")
        }
        throw NSError(domain: "AppleProbe", code: 4, userInfo: [
            NSLocalizedDescriptionKey: "Walk exceeded \(limit) ms with \(interval) ms frames"
        ])
    }

    func tap(_ id: String, at time: Double) throws {
        let q = try evaluate("targets.find(q => q.id === '\(id)')")
        try verify(!q.isUndefined && !q.isNull, "Missing control \(id)")
        let x = q.forProperty("x").toDouble() + q.forProperty("w").toDouble() / 2
        let y = q.forProperty("y").toDouble() + q.forProperty("h").toDouble() / 2
        let p = CGPoint(x: x, y: y)
        tocco("down", id: 1, posizione: p, ms: time)
        tocco("up", id: 1, posizione: p, ms: time+25)
        try verify(problema == nil, problema ?? "Gesture failed")
    }
}

@MainActor
enum AppleProbe {
    private static var started = false

    static func run() async {
        guard !started else { return }
        started = true
        let folder = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
        let file = folder.appendingPathComponent("beta2-qa.json")
        func progress(_ stage: String) throws {
            let path = file.deletingPathExtension().appendingPathExtension("progress")
            try Data(stage.utf8).write(to: path, options: .atomic)
        }
        var report: [String: Any] = ["ok": false, "storage": Risorse.libro.chiave]
        do {
            try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
            try progress("SwiftUI ready")
            let graphics = Disegnatore()
            let game = Motore()
            try game.drawFrame(0, with: graphics)
            try game.tap("en", at: 30)
            try game.drawFrame(80, with: graphics)
            try game.tap("play", at: 110)
            try game.drawFrame(490, with: graphics)
            let inStory = try game.evaluate("S.lang==='en' && S.started && U.mode==='play' && !autoFailed")
            try verify(inStory.toBool(), "Failed to start using native touch input")
            try progress("Started in English")
            game.sospendi()
            let stored = try game.evaluate("JSON.stringify(S)")
            let resumed = Motore()
            let loaded = try resumed.evaluate("JSON.stringify(S)")
            try verify(stored.toString() == loaded.toString(), "Autosave mismatch after fresh JSContext")
            try resumed.drawFrame(0, with: graphics)
            try resumed.tap("play", at: 30)
            try resumed.drawFrame(430, with: graphics)
            try resumed.tap("menu", at: 460)
            try resumed.drawFrame(500, with: graphics)
            try resumed.tap("saves", at: 540)
            try resumed.drawFrame(600, with: graphics)
            try resumed.tap("save:1", at: 660)
            try resumed.drawFrame(730, with: graphics)
            let manual = try resumed.evaluate("!!slotRead(1) && !slotRead(1).failed")
            try verify(manual.toBool(), "Manual slot did not persist")
            try progress("Autosave, restore and manual save passed")
            let count = Int(try resumed.evaluate("buildList.length").toInt32())
            let probeStride = try resumed.evaluate("!!book.walkAtlas74").toBool()
            var walkFrames = 0
            // The test runner creates this directory only for --capture.
            let frames = folder.appendingPathComponent("frames", isDirectory: true)
            let capture = FileManager.default.fileExists(atPath: frames.path)
            for i in 0..<count {
                let languages = capture ? ["it", "en"] : [i % 2 == 0 ? "it" : "en"]
                for lang in languages {
                    try autoreleasepool {
                        let script = """
                            boot('');S.lang='\(lang)';
                            U.mode='play';enter(buildList[\(i)]);U.entered=-500;
                            """
                        let key = String(format: "%02d", i) + "-" + lang
                        _ = try resumed.evaluate(script)
                        try resumed.drawFrame(0, with: graphics, capture: capture ?
                            frames.appendingPathComponent(key + "-intro.png") : nil)
                        _ = try resumed.evaluate("U.talk=null;U.choices=null")
                        try resumed.drawFrame(75, with: graphics)
                        try resumed.drawFrame(157, with: graphics, capture: capture ?
                            frames.appendingPathComponent(key + "-play.png") : nil)
                        if probeStride {
                            // Wick opens on the letter. Keep both close-ups
                            // free of actors, then test Fionn on the same floor
                            // when Domnall and Fionn come back into view.
                            if try resumed.evaluate("book.volume===6 && ['8.0.1','8.0.2'].includes(book.revision) && S.id==='c14'").toBool() {
                                for n in 0..<2 {
                                    let insert = try resumed.evaluate("""
                                        fixedShot744() && stageName744()==='wick744' &&
                                        currentStep().flag==='c14s\(n)' &&
                                        !commands.some(c=>c[0]==='img' && (c[1]==='act6'||c[1]==='ospiti744'))
                                        """)
                                    try verify(insert.toBool(), "Unexpected cast over the Wick letter")
                                    let read = try resumed.evaluate("""
                                        (function(){
                                            const step=currentStep();
                                            if(step.need && !S.bag.includes(step.need))return false;
                                            performStep(step,step.need||'');
                                            for(let i=0;i<20 && U.talk;i++)advance(true);
                                            return !U.talk && f(step.flag);
                                        })()
                                        """)
                                    try verify(read.toBool(), "Unable to inspect the letter at Wick")
                                    try resumed.drawFrame(158.0 + Double(n), with: graphics)
                                }
                                let wide = try resumed.evaluate("""
                                    !fixedShot744() && currentStep().flag==='c14s2' &&
                                    ['act6','ospiti744'].every(k=>commands.some(c=>c[0]==='img' && c[1]===k))
                                    """)
                                try verify(wide.toBool(), "Missing Fionn or Domnall after the letter")
                                report["wick801"] = true
                            }
                            _ = try resumed.evaluate("depart(S.x>750?300:1150,S.y)")
                            for t in [247.0, 337.0, 427.0] {
                                try resumed.drawFrame(t, with: graphics)
                                let walking = try resumed.evaluate("!!U.walk && commands.some(c=>c[0]==='cut')")
                                try verify(walking.toBool(), "Missing stride in scene \(i) at \(t)")
                                walkFrames += 1
                            }
                        }
                    }
                }
                try progress("Scene \(i + 1)/\(count)")
                if i == count/2 { graphics.svuotaImmagini() }
                await Task.yield()
            }
            if probeStride { report["walkFrames74"] = walkFrames }
            // Same 468-unit horizontal trip as the original Volume II
            // courtyard test. Start at the authored spawn in each game.
            let volume = Int(try resumed.evaluate("book.volume").toInt32())
            let scene = volume == 1 ? "chiave" : "c02"
            try progress("Walking in \(scene), normal and delayed frames")
            _ = try resumed.evaluate("boot('');play();enter('\(scene)');if(U.talk)advance(true)")
            try resumed.drawFrame(1000, with: graphics)
            let ready = try resumed.evaluate("""
                S.id==='\(scene)' && !S.fast && !S.still6 && !U.talk && !U.panel &&
                (book.volume!==2 || (S.x===718 && S.y===866))
                """).toBool()
            try verify(ready, "Unexpected walking start in \(scene)")
            let x = Int(try resumed.evaluate("S.x").toInt32())
            let y = Int(try resumed.evaluate("S.y").toInt32())
            report["walkScene"] = scene
            report["walkRoute"] = [[x,y],[x+468,y]]
            let prefix = volume == 2 ? "courtyard" : "walk"
            for interval in [1000.0 / 30, 330.0] {
                let outward = try resumed.timedWalk(to: x + 468, y: y, interval: interval, with: graphics, progress: progress)
                graphics.svuotaImmagini()
                let back = try resumed.timedWalk(to: x, y: y, interval: interval, with: graphics, progress: progress)
                report[prefix + (interval == 330 ? "DelayedMs" : "30HzMs")] = [outward, back]
                try progress("Both walks at \(Int(interval)) ms completed in \(outward) and \(back) game ms")
                await Task.yield()
            }
            // Exercise the native renderer with each cutaway, local map entry and
            // trial panel. Only the simulator probe can jump directly to these states.
            let extras = try resumed.evaluate("""
                (function(){
                 if(!book.series)return [];
                 boot('');
                 var extra=[];
                 for(var i=0;i<plates6.length;i++){
                    extra.push("panel('field6');U.fieldSlide6="+i);
                 }
                 for(var a of book.beta===8?[]:expeditions6.areas){
                    // This stop opens only between two actions, never at chapter entry.
                    // Play the lesson before probing the map, without setting any flags.
                    if(book.volume===2 && a.id==='canale'){
                       extra.push("(function(){"+
                         "enter('c05');U.talk=U.choices=null;"+
                         "if(walkingAtlas6.area())throw Error('Channel open before lesson');"+
                         "for(var i=0;i<3;i++){var step=episode().steps[i];"+
                         "performStep(step,step.need||'');if(U.choices)decision(step.right);if(U.talk)advance(true);}"+
                         "if(!exploreOpen6()||walkingAtlas6.area().id!=='canale')throw Error('Missing stop after lesson');"+
                         "})()");
                       continue;
                    }
                    var c=storyData.findIndex(function(_,i){return a.on(i);});
                    if(c<0)throw Error('Missing area '+a.id);
                    extra.push("enter(buildList["+c+"]);U.talk=U.choices=null;if(!exploreOpen6()||walkingAtlas6.area().id!=="+JSON.stringify(a.id)+")throw Error('Exploration')");
                 }
                 Object.keys(trialsByStep6).forEach(function(k) {
                   // The same trial is available at Yue's table after either order of discovery.
                   if(book.volume===4&&k==='c09s2')return;
                   var start = "enter('"+k.slice(0,3)+"');U.talk=U.choices=null;";
                   start += "var qaStep=episode().steps.find(function(s){return s.flag==='"+k+"'});";
                   // Some panels are now only reachable by restoring a 7.x
                   // save. Check their render path with an open legacy cursor.
                   if(book.beta===8)start += "S.trials6={};S.trials6[qaStep.flag]=trialFresh6();";
                   start += "if(!trialStart6(qaStep,qaStep.need))throw Error('Trial');";
                   trialsByStep6[k].pages.forEach(function(_,j) {
                     // In 'Twelve copies' the second panel depends on the courier's route.
                     var choose = j>0 && book.volume===5 && k==='c15s4' ? 'S.trials6[U.trial6].choice=0;' : '';
                     extra.push(start+choose+'S.trials6[U.trial6].index='+j);
                   });
                 });
                 return extra;
                })()
                """)
            let extraCount = Int(extras.forProperty("length").toInt32())
            for i in 0..<extraCount {
                try autoreleasepool {
                    let prepare = extras.forProperty(String(i)).toString() ?? ""
                    let start = "boot('');U.mode='play';enter(buildList[0]);U.talk=U.choices=null;"
                    _ = try resumed.evaluate(start + prepare + ";U.entered=-500")
                    try resumed.drawFrame(100, with: graphics)
                    let rendered = try resumed.evaluate("!!U.panel")
                    try verify(rendered.toBool(), "Failed to open additional screen \(i)")
                }
                try progress("Additional screen \(i + 1)/\(extraCount)")
                await Task.yield()
            }
            // Walkable neighbourhoods are now part of normal play.
            // Reopen real touch checkpoints and tap the native map control.
            let routes = folder.appendingPathComponent("routes8.json")
            if FileManager.default.fileExists(atPath: routes.path) {
                let pairs = try JSONDecoder().decode([[String]].self, from: Data(contentsOf: routes))
                let expectedMaps = Int(try resumed.evaluate("2 * expeditions6.areas.length").toInt32())
                try verify(pairs.count == expectedMaps, "Missing map samples")
                for (i, pair) in pairs.enumerated() {
                    let literal = String(decoding: try JSONEncoder().encode(pair), as: UTF8.self)
                    let valid = try resumed.evaluate("""
                        (function(pair){
                          if(!boot(pair[1]))return false;
                          play();
                          var r=world8.current();
                          return !!r && r.a.id===pair[0] && U.mode==='play' && !U.panel && !S.explore6.active;
                        })(\(literal))
                        """)
                    try verify(valid.toBool(), "Route unavailable at sample \(i)")
                    try resumed.drawFrame(550, with: graphics)
                    try resumed.tap("w8:map", at: 570)
                    try resumed.drawFrame(670, with: graphics)
                    try resumed.tap("w8:close", at: 720)
                    try resumed.drawFrame(810, with: graphics)
                    let closed = try resumed.evaluate("!U.panel && !!world8.current()")
                    try verify(closed.toBool(), "Map failed to close")
                    try progress("Local map \(i + 1)/\(pairs.count)")
                    await Task.yield()
                }
                report["maps8"] = pairs.count
            }
            // Exercise the playable detours and restore mid-action in JavaScriptCore.
            let pilot = try resumed.evaluate("book.beta===7 && (book.volume===2 || book.volume===3)")
            if pilot.toBool() {
                let roman = try resumed.evaluate("book.volume===2").toBool()
                let step = roman ? "c08s3" : "c15s3"
                let moves = roman ? ["out","guide","return","hold","cross"] : ["room4","room7","room5","room8","room2"]
                for lang in ["it","en"] {
                    // This context also renders subsequent checkpoints. Keep the
                    // loop index local so it cannot replace the engine's n().
                    let intact = try resumed.evaluate("""
                        (function(){
                        boot('');S.lang='\(lang)';U.mode='play';enter('\(step.prefix(3))');U.talk=U.choices=null;
                        var route=book.volume===2?'p0 p1 p2 ok turn turn ok go3 go4 go5 ok':'crew0 ok';
                        var ids=route.split(' ');
                        for(var n=0;n<4;n++){
                        var testStep=episode().steps[n];
                        performStep(testStep,testStep.need||'');if(n===3)break;
                        while(U.panel==='trial6'&&ids.length){
                        paint();var id='t6:'+ids.shift();
                        var target=targets.find(function(p){return p.id===id;});
                        if(!target)throw Error(id);
                        click(id,target.x+target.w/2,target.y+target.h/2);}
                        if(U.choices)decision(testStep.right);
                        if(U.talk)advance(true);}
                        if(U.panel!=='trial6')throw Error('Pilot');
                        })();
                        typeof n==='function'
                        """)
                    try verify(intact.toBool(), "Pilot setup damaged the actor helper")
                    var clock = 500.0
                    try resumed.drawFrame(clock, with: graphics)
                    for key in moves {
                        try resumed.tap("t6:" + key, at: clock + 10)
                        let valid = try resumed.evaluate("(function(){var raw=save();if(!boot(raw))return false;play();return U.panel==='trial6' && U.trial6==='\(step)';})()")
                        try verify(valid.toBool(), "Lost pilot after " + key)
                        clock += 300
                        try resumed.drawFrame(clock, with: graphics)
                    }
                    try resumed.tap("t6:ok", at: clock + 10)
                    let complete = try resumed.evaluate("S.trials6.\(step).done===true")
                    try verify(complete.toBool(), "Unsolved pilot " + lang)
                }
                try progress("Pilot detour and ten restores passed")
            }
            // Only in the simulator harness. Files arrive via the simulator's
            // Documents folder, never in the published Playgrounds project.
            let source = folder.appendingPathComponent("checkpoints74.json")
            if FileManager.default.fileExists(atPath: source.path) {
                let saves = try JSONDecoder().decode([String].self, from: Data(contentsOf: source))
                try verify(saves.count == 12, "Expected six story cues in two languages")
                for (i, save) in saves.enumerated() {
                    let literal = String(decoding: try JSONEncoder().encode(save), as: UTF8.self)
                    let lang = i < 6 ? "it" : "en"
                    let ok = try resumed.evaluate("""
                       (function(raw){
                          var s=JSON.parse(raw);
                          if(!boot(raw))return false;
                          play();
                          return S.id===s.id && S.lang==='\(lang)' && U.talk &&
                             U.talk.index===s.talk.index && U.talk.step74===s.talk.step74;
                       })(\(literal))
                       """)
                    try verify(ok.toBool(), "Lost dialogue cue at sample \(i)")
                    try resumed.drawFrame(760, with: graphics)
                }
                // Reach review mode through a long press, open the chapter,
                // return and leave review. No editor or share sheet is mocked.
                _ = try resumed.evaluate("boot(''); var parked74=JSON.stringify(S)")
                try resumed.drawFrame(0, with: graphics)
                let emblem = CGPoint(x: 360, y: 170)
                resumed.tocco("down", id: 1, posizione: emblem, ms: 40)
                try resumed.drawFrame(2180, with: graphics)
                resumed.tocco("up", id: 1, posizione: emblem, ms: 2200)
                try resumed.drawFrame(2240, with: graphics)
                var time = 2300.0
                for target in ["r73-enable", "r73-ch-15", "r73-home", "r73-off"] {
                    try resumed.tap(target, at: time)
                    try resumed.drawFrame(time + 60, with: graphics)
                    if target == "r73-ch-15" {
                        let jumped = try resumed.evaluate("!!reviewSession73 && S.id==='c15' && U.mode==='play'")
                        try verify(jumped.toBool(), "Review chapter failed")
                    }
                    time += 110
                }
                let parked = try resumed.evaluate("!reviewSession73 && U.mode==='title' && JSON.stringify(S)===parked74")
                try verify(parked.toBool(), "Review altered the parked game")
                report["restored74"] = saves.count
                try progress("12 bilingual story cues and review controls passed")
            }
            #if QA_EDITOR746
            try progress("Checking native editor, built-in keys, save and reload")
            try await Palcoscenico.probeEditor746()
            report["editor746"] = true
            #endif
            report["additional"] = extraCount
            report["scenes"] = count
            report["ok"] = true
        } catch {
            report["error"] = error.localizedDescription
        }
        do {
            let bytes = try JSONSerialization.data(withJSONObject: report)
            try bytes.write(to: file, options: .atomic)
        } catch {
            print("Unable to write simulator report", error)
        }
    }
}
