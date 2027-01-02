import UIKit

private extension Array where Element == Any {
    func numero(_ i: Int, _ ripiego: CGFloat = 0) -> CGFloat {
        guard indices.contains(i), let valore = self[i] as? NSNumber else { return ripiego }
        return CGFloat(valore.doubleValue)
    }

    func parola(_ i: Int) -> String {
        guard indices.contains(i) else { return "" }
        return self[i] as? String ?? ""
    }

    func rettangolo(_ i: Int) -> CGRect {
        CGRect(x: numero(i), y: numero(i+1), width: numero(i+2), height: numero(i+3))
    }
}

@MainActor
final class Disegnatore {
    // Il libro indica i fogli ricorrenti. Per il resto si conservano solo
    // le ultime tre immagini, anche quando il libro non fornisce un elenco.
    private let fogli = Set(Risorse.libro.sheets ?? [])
    private var ordineFondali: [String] = []
    private var immagini: [String: UIImage] = [:]
    // Più pose possono usare la stessa porzione del foglio con inclinazioni
    // e dimensioni diverse. Memorizziamo solo le coordinate di origine.
    private struct Regione: Hashable {
        let x, y, larghezza, altezza: CGFloat
        init(_ r: CGRect) {
            x = r.minX
            y = r.minY
            larghezza = r.width
            altezza = r.height
        }
    }
    private var ritagli: [String: [Regione: UIImage]] = [:]
    private var tinte: [String: UIColor] = [:]
    private var caratteri: [String: UIFont] = [:]
    private(set) var problema: String?

    private func colore(_ stringa: String) -> UIColor? {
        if let valore = tinte[stringa] { return valore }
        guard stringa.hasPrefix("#") else { return nil }
        var dati = String(stringa.dropFirst())
        if dati.count == 3 || dati.count == 4 { dati = dati.map { String($0) + String($0) }.joined() }
        if dati.count == 6 { dati += "ff" }
        guard dati.count == 8, let n = UInt32(dati, radix: 16) else { return nil }
        let valore = UIColor(red: CGFloat((n >> 24) & 255) / 255,
                             green: CGFloat((n >> 16) & 255) / 255,
                             blue: CGFloat((n >> 8) & 255) / 255,
                             alpha: CGFloat(n & 255) / 255)
        if tinte.count < 768 { tinte[stringa] = valore }
        return valore
    }

    // BEGIN romano745
    // A knee, sleeve or boot keeps the same polygon and source rectangle
    // throughout the walk. Cache only its tight transparent bitmap. The
    // animated joint transforms, floor contact and layer order stay live.
    private struct Pezzo: Hashable {
        let foglio: String
        let zona: Regione
        let vertici: [CGFloat]
    }
    private var pezzi: [Pezzo: (UIImage, CGRect)] = [:]

    private func disegnaPezzo(_ punti: [Any], _ c: [Any]) -> Bool {
        let nome = c.parola(1)
        let tavola = CGRect(x: 0, y: 0, width: 512, height: 512)
        guard fogli.contains(nome), c.rettangolo(2) == tavola,
              c.rettangolo(6).size == tavola.size, punti.count.isMultiple(of: 2) else { return false }
        let v = punti.indices.map { punti.numero($0) }
        let chiave = Pezzo(foglio: nome, zona: Regione(c.rettangolo(6)), vertici: v)
        if let (immagine, area) = pezzi[chiave] {
            immagine.draw(in: area)
            return true
        }
        guard pezzi.count < 32, let sorgente = fotogramma(c) else { return false }
        let forma = CGMutablePath()
        forma.move(to: CGPoint(x: v[0], y: v[1]))
        for i in stride(from: 2, to: v.count, by: 2) {
            forma.addLine(to: CGPoint(x: v[i], y: v[i+1]))
        }
        forma.closeSubpath()
        let area = forma.boundingBoxOfPath.integral.insetBy(dx: -2, dy: -2).intersection(tavola)
        guard !area.isEmpty else { return false }
        let formato = UIGraphicsImageRendererFormat()
        formato.scale = 1
        formato.opaque = false
        formato.preferredRange = .standard
        let immagine = UIGraphicsImageRenderer(size: area.size, format: formato).image { r in
            r.cgContext.translateBy(x: -area.minX, y: -area.minY)
            r.cgContext.addPath(forma)
            r.cgContext.clip()
            sorgente.draw(in: tavola)
        }
        pezzi[chiave] = (immagine, area)
        immagine.draw(in: area)
        return true
    }
    // END romano745
    func svuotaImmagini() {
        // BEGIN romano745
        pezzi.removeAll()
        // END romano745
        ritagli.removeAll()
        immagini.removeAll()
        ordineFondali.removeAll()
    }

