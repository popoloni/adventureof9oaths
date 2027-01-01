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
        motore.apriCommento = { [weak self] titolo, contesto, bozza, lingua in
            guard let self, let ospite = self.ospite else { return false }
            let editor = EditorCommento(motore: self.motore, titolo: titolo, contesto: contesto,
                                       bozza: bozza, inglese: lingua == "en")
            ospite.present(editor, animated: true)
            return true
        }
        motore.esportaCommenti = { [weak self] nome, testo, lingua in
            self?.condividi(nome: nome, testo: testo, inglese: lingua == "en") ?? false
        }
        NotificationCenter.default.addObserver(self, selector: #selector(liberaMemoria(_:)),
            name: UIApplication.didReceiveMemoryWarningNotification, object: nil)
    }

    required init?(coder: NSCoder) { return nil }

    // Presentiamo solo nella finestra del volume che ha ricevuto il tocco.
    private var ospite: UIViewController? {
        guard attivo, let radice = window?.rootViewController, radice.viewIfLoaded?.window != nil,
              radice.presentedViewController == nil, !radice.isBeingDismissed else { return nil }
        return radice
    }

    private func condividi(nome: String, testo: String, inglese: Bool) -> Bool {
        guard let ospite, !testo.isEmpty, nome.hasSuffix(".txt"), !nome.contains("/"),
              !nome.contains("\\"), !nome.contains("\0") else { return false }
        let file = FileManager.default
        let cartella = file.temporaryDirectory.appendingPathComponent(UUID().uuidString, isDirectory: true)
        let documento = cartella.appendingPathComponent(nome)
        do {
            try file.createDirectory(at: cartella, withIntermediateDirectories: false)
            try Data(testo.utf8).write(to: documento, options: .atomic)
        } catch {
            try? file.removeItem(at: cartella)
            return false
        }
        let foglio = UIActivityViewController(activityItems: [documento], applicationActivities: nil)
        if let finestra = foglio.popoverPresentationController {
            finestra.sourceView = self
            finestra.sourceRect = CGRect(x: bounds.midX, y: bounds.midY, width: 1, height: 1)
            finestra.permittedArrowDirections = []
        }
        foglio.completionWithItemsHandler = { [weak self] _, _, _, errore in
            try? FileManager.default.removeItem(at: cartella)
            guard errore != nil else { return }
            DispatchQueue.main.async {
                let avviso = UIAlertController(
                    title: inglese ? "Export failed" : "Esportazione non riuscita",
                    message: inglese ? "Your comments are still saved. Please try again."
                                    : "I commenti sono ancora salvati. Riprova.",
                    preferredStyle: .alert)
                avviso.addAction(UIAlertAction(title: "OK", style: .default))
                self?.ospite?.present(avviso, animated: true)
            }
        }
        ospite.present(foglio, animated: true)
        return true
    }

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

// L'editor è sopra il gioco, non parte della mappa dei tocchi. Il motore
// congela la scena e ne conserva il contesto fino a Salva o Annulla.
private final class EditorCommento: UIViewController, UITextViewDelegate {
    private let motore: Motore
    private let titolo: String
    private let contesto: String
    private let bozza: String
    private let inglese: Bool
    private let testo = UITextView()
    private let conteggio = UILabel()
    private let salva = UIButton(type: .system)
    // BEGIN editor746
    private let tasti = UIStackView()
    private let modo = UIButton(type: .system)
    private var altezzaMassima: NSLayoutConstraint!
    private var maiuscole = false
    private var simboli = false
    // END editor746
    private let oro = UIColor(red: 0.94, green: 0.78, blue: 0.51, alpha: 1)
    private let acqua = UIColor(red: 0.66, green: 0.86, blue: 0.84, alpha: 1)
    private let notte = UIColor(red: 0.03, green: 0.10, blue: 0.15, alpha: 1)

    init(motore: Motore, titolo: String, contesto: String, bozza: String, inglese: Bool) {
        self.motore = motore
        self.titolo = titolo
        self.contesto = contesto
        self.bozza = bozza
        self.inglese = inglese
        super.init(nibName: nil, bundle: nil)
        modalPresentationStyle = .overFullScreen
        modalTransitionStyle = .crossDissolve
        isModalInPresentation = true
    }

