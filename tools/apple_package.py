"""Build the real Swift Playground projects in Xcode and launch their unmodified apps."""
import json
import plistlib
import shutil
import subprocess
import tempfile
import time
from pathlib import Path
from apple import ROOT, command, new_ipad, sim


def xcode(pkg, *args):
    run = subprocess.run(["xcodebuild", *args], cwd=pkg, timeout=360,
                         stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if run.returncode:
        print(run.stdout[-3000:], run.stderr[-3500:], flush=True)
        run.check_returncode()
    return run.stdout


def scheme(pkg, name):
    listing = json.loads(xcode(pkg, "-list", "-json"))
    schemes = (listing.get("workspace") or listing.get("project") or {}).get("schemes", [])
    for key in [name, pkg.stem]:
        if key in schemes:
            return key
    if len(schemes) == 1:
        return schemes[0]
    raise ValueError(f"No unique scheme for {name}: {schemes}")


def build(pkg, selected, dest, derived, sdk):
    options = ["-quiet", "-scheme", selected, "-configuration", "Debug",
               "-destination", dest, "-derivedDataPath", derived]
    if sdk == "iphoneos":
        options.append("CODE_SIGNING_ALLOWED=NO")
    xcode(pkg, *options, "build")
    apps = list((derived / "Build/Products" / ("Debug-" + sdk)).glob("*.app"))
    if len(apps) != 1:
        raise RuntimeError(f"Expected one built app for {pkg.name}: {apps}")
    app = apps[0]
    for source in (pkg / "Resources").iterdir():
        if not any(path.read_bytes() == source.read_bytes() for path in app.rglob(source.name)):
            raise ValueError(f"Missing or modified resource {source.name}")
    print("XCODE", sdk, selected, app.name, "resources OK", flush=True)
    return app


def smoke(device, app, temp, checker):
    info = plistlib.loads((app / "Info.plist").read_bytes())
    ident = info["CFBundleIdentifier"]
    if 2 not in info["UIDeviceFamily"]:
        raise RuntimeError("Missing iPad device family")
    sim("install", device, app)
    try:
        launch = sim("launch", device, ident)
        print(launch, flush=True)
        pid = launch.rsplit(":", 1)[-1].strip()
        for delay in [5, 6, 8]:
            time.sleep(delay)
            processes = sim("spawn", device, "launchctl", "list")
            if not any(row.split()[0:1] == [pid] and ident in row for row in processes.splitlines()):
                raise RuntimeError(f"App stopped after launch: {ident}")
            screenshot = temp / "screen.png"
            sim("io", device, "screenshot", screenshot)
            result = command(checker, screenshot)
            print("Display:", result, flush=True)
            if result.startswith("OK"):
                return
        raise RuntimeError("No visible artwork in the central area of the display")
    finally:
        sim("terminate", device, ident, check=False)
        sim("uninstall", device, ident, check=False)


def main():
    manifests = sorted((ROOT / "books").glob("*/book.json"))
    if len(manifests) != 7:
        raise RuntimeError("Expected seven volumes")
    print(command("xcodebuild", "-version"), flush=True)
    failed = []
    with tempfile.TemporaryDirectory() as work:
        checker = Path(work) / "check-screen"
        command("xcrun", "swiftc", ROOT / "tools/apple_screen.swift", "-o", checker)
        device = new_ipad()
        try:
            sim("bootstatus", device, "-b", timeout=300)
            for manifest in manifests:
                book = json.loads(manifest.read_bytes())
                name = book["package"]
                with tempfile.TemporaryDirectory(dir=work) as folder:
                    temp = Path(folder)
                    derived = temp / "DerivedData"
                    try:
                        pkg = temp / (name + ".swiftpm")
                        shutil.copytree(ROOT / "dist" / pkg.name, pkg)
                        selected = scheme(pkg, book["name"])
                    except Exception as exc:
                        print("FAIL manifest", name, exc, flush=True)
                        failed.append(name + " manifest")
                        continue
                    for sdk, dest in [("iphoneos", "generic/platform=iOS"),
                                      ("iphonesimulator", "platform=iOS Simulator,id=" + device)]:
                        try:
                            app = build(pkg, selected, dest, derived, sdk)
                            if sdk == "iphonesimulator":
                                smoke(device, app, temp, checker)
                            print("PASS", sdk, name, flush=True)
                        except Exception as exc:
                            print("FAIL", sdk, name, exc, flush=True)
                            failed.append(name + " " + sdk)
        finally:
            sim("shutdown", device, check=False)
            sim("delete", device, check=False)
    if failed:
        raise SystemExit("Failed package checks: " + ", ".join(failed))


if __name__ == "__main__":
    main()
