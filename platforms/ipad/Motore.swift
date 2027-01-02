import Foundation
import CoreGraphics
import JavaScriptCore
import AVFoundation
import CryptoKit

// Swift Playground e Xcode possono impacchettare le risorse in modo diverso.
enum Risorse {
    struct Libro: Decodable {
        let storage: String?
        let sheets: [String]?
        let music: String?

        var chiave: String {
            if let storage, !storage.isEmpty { return storage }
            return (Bundle.main.bundleIdentifier ?? ProcessInfo.processInfo.processName) + ".partita.v1"
        }
    }

    static let libro: Libro = {
        guard let url = file("book", "json"), let dati = try? Data(contentsOf: url),
              let libro = try? JSONDecoder().decode(Libro.self, from: dati) else {
            return Libro(storage: nil, sheets: nil, music: nil)
        }
        return libro
    }()

    private static let pacchetti: [Bundle] = {
        let allegati = Bundle.main.urls(forResourcesWithExtension: "bundle", subdirectory: nil) ?? []
        return [Bundle.main] + allegati.compactMap { Bundle(url: $0) }
    }()

    static func file(_ nome: String, _ estensione: String) -> URL? {
        for pacchetto in pacchetti {
            if let url = pacchetto.url(forResource: nome, withExtension: estensione)
                ?? pacchetto.url(forResource: nome, withExtension: estensione, subdirectory: "Resources") {
                return url
            }
        }
        return nil
    }
}

// Il gioco resta proprietario del formato JSON. Ogni libro dispone di un
// salvataggio automatico (0) e tre posizioni manuali del tutto indipendenti.
private final class ArchivioPartite {
    private let chiave = Risorse.libro.chiave
    private let file = FileManager.default

    // Anche una chiave contenente barre o accenti produce una singola cartella.
    private lazy var cartella: URL? = {
        guard let base = file.urls(for: .applicationSupportDirectory, in: .userDomainMask).first else { return nil }
        let nome = SHA256.hash(data: Data(chiave.utf8)).map { String(format: "%02x", $0) }.joined()
        return base.appendingPathComponent("Avventure", isDirectory: true)
            .appendingPathComponent(nome, isDirectory: true)
    }()

    private struct Copia: Codable {
        let libro: String
        let indice: Int
        let partita: Data
        let impronta: Data
    }

    private func indirizzo(_ indice: Int) -> URL? {
        guard (0...3).contains(indice) else { return nil }
        return cartella?.appendingPathComponent(indice == 0 ? "auto.plist" : "manuale-\(indice).plist")
    }

    // Un registro per volume, indipendente dalle quattro partite. Solo un file
    // assente equivale a un registro nuovo. Un errore conserva la copia su disco.
    private var registro: URL? { cartella?.appendingPathComponent("commenti-73.json") }

    func leggiCommenti() -> String {
        guard let url = registro else { return "!" }
        do {
            let dati = try Data(contentsOf: url)
            guard !dati.isEmpty, let testo = String(data: dati, encoding: .utf8) else { return "!" }
            return testo
        } catch let errore as CocoaError where errore.code == .fileReadNoSuchFile {
            return ""
        } catch {
            return "!"
        }
    }