    required init?(coder: NSCoder) { return nil }

    override func viewDidLoad() {
        super.viewDidLoad()
        overrideUserInterfaceStyle = .dark
        view.backgroundColor = UIColor.black.withAlphaComponent(0.54)
        view.accessibilityViewIsModal = true
        let intestazione = UILabel()
        intestazione.font = UIFont(name: "Georgia-Bold", size: 23) ?? .boldSystemFont(ofSize: 23)
        intestazione.text = titolo
        intestazione.textColor = oro
        intestazione.adjustsFontSizeToFitWidth = true
        intestazione.minimumScaleFactor = 0.72
        intestazione.accessibilityTraits.insert(.header)
        let scena = UILabel()
        scena.font = .systemFont(ofSize: 16, weight: .medium)
        scena.textColor = acqua
        scena.text = contesto
        scena.numberOfLines = 2
        scena.setContentCompressionResistancePriority(.defaultLow, for: .vertical)
        testo.accessibilityIdentifier = "review73.text"
        testo.accessibilityLabel = inglese ? "Scene comment" : "Commento alla scena"
        testo.text = bozza
        testo.textContainerInset = UIEdgeInsets(top: 12, left: 10, bottom: 12, right: 10)
        testo.font = .systemFont(ofSize: 19)
        testo.textColor = .white
        testo.backgroundColor = UIColor.white.withAlphaComponent(0.07)
        testo.tintColor = oro
        testo.layer.cornerRadius = 9
        testo.layer.borderColor = acqua.withAlphaComponent(0.6).cgColor
        testo.layer.borderWidth = 1
        testo.delegate = self
        let annulla = UIButton(type: .system)
        annulla.configuration = .plain()
        annulla.configuration?.title = inglese ? "Cancel" : "Annulla"
        annulla.tintColor = acqua
        annulla.addTarget(self, action: #selector(esci), for: .touchUpInside)
        conteggio.font = .monospacedDigitSystemFont(ofSize: 14, weight: .regular)
        conteggio.textAlignment = .center
        conteggio.adjustsFontSizeToFitWidth = true
        conteggio.minimumScaleFactor = 0.72
        conteggio.setContentCompressionResistancePriority(.defaultLow, for: .horizontal)
        salva.configuration = .filled()
        salva.configuration?.title = inglese ? "Save" : "Salva"
        salva.configuration?.baseForegroundColor = notte
        salva.configuration?.baseBackgroundColor = oro
        salva.accessibilityIdentifier = "review73.save"
        salva.addTarget(self, action: #selector(registra), for: .touchUpInside)
        let barra = UIStackView(arrangedSubviews: [annulla, conteggio, salva])
        barra.spacing = 6
        let pannello = UIStackView(arrangedSubviews: [intestazione, scena, testo, barra])
        // BEGIN editor746
        let incollaConfig = UIPasteControl.Configuration()
        incollaConfig.displayMode = .iconOnly
        let incolla = UIPasteControl(configuration: incollaConfig)
        incolla.target = testo
        incolla.accessibilityIdentifier = "review746.paste"
        barra.insertArrangedSubview(incolla, at: 1)
        modo.accessibilityIdentifier = "review746.keyboard"
        modo.setTitle(inglese ? "Keyboard" : "Tastiera", for: .normal)
        modo.tintColor = oro
        modo.titleLabel?.adjustsFontSizeToFitWidth = true
        modo.addTarget(self, action: #selector(cambiaTastiera), for: .touchUpInside)
        barra.insertArrangedSubview(modo, at: 2)
        tasti.axis = .vertical
        tasti.distribution = .fillEqually
        tasti.spacing = 4
        tasti.isHidden = true
        pannello.insertArrangedSubview(tasti, at: 3)
        altezzaMassima = pannello.heightAnchor.constraint(lessThanOrEqualToConstant: 420)
        let righe = tasti.heightAnchor.constraint(equalToConstant: 188)
        righe.priority = UILayoutPriority(800)
        let minimo = testo.heightAnchor.constraint(greaterThanOrEqualToConstant: 64)
        minimo.priority = UILayoutPriority(900)
        NSLayoutConstraint.activate([righe, minimo, incolla.widthAnchor.constraint(equalToConstant: 44)])
        // END editor746
        pannello.translatesAutoresizingMaskIntoConstraints = false
        pannello.axis = .vertical
        pannello.spacing = 10
        pannello.isLayoutMarginsRelativeArrangement = true
        pannello.directionalLayoutMargins = NSDirectionalEdgeInsets(top: 18, leading: 18, bottom: 14, trailing: 18)
        pannello.backgroundColor = notte
        pannello.layer.cornerRadius = 16
        pannello.layer.borderWidth = 1
        pannello.layer.borderColor = oro.cgColor
        view.addSubview(pannello)

        // La guida segue la tastiera anche quando si ruota l'iPad a metà nota.
        let spazio = UILayoutGuide()
        view.addLayoutGuide(spazio)
        let bordo = view.safeAreaLayoutGuide
        let larghezza = pannello.widthAnchor.constraint(equalTo: spazio.widthAnchor)
        let altezza = pannello.heightAnchor.constraint(equalTo: spazio.heightAnchor)
        larghezza.priority = .defaultHigh
        altezza.priority = .defaultHigh
        NSLayoutConstraint.activate([
            spazio.topAnchor.constraint(equalTo: bordo.topAnchor, constant: 8),
            spazio.bottomAnchor.constraint(equalTo: view.keyboardLayoutGuide.topAnchor, constant: -8),
            spazio.leadingAnchor.constraint(equalTo: bordo.leadingAnchor, constant: 10),
            spazio.trailingAnchor.constraint(equalTo: bordo.trailingAnchor, constant: -10),
            pannello.centerXAnchor.constraint(equalTo: spazio.centerXAnchor),
            pannello.centerYAnchor.constraint(equalTo: spazio.centerYAnchor),
            pannello.widthAnchor.constraint(lessThanOrEqualToConstant: 624),
        // BEGIN editor746
            altezzaMassima,
        // ELSE editor746
            pannello.heightAnchor.constraint(lessThanOrEqualToConstant: 420),
        // END editor746
            pannello.widthAnchor.constraint(lessThanOrEqualTo: spazio.widthAnchor),
            pannello.heightAnchor.constraint(lessThanOrEqualTo: spazio.heightAnchor),
            barra.heightAnchor.constraint(equalToConstant: 44),
            salva.widthAnchor.constraint(greaterThanOrEqualToConstant: 82),
            larghezza, altezza
        ])
        textViewDidChange(testo)
    }

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        // BEGIN editor746
        // Playgrounds può completare il passaggio alla finestra del gioco
        // dopo la presentazione della finestra modale.
        DispatchQueue.main.async { [weak self] in
            guard let self, self.view.window != nil, !self.isBeingDismissed else { return }
            self.testo.becomeFirstResponder()
        }
        // ELSE editor746
        testo.becomeFirstResponder()
        // END editor746
    }

    // BEGIN editor746
    // Il cursore può essere visibile anche senza tastiera software. I tasti
    // qui sotto appartengono al pannello, indipendentemente da iPadOS.
    @objc private func cambiaTastiera() {
        let interna = tasti.isHidden
        if interna && tasti.arrangedSubviews.isEmpty { preparaTasti() }
        testo.unmarkText()
        testo.inputView = interna ? UIView(frame: .zero) : nil
        if testo.isFirstResponder { testo.reloadInputViews() }
        else { testo.becomeFirstResponder() }
        tasti.isHidden = !interna
        altezzaMassima.constant = interna ? 612 : 420
        modo.setTitle(interna ? (inglese ? "Hide" : "Nascondi") : (inglese ? "Keyboard" : "Tastiera"), for: .normal)
        testo.scrollRangeToVisible(testo.selectedRange)
    }

    private func preparaTasti() {
        tasti.arrangedSubviews.forEach { $0.removeFromSuperview() }
        let lettere = simboli ? ["1234567890", "àèéìòù():", "⇧!?-/@;\"⌫"] : ["qwertyuiop", "asdfghjkl", "⇧zxcvbnm⌫"]
        var righe = lettere.map { riga in riga.map { maiuscole ? $0.uppercased() : String($0) } }
        righe.append([simboli ? "ABC" : "123", "'", inglese ? "Space" : "Spazio", ",", ".", "↵"])
        for riga in righe {
            let fila = UIStackView()
            fila.spacing = 4
            fila.distribution = .fillEqually
            for carattere in riga {
                let tasto = UIButton(type: .system)
                tasto.setTitle(carattere, for: .normal)
                tasto.accessibilityIdentifier = "review746.key." + carattere
                if carattere == "⌫" { tasto.accessibilityLabel = inglese ? "Delete" : "Cancella" }
                if carattere == "⇧" { tasto.accessibilityLabel = inglese ? "Shift" : "Maiuscole" }
                if carattere == "↵" { tasto.accessibilityLabel = inglese ? "Return" : "A capo" }
                tasto.titleLabel?.font = .systemFont(ofSize: 19, weight: .medium)
                tasto.titleLabel?.adjustsFontSizeToFitWidth = true
                tasto.tintColor = carattere == "⇧" && maiuscole ? oro : .white
                tasto.backgroundColor = acqua.withAlphaComponent(0.15)
                tasto.layer.cornerRadius = 6
                tasto.addTarget(self, action: #selector(scrivi(_:)), for: .touchUpInside)
                fila.addArrangedSubview(tasto)
            }
            tasti.addArrangedSubview(fila)
        }
    }

    @objc private func scrivi(_ tasto: UIButton) {
        guard let t = tasto.currentTitle else { return }
        switch t {
        case "⇧": maiuscole.toggle(); preparaTasti(); return
        case "123", "ABC": simboli.toggle(); preparaTasti(); return
        case "⌫": testo.deleteBackward()
        case "↵": testo.insertText("\n")
        case "Spazio", "Space": testo.insertText(" ")
        default: testo.insertText(t)
        }
        textViewDidChange(testo)
        testo.scrollRangeToVisible(testo.selectedRange)
    }

    // END editor746
    func textViewDidChange(_ textView: UITextView) {
        let n = textView.text.utf16.count
        conteggio.text = "\(n) / 5000"
        conteggio.textColor = n > 5000 ? .systemRed : acqua
        salva.isEnabled = n <= 5000 && !textView.text.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
    }

    @objc private func registra() {
        guard salva.isEnabled else { return }
        guard motore.salvaCommento(testo.text.trimmingCharacters(in: .whitespacesAndNewlines)) else {
            let avviso = UIAlertController(
                title: inglese ? "Comment not saved" : "Commento non salvato",
                message: inglese ? "Copy the text before closing the editor or try saving again."
                                : "Copia il testo prima di chiudere l’editor oppure riprova a salvare.",
                preferredStyle: .alert)
            avviso.addAction(UIAlertAction(title: "OK", style: .default))
            present(avviso, animated: true)
            return
        }
        salva.isEnabled = false
        dismiss(animated: true)
    }

    private func annulla() {
        motore.annullaCommento()
        // Chiude l'editor anche se l'avviso di conferma si sta ancora ritirando.
        presentingViewController?.dismiss(animated: true)
    }

    @objc private func esci() {
        guard testo.text != bozza else { annulla(); return }
        let avviso = UIAlertController(
            title: inglese ? "Discard changes?" : "Scartare le modifiche?",
            message: nil, preferredStyle: .alert)
        avviso.addAction(UIAlertAction(title: inglese ? "Keep editing" : "Continua a scrivere", style: .cancel))
        avviso.addAction(UIAlertAction(title: inglese ? "Discard" : "Scarta",
                                       style: .destructive) { [weak self] _ in self?.annulla() })
        present(avviso, animated: true)
    }
}