    private func foto(_ nome: String) -> UIImage? {
        if !fogli.contains(nome), ordineFondali.last != nome {
            ordineFondali.removeAll { $0 == nome }
            if ordineFondali.count >= 3 {
                let vecchio = ordineFondali.removeFirst()
                // Un ritaglio di CGImage può trattenere l'intero originale.
                ritagli.removeValue(forKey: vecchio)
                immagini.removeValue(forKey: vecchio)
            }
            ordineFondali.append(nome)
        }
        if let presente = immagini[nome] { return presente }
        guard let percorso = Risorse.file(nome, "png") ?? Risorse.file(nome, "webp"),
              let originale = UIImage(contentsOfFile: percorso.path) else {
            problema = "Non trovo l’illustrazione " + nome + " (PNG o WebP)."
            return nil
        }
        immagini[nome] = originale
        return originale
    }

    // I ritagli sono specificati in pixel dell'immagine originale.
    private func fotogramma(_ c: [Any]) -> UIImage? {
        let nome = c.parola(1)
        guard let originale = foto(nome) else { return nil }
        guard c.count >= 10, c.numero(8) > 0, c.numero(9) > 0 else { return originale }
        let zona = c.rettangolo(6).integral
        let indice = Regione(zona)
        if let presente = ritagli[nome]?[indice] { return presente }
        guard let ritaglio = originale.cgImage?.cropping(to: zona) else {
            problema = "Ritaglio non valido in " + nome
            return nil
        }
        let immagine = UIImage(cgImage: ritaglio)
        // BEGIN counters744
        // In the storehouse a single WebP crop appears up to 25 times per
        // walk frame. A subimage can still reference the encoded atlas.
        // Rasterize the small crop once, in source pixels, then reuse it
        // with each counter's original scale, rotation and draw order.
        if nome == "utensili744", (ritagli[nome]?.count ?? 0) < 16 {
            let formato = UIGraphicsImageRendererFormat()
            formato.scale = 1
            formato.opaque = false
            formato.preferredRange = .standard
            let cella = UIGraphicsImageRenderer(size: zona.size, format: formato).image { _ in
                immagine.draw(at: .zero)
            }
            ritagli[nome, default: [:]][indice] = cella
            return cella
        }
        // END counters744
        let limite = fogli.contains(nome) ? 64 : 16
        if (ritagli[nome]?.count ?? 0) < limite {
            ritagli[nome, default: [:]][indice] = immagine
        }
        return immagine
    }

    private func font(_ stile: String, _ grandezza: CGFloat) -> UIFont {
        let chiave = stile + String(Double(grandezza))
        if let presente = caratteri[chiave] { return presente }
        var f = UIFont.systemFont(ofSize: grandezza, weight: stile == "normal" ? .medium : .bold)
        if stile == "book" || stile == "italic" {
            let nome = stile == "book" ? "Georgia-Bold" : "Georgia-BoldItalic"
            f = UIFont(name: nome, size: grandezza) ?? f
        } else if let arrotondato = f.fontDescriptor.withDesign(.rounded) {
            f = UIFont(descriptor: arrotondato, size: grandezza)
        }
        if caratteri.count < 192 { caratteri[chiave] = f }
        return f
    }

    private func scritta(_ c: [Any], _ ctx: CGContext) {
        let frase = c.parola(1) as NSString
        guard frase.length > 0, let tinta = colore(c.parola(5)) else { return }
        let f = font(c.parola(6), max(1, c.numero(4)))
        let attributi: [NSAttributedString.Key: Any] = [.font: f, .foregroundColor: tinta]
        let dim = frase.size(withAttributes: attributi)
        let limite = c.numero(8)
        let fattore = limite > 0 && dim.width > limite ? limite / dim.width : 1
        let posizione = c.parola(7)
        let x: CGFloat = posizione == "left" ? 0 : (posizione == "right" ? -dim.width : -dim.width / 2)
        ctx.saveGState()
        ctx.translateBy(x: c.numero(2), y: c.numero(3))
        ctx.scaleBy(x: fattore, y: fattore)
        let origine = CGPoint(x: x, y: -dim.height / 2)
        if c.count > 10, let accento = colore(c.parola(9)), let parti = c[10] as? [[Int]] {
            let riga = NSMutableAttributedString(string: frase as String, attributes: attributi)
            for p in parti where p.count == 2 && p[0] >= 0 && p[1] > 0 && p[0] + p[1] <= frase.length {
                riga.addAttribute(.foregroundColor, value: accento, range: NSRange(location: p[0], length: p[1]))
            }
            riga.draw(at: origine)
        } else {
            frase.draw(at: origine, withAttributes: attributi)
        }
        ctx.restoreGState()
    }

    private func bordo(_ rettangolo: CGRect, _ raggio: CGFloat) -> CGPath {
        let r = max(0, min(raggio, min(rettangolo.width, rettangolo.height) / 2))
        if r == 0 { return CGPath(rect: rettangolo, transform: nil) }
        return CGPath(roundedRect: rettangolo, cornerWidth: r, cornerHeight: r, transform: nil)
    }