    func scriviCommenti(_ testo: String) -> Bool {
        guard let url = registro else { return false }
        let dati = Data(testo.utf8)
        do {
            guard try JSONSerialization.jsonObject(with: dati) is [String: Any] else { return false }
            try file.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
            try dati.write(to: url, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])
            return true
        } catch {
            return false
        }
    }

    // Controllo strutturale prima di sostituire una partita leggibile.
    // Le regole relative alle singole scene vengono applicate da boot().
    private func valida(_ dati: Data) -> Bool {
        guard let radice = try? JSONSerialization.jsonObject(with: dati) as? [String: Any] else { return false }
        let stato = (radice["S"] as? [String: Any]) ?? radice
        guard let id = stato["id"] as? String, !id.isEmpty, stato["room"] is String,
              stato["x"] is NSNumber, stato["y"] is NSNumber, stato["rev"] is NSNumber,
              stato["flags"] is [String: Any], stato["memory"] is [String: Any],
              stato["seen"] is [String: Any], stato["bag"] is [String],
              stato["log"] is [[String]], stato["notes"] is [String],
              stato["newItems"] is [String] else { return false }
        return true
    }

    private func leggi(_ url: URL, indice: Int) -> (testo: String, copia: Data)? {
        guard let dati = try? Data(contentsOf: url),
              let copia = try? PropertyListDecoder().decode(Copia.self, from: dati),
              copia.libro == chiave, copia.indice == indice,
              copia.impronta == Data(SHA256.hash(data: copia.partita)),
              let testo = String(data: copia.partita, encoding: .utf8) else { return nil }
        return (testo, dati)
    }

    func riprendi(_ indice: Int) -> String {
        if let url = indirizzo(indice) {
            let riserva = url.appendingPathExtension("bak")
            if let copia = leggi(url, indice: indice) ?? leggi(riserva, indice: indice) {
                return copia.testo
            }
            // Una posizione danneggiata richiede conferma prima di
            // essere sovrascritta. La stringa vuota identifica solo quelle libere.
            if file.fileExists(atPath: url.path) || file.fileExists(atPath: riserva.path) {
                return "null"
            }
        }
        // Il valore precedente resta intatto anche se la migrazione fallisce.
        guard indice == 0, let testo = UserDefaults.standard.string(forKey: chiave),
              valida(Data(testo.utf8)) else { return "" }
        _ = scrivi(testo, indice: 0)
        return testo
    }

    func scrivi(_ testo: String, indice: Int) -> Bool {
        let dati = Data(testo.utf8)
        guard let url = indirizzo(indice), valida(dati) else { return false }
        do {
            try file.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
            let opzioni: Data.WritingOptions = [.atomic, .completeFileProtectionUntilFirstUserAuthentication]
            let precedente = leggi(url, indice: indice)
            if precedente?.testo == testo { return true }
            let copia = Copia(libro: chiave, indice: indice, partita: dati,
                              impronta: Data(SHA256.hash(data: dati)))
            let codificata = try PropertyListEncoder().encode(copia)
            let archivio7 = url.appendingPathExtension("before8")
            if let precedente, !file.fileExists(atPath: archivio7.path),
               let json = try? JSONSerialization.jsonObject(with: Data(precedente.testo.utf8)) as? [String: Any],
               json["edition8"] == nil {
                try precedente.copia.write(to: archivio7, options: opzioni)
            }
            // Una copia corrotta non deve mai sostituire la riserva valida.
            let riserva = url.appendingPathExtension("bak")
            if let precedente {
                try precedente.copia.write(to: riserva, options: opzioni)
            }
            try codificata.write(to: url, options: opzioni)
            // Al primo salvataggio il file principale è già confermato.
            if precedente == nil && leggi(riserva, indice: indice) == nil {
                try? codificata.write(to: riserva, options: opzioni)
            }
            return true
        } catch {
            return false
        }
    }
}

// One player per sound. Restore loops, never one-shots, when the app returns.
private final class Musica {
    private var players: [String: AVAudioPlayer] = [:]
    private var levels: [String: Float] = [:]
    private var foreground = false
    private var started = false

    func primoPiano(_ attiva: Bool) {
        foreground = attiva
        if !attiva {
            for player in players.values { player.pause() }
        } else { resume() }
    }

    func interazione() {
        if !started {
            try? AVAudioSession.sharedInstance().setCategory(.ambient, mode: .default)
            started = true
        }
        resume()
    }

    private func resume() {
        guard foreground && started else { return }
        let cached = levels
        for (key, value) in cached where value > 0 && players[key]?.isPlaying != true {
            adjust(key, Double(value))
        }
    }

    func adjust(_ key: String, _ amount: Double) {
        if key == "stopEffects" {
            for (name, player) in players where levels[name] == nil { player.stop() }
            return
        }
        let volume = Float(max(0, min(1, amount)))
        let loop = ["music", "sea", "wind"].contains(key)
        if loop { levels[key] = volume }
        guard started && foreground && volume > 0 else {
            players[key]?.pause()
            return
        }
        if players[key] == nil {
            let name = key == "music" ? (Risorse.libro.music ?? "") : key
            guard let url = Risorse.file(name, key == "music" ? "mp3" : "wav"),
                  let player = try? AVAudioPlayer(contentsOf: url) else { return }
            player.numberOfLoops = loop ? -1 : 0
            player.volume = 0
            players[key] = player
        }
        guard let player = players[key] else { return }
        if !loop { player.currentTime = 0 }
        if !player.isPlaying { player.play() }
        player.setVolume(volume, fadeDuration: loop ? 0.36 : 0)
    }
}

// La sceneggiatura locale gestisce lo stato e restituisce per ogni fotogramma
// un elenco di comandi. Disegno, ciclo di vita, tocchi e archivio restano in iPadOS.
final class Motore {
    private let archivio = ArchivioPartite()
    private let contesto: JSContext? = JSContext()
    private let musica = Musica()
    private var input: JSValue?
    private var fotogramma: JSValue?
    private var checkpoint: JSValue?
    private(set) var problema: String?
    var apriCommento: ((String, String, String, String) -> Bool)?
    var esportaCommenti: ((String, String, String) -> Bool)?

