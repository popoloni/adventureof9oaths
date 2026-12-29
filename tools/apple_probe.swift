// CI only. Appended to a temporary copy of Motore.swift for the simulator.
// Production sources and packages contain no diagnostic or scripting interface.
import UIKit

private func verify(_ value: Bool, _ why: String) throws {
    if !value { throw NSError(domain: "AppleProbe", code: 1, userInfo: [NSLocalizedDescriptionKey: why]) }
}

@MainActor
private extension Motore {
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
                    }
                }
                try progress("Scene \(i + 1)/\(count)")
                if i == count/2 { graphics.svuotaImmagini() }
                await Task.yield()
            }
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
