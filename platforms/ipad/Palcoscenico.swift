import UIKit
import QuartzCore

final class Palcoscenico: UIView {
    private let motore = Motore()
    private let matita = Disegnatore()
    private var collegamento: CADisplayLink?
    private var avviato: CFTimeInterval?
    private var trascorso: CFTimeInterval = 0
    private var area: CGRect = .zero
    private var scala: CGFloat = 1

    private struct Dito {
        var id: Int
        var punto: CGPoint
    }
    private var dita: [ObjectIdentifier: Dito] = [:]
    private var numeratore = 0
    var attivo = false {
        didSet { aggiornaCiclo() }
    }

    override init(frame: CGRect) {
        super.init(frame: frame)
        backgroundColor = UIColor(red: 0.045, green: 0.064, blue: 0.105, alpha: 1)
        isMultipleTouchEnabled = true
        isOpaque = true
        contentMode = .redraw
        NotificationCenter.default.addObserver(self, selector: #selector(liberaMemoria(_:)),
            name: UIApplication.didReceiveMemoryWarningNotification, object: nil)
    }

    required init?(coder: NSCoder) { return nil }

    @objc private func liberaMemoria(_ notifica: Notification) {
        matita.svuotaImmagini()
        if attivo { setNeedsDisplay() }
    }

    override func didMoveToWindow() {
        super.didMoveToWindow()
        aggiornaCiclo()
    }

    // Il tempo della storia si ferma quando l'utente passa a un'altra app.
    private var tempo: Double {
        let attuale = avviato.map { CACurrentMediaTime() - $0 } ?? 0
        return (trascorso + attuale) * 1000
    }

    private func aggiornaCiclo() {
        motore.primoPiano(attivo && window != nil)
        if attivo && window != nil {
            guard collegamento == nil else { return }
            avviato = CACurrentMediaTime()
            let link = CADisplayLink(target: self, selector: #selector(passaggio(_:)))
            link.preferredFramesPerSecond = 30
            link.add(to: .main, forMode: .common)
            collegamento = link
            setNeedsDisplay()
        } else {
            annullaDita()
            // Una sola chiamata quando la scena lascia il primo piano.
            if collegamento != nil { motore.sospendi() }
            if let avviato { trascorso += CACurrentMediaTime() - avviato }
            avviato = nil
            collegamento?.invalidate()
            collegamento = nil
        }
    }

    @objc private func passaggio(_ link: CADisplayLink) {
        if motore.aggiorna(tempo) || matita.problema != nil {
            setNeedsDisplay()
        }
    }

    override func layoutSubviews() {
        super.layoutSubviews()
        let spazio = bounds.inset(by: safeAreaInsets)
        guard spazio.width > 0, spazio.height > 0 else { return }
        let k = min(spazio.width / 1500, spazio.height / 1000)
        let nuova = CGRect(x: spazio.midX - 750 * k, y: spazio.midY - 500 * k,
                           width: 1500 * k, height: 1000 * k)
        if nuova != area {
            annullaDita()
            area = nuova
            scala = k
            setNeedsDisplay()
        }
    }

    override func draw(_ rect: CGRect) {
        guard let ctx = UIGraphicsGetCurrentContext(), !area.isEmpty else { return }
        if motore.comandi.isEmpty { _ = motore.aggiorna(tempo) }
        let comandi = motore.comandi
        if let problema = motore.problema ?? matita.problema {
            motore.primoPiano(false)
            collegamento?.isPaused = true
            let testo = "Impossibile aprire la scena.\n\n" + problema
            (testo as NSString).draw(in: area.insetBy(dx: 30, dy: 30),
                                     withAttributes: [.font: UIFont.systemFont(ofSize: 20), .foregroundColor: UIColor.white])
            return
        }
        ctx.interpolationQuality = .medium
        matita.sottofondo(comandi, in: bounds, scena: area, contesto: ctx)
        ctx.saveGState()
        ctx.clip(to: area)
        ctx.translateBy(x: area.minX, y: area.minY)
        ctx.scaleBy(x: scala, y: scala)
        matita.disegna(comandi, in: ctx)
        ctx.restoreGState()

        if bounds.height > bounds.width, bounds.maxY - area.maxY > 68 {
            let avviso = motore.suggerimentoRotazione as NSString
            let attributi: [NSAttributedString.Key: Any] = [
                .font: UIFont.systemFont(ofSize: min(18, bounds.width / 20), weight: .medium),
                .foregroundColor: UIColor.white.withAlphaComponent(0.82)
            ]
            let dimensione = avviso.size(withAttributes: attributi)
            avviso.draw(at: CGPoint(x: bounds.midX - dimensione.width / 2, y: area.maxY + 22),
                        withAttributes: attributi)
        }
    }

    // Lo stesso cambio di coordinate viene usato per il disegno e per ogni dito.
    // Un trascinamento iniziato sulla scena può terminare anche fuori dall'area.
    private func inoltra(_ tocchi: Set<UITouch>, _ tipo: String) {
        guard attivo, !area.isEmpty else { return }
        let ms = tempo
        for tocco in tocchi {
            let chiave = ObjectIdentifier(tocco)
            let p = tocco.location(in: self)
            let q = CGPoint(x: (p.x - area.minX) / scala, y: (p.y - area.minY) / scala)
            if tipo == "down" {
                guard area.contains(p) else { continue }
                numeratore += 1
                dita[chiave] = Dito(id: numeratore, punto: q)
            }
            guard let dito = dita[chiave] else { continue }
            motore.tocco(tipo, id: dito.id, posizione: q, ms: ms)
            if tipo == "up" || tipo == "cancel" {
                dita.removeValue(forKey: chiave)
            } else {
                dita[chiave]?.punto = q
            }
        }
    }

    private func annullaDita() {
        let ms = tempo
        for dito in dita.values {
            motore.tocco("cancel", id: dito.id, posizione: dito.punto, ms: ms)
        }
        dita.removeAll()
    }

    override func touchesBegan(_ touches: Set<UITouch>, with event: UIEvent?) {
        inoltra(touches, "down")
    }

    override func touchesMoved(_ touches: Set<UITouch>, with event: UIEvent?) {
        inoltra(touches, "move")
    }

    override func touchesEnded(_ touches: Set<UITouch>, with event: UIEvent?) {
        inoltra(touches, "up")
    }

    override func touchesCancelled(_ touches: Set<UITouch>, with event: UIEvent?) {
        inoltra(touches, "cancel")
    }
}
