// swift-tools-version: 5.9
import AppleProductTypes
import PackageDescription

let package = Package(
    name: "__PACKAGE__",
    platforms: [.iOS("17.0")],
    products: [
        .iOSApplication(
            name: "__TITLE__",
            targets: ["AppModule"],
            displayVersion: "1.0.0",
            bundleVersion: "802",
            appIcon: .placeholder(icon: .camera),
            accentColor: .presetColor(.orange),
            supportedDeviceFamilies: [.pad],
            supportedInterfaceOrientations: [
                .landscapeLeft, .landscapeRight, .portrait,
                .portraitUpsideDown(.when(deviceFamilies: [.pad]))
            ]
        )
    ],
    targets: [
        .executableTarget(
            name: "AppModule", path: ".",
            resources: [.process("Resources")]
        )
    ]
)
