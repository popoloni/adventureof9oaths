import SwiftUI
import UIKit

@main
struct AdventureApp: App {
    var body: some Scene {
        WindowGroup {
            TavoloDiGioco()
                .ignoresSafeArea()
                .statusBarHidden(true)
                .persistentSystemOverlays(.hidden)
        }
    }
}

private struct TavoloDiGioco: UIViewRepresentable {
    @Environment(\.scenePhase) private var stato

    func makeUIView(context: Context) -> Palcoscenico {
        Palcoscenico(frame: .zero)
    }

    func updateUIView(_ vista: Palcoscenico, context: Context) {
        vista.attivo = stato == .active
    }

    static func dismantleUIView(_ vista: Palcoscenico, coordinator: ()) {
        vista.attivo = false
    }
}