    private func mostra(_ forma: CGPath, _ c: [Any], da i: Int, in ctx: CGContext) {
        let pieno = colore(c.parola(i))
        let spessore = c.numero(i+2, 1)
        let tratto = spessore > 0 ? colore(c.parola(i+1)) : nil
        guard pieno != nil || tratto != nil else { return }
        if let pieno { ctx.setFillColor(pieno.cgColor) }
        if let tratto {
            ctx.setLineWidth(spessore)
            ctx.setStrokeColor(tratto.cgColor)
        }
        ctx.addPath(forma)
        ctx.drawPath(using: pieno == nil ? .stroke : (tratto == nil ? .fill : .fillStroke))
    }

    // Ai margini del campo si intravede lo stesso ambiente, in penombra.
    func sottofondo(_ comandi: [[Any]], in schermo: CGRect, scena: CGRect, contesto ctx: CGContext) {
        ctx.setFillColor(UIColor(red: 0.045, green: 0.064, blue: 0.105, alpha: 1).cgColor)
        ctx.fill(schermo)
        guard schermo.size != scena.size,
              let sfondo = comandi.first(where: { $0.parola(0) == "img" && $0.numero(4) >= 1350 && $0.numero(5) >= 900 }),
              let immagine = fotogramma(sfondo) else { return }
        let k = max(schermo.width / immagine.size.width, schermo.height / immagine.size.height)
        let w = immagine.size.width * k
        let h = immagine.size.height * k
        let dove = CGRect(x: schermo.midX - w/2, y: schermo.midY - h/2, width: w, height: h)
        ctx.saveGState()
        ctx.addRect(schermo)
        ctx.addRect(scena)
        ctx.clip(using: .evenOdd)
        immagine.draw(in: dove, blendMode: .normal, alpha: 0.22)
        ctx.restoreGState()
    }

    func disegna(_ comandi: [[Any]], in ctx: CGContext) {
        var livelli = 0
        ctx.setLineCap(.round)
        ctx.setLineJoin(.round)
        // BEGIN romano745
        var indice = -1
        var consumato = false
        // END romano745
        for c in comandi {
            // BEGIN romano745
            indice += 1
            if consumato { consumato = false; continue }
            // END romano745
            switch c.parola(0) {
            case "img":
                fotogramma(c)?.draw(in: c.rettangolo(2))
            case "box":
                mostra(bordo(c.rettangolo(1), c.numero(5)), c, da: 6, in: ctx)
            case "oval":
                let x = c.numero(1), y = c.numero(2), rx = abs(c.numero(3)), ry = abs(c.numero(4))
                let ellisse = CGRect(x: x-rx, y: y-ry, width: rx*2, height: ry*2)
                mostra(CGPath(ellipseIn: ellisse, transform: nil), c, da: 5, in: ctx)
            case "poly":
                guard c.count > 1, let punti = c[1] as? [Any], punti.count >= 4 else { continue }
                let forma = CGMutablePath()
                forma.move(to: CGPoint(x: punti.numero(0), y: punti.numero(1)))
                for i in stride(from: 2, to: punti.count - 1, by: 2) {
                    forma.addLine(to: CGPoint(x: punti.numero(i), y: punti.numero(i+1)))
                }
                if c.numero(5) != 0 { forma.closeSubpath() }
                mostra(forma, c, da: 2, in: ctx)
            case "txt":
                scritta(c, ctx)
            case "save":
                ctx.saveGState()
                livelli += 1
            case "restore":
                if livelli > 0 {
                    ctx.restoreGState()
                    livelli -= 1
                }
            case "move":
                ctx.translateBy(x: c.numero(1), y: c.numero(2))
            case "scale":
                let x = c.numero(1, 1)
                ctx.scaleBy(x: x, y: c.numero(2, x))
            case "turn":
                ctx.rotate(by: c.numero(1))
            case "alpha":
                ctx.setAlpha(max(0, min(1, c.numero(1, 1))))
            // BEGIN stride
            case "cut":
                guard c.count > 1, let punti = c[1] as? [Any], punti.count >= 6 else { continue }
                // BEGIN romano745
                // Only consume an isolated cut / image / restore sequence.
                // Multi-image clips and other scene masks use the general path.
                if indice + 2 < comandi.count, comandi[indice+1].parola(0) == "img",
                   comandi[indice+2].parola(0) == "restore",
                   disegnaPezzo(punti, comandi[indice+1]) {
                    consumato = true
                    continue
                }
                // END romano745
                ctx.beginPath()
                ctx.move(to: CGPoint(x: punti.numero(0), y: punti.numero(1)))
                for i in stride(from: 2, to: punti.count - 1, by: 2) {
                    ctx.addLine(to: CGPoint(x: punti.numero(i), y: punti.numero(i+1)))
                }
                ctx.closePath()
                ctx.clip()
            // END stride
            case "clip":
                ctx.addPath(bordo(c.rettangolo(1), c.numero(5)))
                ctx.clip()
            default:
                break
            }
        }
        for _ in 0..<livelli { ctx.restoreGState() }
    }
}
