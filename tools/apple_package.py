"""Build the real Swift Playground projects in Xcode and launch their unmodified apps."""
import argparse
import json
import os
import plistlib
import shutil
import subprocess
import tempfile
import time
from pathlib import Path
from apple import ROOT, command, launch_installed, new_ipad, sim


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
    sim("install", device, app, timeout=600)
    try:
        launch = launch_installed(device, ident)
        print(launch, flush=True)
        pid = int(launch.rsplit(":", 1)[-1].strip())
        # The Simulator app is a process on the host. Require the exact PID
        # returned by simctl to stay alive on both sides of each capture.
        until = time.monotonic() + 240
        while time.monotonic() < until:
            time.sleep(6)
            os.kill(pid, 0)
            screenshot = temp / "screen.png"
            sim("io", device, "screenshot", screenshot)
            result = command(checker, screenshot)
            os.kill(pid, 0)
            print("Display:", result, flush=True)
            if result.startswith("OK"):
                return
        raise RuntimeError("No visible artwork in the central area of the display")
    finally:
        # Keep a stalled cleanup command from masking launch or screen errors.
        for operation in ("terminate", "uninstall"):
            try:
                sim(operation, device, ident, check=False, timeout=40)
            except subprocess.TimeoutExpired:
                print(operation, "timed out for", ident, flush=True)


def run_phase(manifests, sdk, device=None, checker=None, staging=None):
    dest = "generic/platform=iOS" if sdk == "iphoneos" else "platform=iOS Simulator,id=" + device
    failed = []
    built = []
    for manifest in manifests:
        book = json.loads(manifest.read_bytes())
        name = book["package"]
        with tempfile.TemporaryDirectory() as folder:
            temp = Path(folder)
            try:
                pkg = temp / (name + ".swiftpm")
                shutil.copytree(ROOT / "dist" / pkg.name, pkg)
                selected = scheme(pkg, book["name"])
                app = build(pkg, selected, dest, temp / "DerivedData", sdk)
                if sdk == "iphonesimulator":
                    output = staging / name
                    output.mkdir()
                    copied = output / app.name
                    shutil.move(app, copied)
                    built.append((name, copied))
                else:
                    print("PASS", sdk, name, flush=True)
            except Exception as exc:
                print("FAIL", sdk, name, exc, flush=True)
                failed.append(name + " " + sdk)
    # Compile before booting the simulator. The compiler and simulator
    # otherwise compete for RAM on the hosted Intel runners.
    if built:
        sim("bootstatus", device, "-b", timeout=600)
        for name, app in built:
            try:
                smoke(device, app, app.parent, checker)
                print("PASS", sdk, name, flush=True)
            except Exception as exc:
                print("FAIL", sdk, name, exc, flush=True)
                failed.append(name + " " + sdk)
    return failed


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--only", choices=["device", "simulator"])
    subset = parser.add_mutually_exclusive_group()
    subset.add_argument("--sequels", action="store_true", help="Run only volumes II to VII")
    subset.add_argument("--pilots", action="store_true", help="Run only volumes II and III")
    subset.add_argument("--nono", action="store_true", help="Run only Volume III")
    subset.add_argument("--romano", action="store_true", help="Run only Volume II")
    args = parser.parse_args()
    manifests = sorted((ROOT / "books").glob("*/book.json"))
    if len(manifests) != 7:
        raise RuntimeError("Expected seven volumes")
    if args.sequels:
        manifests = manifests[1:]
    if args.pilots:
        manifests = manifests[1:3]
    if args.nono:
        manifests = manifests[2:3]
    if args.romano:
        manifests = manifests[1:2]
    print(command("xcodebuild", "-version"), flush=True)
    failed = []
    if args.only != "simulator":
        failed.extend(run_phase(manifests, "iphoneos"))
    if args.only != "device":
        with tempfile.TemporaryDirectory() as work:
            checker = Path(work) / "check-screen"
            command("xcrun", "swiftc", ROOT / "tools/apple_screen.swift", "-o", checker)
            device = new_ipad(prefer_standard=True)
            try:
                failed.extend(run_phase(manifests, "iphonesimulator", device, checker, Path(work)))
            finally:
                sim("shutdown", device, check=False)
                sim("delete", device, check=False)
    if failed:
        raise SystemExit("Failed package checks: " + ", ".join(failed))


if __name__ == "__main__":
    main()
