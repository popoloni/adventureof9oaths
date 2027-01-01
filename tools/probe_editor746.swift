// Simulator only. Appended to Palcoscenico.swift in the temporary QA target.
import JavaScriptCore

private extension UIView {
    func find746<T: UIView>(_ type: T.Type, _ id: String? = nil) -> T? {
        if let match = self as? T, id == nil || accessibilityIdentifier == id { return match }
        for child in subviews {
            if let match = child.find746(type, id) { return match }
        }
        return nil
    }
}

extension Palcoscenico {
    static func probeEditor746() async throws {
        let windows = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }.flatMap { $0.windows }
        guard let stage = windows.compactMap({ $0.find746(Palcoscenico.self) }).first,
              let root = stage.window?.rootViewController else {
            throw NSError(domain: "Editor746.Stage", code: 1)
        }
        let game = stage.motore
        let before = try game.evaluate("boot(''); reviewDiary73.count()").toInt32()
        _ = game.aggiorna(0)
        let emblem = CGPoint(x: 360, y: 170)
        game.tocco("down", id: 1, posizione: emblem, ms: 40)
        _ = game.aggiorna(2180)
        game.tocco("up", id: 1, posizione: emblem, ms: 2200)
        var now = 2250.0
        for target in ["r73-enable", "r73-ch-9", "r73-note"] {
            _ = game.aggiorna(now)
            try game.tap(target, at: now + 30)
            now += 110
        }
        guard let editor = root.presentedViewController as? EditorCommento else {
            throw NSError(domain: "Editor746.Presentation", code: 2)
        }
        try await editor.check746()
        // Read using a fresh engine. No mock editor, clipboard, or note store.
        let fresh = Motore()
        let saved = try fresh.evaluate("JSON.parse(reviewRead73()).notes.slice(-1)[0]")
        try verify(try fresh.evaluate("reviewDiary73.count()").toInt32() == before + 1, "Note count")
        try verify(saved.forProperty("text").toString() == "È 9?\nabc", "Unexpected saved note")
        try verify(saved.forProperty("context").toString().contains("c09"), "Lost chapter")
    }
}

private extension EditorCommento {
    func check746() async throws {
        for _ in 0..<100 {
            if testo.isFirstResponder && !isBeingPresented { break }
            try await Task.sleep(nanoseconds: 100_000_000)
        }
        try verify(testo.isFirstResponder && !salva.isEnabled && tasti.isHidden, "Initial focus")
        try verify(view.find746(UIPasteControl.self)?.target === testo, "Paste target")
        // Touch the actual controls, irrespective of the simulator's hardware keyboard setting.
        modo.sendActions(for: .touchUpInside)
        try verify(!tasti.isHidden && testo.inputView != nil, "Inline keys")
        let space = inglese ? "Space" : "Spazio"
        for key in ["123", "⇧", "è".uppercased(), "⇧", space, "8", "⌫", "9", "?", "↵", "ABC", "a", "b", "c"] {
            guard let button = tasti.find746(UIButton.self, "review746.key." + key) else {
                throw NSError(domain: "Editor746.Key." + key, code: 3)
            }
            button.sendActions(for: .touchUpInside)
        }
        try verify(testo.text == "È 9?\nabc" && salva.isEnabled, "Inline typing")
        modo.sendActions(for: .touchUpInside)
        try verify(tasti.isHidden && testo.inputView == nil && testo.text == "È 9?\nabc", "Restore native input")
        for size in [CGSize(width: 1024, height: 768), CGSize(width: 768, height: 1024)] {
            let sample = EditorCommento(motore: motore, titolo: titolo, contesto: contesto,
                                       bozza: "", inglese: !inglese)
            sample.view.frame = CGRect(origin: .zero, size: size)
            sample.modo.sendActions(for: .touchUpInside)
            sample.view.layoutIfNeeded()
            try verify(sample.testo.bounds.height >= 64 && sample.tasti.bounds.height >= 180 &&
                       sample.view.bounds.contains(sample.salva.convert(sample.salva.bounds, to: sample.view)),
                       "Editor layout at \(size)")
        }
        salva.sendActions(for: .touchUpInside)
    }
}