    init() {
        guard let js = contesto else {
            problema = "Impossibile inizializzare il motore del gioco."
            return
        }
        guard let url = Risorse.file("gioco", "js"),
              let sorgente = try? String(contentsOf: url, encoding: .utf8) else {
            problema = "Il progetto non contiene la risorsa gioco.js."
            return
        }
        js.exceptionHandler = { [weak self] _, errore in
            self?.problema = errore?.toString() ?? "Errore nella scena."
        }
        let salva: @convention(block) (String) -> Bool = { [weak self] testo in
            guard let self else { return false }
            return self.archivio.scrivi(testo, indice: 0)
        }
        let scrivi: @convention(block) (Double, String) -> Bool = { [weak self] posizione, testo in
            guard let indice = Int(exactly: posizione), (1...3).contains(indice) else { return false }
            return self?.archivio.scrivi(testo, indice: indice) ?? false
        }
        let leggi: @convention(block) (Double) -> String = { [weak self] posizione in
            guard let indice = Int(exactly: posizione), (1...3).contains(indice) else { return "" }
            return self?.archivio.riprendi(indice) ?? ""
        }
        let sound: @convention(block) (String, Double) -> Void = { [weak self] key, volume in
            self?.musica.adjust(key, volume)
        }
        js.setObject(sound, forKeyedSubscript: "audioBus" as NSString)
        js.setObject(salva, forKeyedSubscript: "persist" as NSString)
        js.setObject(scrivi, forKeyedSubscript: "writeSlot" as NSString)
        js.setObject(leggi, forKeyedSubscript: "readSlot" as NSString)
        let leggiNote: @convention(block) () -> String = { [weak self] in
            self?.archivio.leggiCommenti() ?? "!"
        }
        let scriviNote: @convention(block) (String) -> Bool = { [weak self] testo in
            self?.archivio.scriviCommenti(testo) ?? false
        }
        let editor: @convention(block) (String, String, String, String) -> Bool = {
            [weak self] titolo, contesto, bozza, lingua in
            self?.apriCommento?(titolo, contesto, bozza, lingua) ?? false
        }
        let esporta: @convention(block) (String, String, String) -> Bool = {
            [weak self] nome, testo, lingua in
            self?.esportaCommenti?(nome, testo, lingua) ?? false
        }
        js.setObject(leggiNote, forKeyedSubscript: "reviewRead73" as NSString)
        js.setObject(scriviNote, forKeyedSubscript: "reviewWrite73" as NSString)
        js.setObject(editor, forKeyedSubscript: "reviewEditor73" as NSString)
        js.setObject(esporta, forKeyedSubscript: "reviewExport73" as NSString)
        js.evaluateScript(sorgente, withSourceURL: url)
        guard problema == nil else { return }
        guard let avvio = js.evaluateScript("typeof boot === 'function' ? boot : null"), !avvio.isNull,
              let eventi = js.evaluateScript("typeof event === 'function' ? event : null"), !eventi.isNull,
              let scena = js.evaluateScript("typeof frame === 'function' ? frame : null"), !scena.isNull else {
            problema = "La sceneggiatura non contiene tutte le funzioni richieste."
            return
        }
        input = eventi
        fotogramma = scena
        if let funzione = js.evaluateScript("typeof checkpoint === 'function' ? checkpoint : null"), !funzione.isNull {
            checkpoint = funzione
        }
        let partita = archivio.riprendi(0)
        _ = avvio.call(withArguments: [partita])
    }

    func primoPiano(_ attiva: Bool) {
        musica.primoPiano(attiva && problema == nil)
    }

    func salvaCommento(_ testo: String) -> Bool {
        guard problema == nil, let funzione = contesto?.objectForKeyedSubscript("reviewSubmit73"),
              !funzione.isUndefined, !funzione.isNull else { return false }
        return funzione.call(withArguments: [testo])?.toBool() == true
    }

    func annullaCommento() {
        guard let funzione = contesto?.objectForKeyedSubscript("reviewCancel73"),
              !funzione.isUndefined, !funzione.isNull else { return }
        _ = funzione.call(withArguments: [])
    }

    func sospendi() {
        guard problema == nil else { return }
        _ = checkpoint?.call(withArguments: [])
    }

    func tocco(_ tipo: String, id: Int, posizione: CGPoint, ms: Double) {
        guard problema == nil else { return }
        if tipo == "down" { musica.interazione() }
        let argomenti: [Any] = [tipo, id, Double(posizione.x), Double(posizione.y), ms]
        _ = input?.call(withArguments: argomenti)
    }

    var suggerimentoRotazione: String {
        if contesto?.evaluateScript("S.lang")?.toString() == "en" {
            return "Rotate your iPad for a larger view"
        }
        return "Ruota l’iPad per ingrandire la scena"
    }

    private var ultimo = ""
    private(set) var comandi: [[Any]] = []

    // Una schermata ferma continua a ricevere eventi e ad aggiornare i timer,
    // ma non richiede una nuova decodifica JSON o un ridisegno ogni 33 ms.
    func aggiorna(_ ms: Double) -> Bool {
        guard problema == nil else { return true }
        guard let testo = fotogramma?.call(withArguments: [ms])?.toString() else {
            if problema == nil { problema = "Fotogramma mancante." }
            return true
        }
        guard testo != ultimo else { return false }
        guard let lista = try? JSONSerialization.jsonObject(with: Data(testo.utf8)) as? [[Any]] else {
            if problema == nil { problema = "Fotogramma non valido." }
            return true
        }
        ultimo = testo
        comandi = lista
        return true
    }
}
