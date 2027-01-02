#!/usr/bin/env python3
"""Check all seven native builds with Xcode on a macOS runner.

Run tools/build.py all first. Compile and link unmodified Swift sources for
physical iPad hardware (unsigned), then run a separately instrumented copy on
a disposable iPad Simulator. No signing identity or connected device required.
"""
import argparse
import hashlib
import json
import os
import platform
import plistlib
import re
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MINIMUM = 17


def command(*args, timeout=180, check=True):
    p = subprocess.run(args, stdout=subprocess.PIPE, text=True, timeout=timeout, check=check)
    return p.stdout.strip()


def sim(*args, **kwargs):
    return command("xcrun", "simctl", *args, **kwargs)


def launch_installed(device, ident):
    # simctl install and get_app_container can both succeed before FrontBoard
    # sees the new app. Only retry this explicit pre-launch registration race.
    for delay in (0, 2, 5, 10, 20):
        if delay:
            print("Waiting for FrontBoard to register", ident, flush=True)
            time.sleep(delay)
        proc = subprocess.run(["xcrun", "simctl", "launch", device, ident],
                              capture_output=True, text=True, timeout=360)
        if proc.returncode == 0:
            return proc.stdout.strip()
        print(proc.stderr, file=sys.stderr, flush=True)
        if "unknown to FrontBoard" not in proc.stderr or "NotFound" not in proc.stderr:
            proc.check_returncode()
    proc.check_returncode()


def project_digest(folder):
    """Fingerprint the Swift package independently of ZIP compression or times."""
    manifest = hashlib.sha256()
    for path in sorted(folder.rglob("*")):
        if path.is_file():
            manifest.update(path.relative_to(folder).as_posix().encode("utf-8") + b"\0")
            manifest.update(hashlib.sha256(path.read_bytes()).digest())
    return manifest.hexdigest()


def probe_alive(pid, report, name):
    """A simulator process runs on the host. Never wait five minutes after a crash."""
    try:
        os.kill(pid, 0)
    except ProcessLookupError as exc:
        # The report can be committed between the loop test and the PID check.
        if not report.exists():
            raise RuntimeError(f"{name} exited before writing the iPad report (PID {pid})") from exc


def new_ipad(*, prefer_standard=False):
    devices = json.loads(sim("list", "devices", "available", "-j"))["devices"]
    choices = []
    for runtime, entries in devices.items():
        m = re.search(r"\.iOS-(\d+)-(\d+)", runtime)
        if not m or int(m[1]) < MINIMUM:
            continue
        for device in entries:
            if "iPad" not in device["name"] or not device.get("deviceTypeIdentifier"):
                continue
            # A large Pro device can exhaust the hosted Mac's capacity after
            # Xcode has built every project. Prefer a standard iPad for smoke tests.
            regular = device["name"].startswith("iPad (")
            mini = "mini" in device["name"].lower()
            rank = (2 if regular else 1 if mini else 0) if prefer_standard else int("11-inch" in device["name"])
            choices.append((int(m[1]), int(m[2]), rank, runtime, device["deviceTypeIdentifier"]))
    if not choices:
        raise RuntimeError("No compatible iPad Simulator runtime installed")
    _, _, _, runtime, kind = max(choices)
    print("New iPad:", kind, runtime, flush=True)
    return sim("create", "Nine Oaths QA", kind, runtime)


def build(src, binary, sdk, arch, workspace):
    sources = []
    probe_editor = sdk == "iphonesimulator" and src.stem == "UltimoRomano" and (
        json.loads((src/"Resources"/"book.json").read_text()).get("revision") in ("7.4.6","7.5","8.0","8.0.1","8.0.2"))
    for path in sorted(src.glob("*.swift")):
        if path.name == "Package.swift":
            # AppleProductTypes is resolved by Playgrounds. Syntax-check
            # that entry point separately from the executable sources.
            if sdk == "iphoneos":
                command("xcrun", "swiftc", "-parse", path)
            continue
        if probe_editor and path.name == "Palcoscenico.swift":
            text = path.read_text(encoding="utf-8")
            text += "\n" + (ROOT/"tools"/"probe_editor746.swift").read_text(encoding="utf-8")
            path = workspace/path.name
            path.write_text(text, encoding="utf-8")
        elif sdk == "iphonesimulator" and path.name in ("Motore.swift", "App.swift"):
            text = path.read_text(encoding="utf-8")
            if path.name == "Motore.swift":
                text += "\n" + (ROOT/"tools"/"apple_probe.swift").read_text(encoding="utf-8")
            else:
                marker = ".statusBarHidden(true)"
                if text.count(marker) != 1:
                    raise RuntimeError("Unknown iPad scene configuration")
                text = text.replace(marker, marker + "\n                .task { await AppleProbe.run() }")
            path = workspace/path.name
            path.write_text(text, encoding="utf-8")
        sources.append(path)
    suffix = "-simulator" if sdk == "iphonesimulator" else ""
    target = f"{arch}-apple-ios{MINIMUM}.0{suffix}"
    sdk_root = command("xcrun", "--sdk", sdk, "--show-sdk-path")
    command("xcrun", "--sdk", sdk, "swiftc", "-swift-version", "5", "-parse-as-library",
            "-sdk", sdk_root, "-target", target, "-module-name", "AppModule",
            *(["-D", "QA_EDITOR746"] if probe_editor else []), *sources, "-o", binary, timeout=300)
    print("Linked", src.name, target, flush=True)


def build_probe(pkg, folder):
    name = pkg.stem
    ident = "org.nineoaths.beta2." + name.lower()
    app = folder/(name+".app")
    app.mkdir()
    build(pkg, app/name, "iphonesimulator", platform.machine(), folder)
    # Match the resource bundle structure produced by SwiftPM's .process().
    package = app/(name+"_AppModule.bundle")
    shutil.copytree(pkg/"Resources", package)
    meta = dict(CFBundleName=name, CFBundleExecutable=name, CFBundleIdentifier=ident,
                CFBundlePackageType="APPL", CFBundleVersion="802", CFBundleShortVersionString="1.0.0",
                MinimumOSVersion=f"{MINIMUM}.0", UIDeviceFamily=[2], LSRequiresIPhoneOS=True,
                CFBundleSupportedPlatforms=["iPhoneSimulator"], UILaunchScreen={},
                UISupportedInterfaceOrientations=["UIInterfaceOrientation" + k for k in
                    ["Portrait", "PortraitUpsideDown", "LandscapeLeft", "LandscapeRight"]])
    (app/"Info.plist").write_bytes(plistlib.dumps(meta))
    (package/"Info.plist").write_bytes(plistlib.dumps(
        dict(CFBundleName=name+"Resources", CFBundleIdentifier=ident+".resources",
             CFBundlePackageType="BNDL", CFBundleVersion="1")))
    command("codesign", "--force", "--sign", "-", "--timestamp=none", app)
    return app, ident


def test_one(device, info, app, ident, capture=None):
    name = info["package"]
    sim("install", device, app, timeout=600)
    data = Path(sim("get_app_container", device, ident, "data", timeout=360))
    report = data/"Documents"/"beta2-qa.json"
    samples = os.environ.get("SAGA74_SAMPLES")
    if samples and info.get("series"):
        report.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(Path(samples)/(name+".json"), report.parent/"checkpoints74.json")
        if info.get("beta")==8:
            shutil.copyfile(Path(samples)/(name+".routes8.json"), report.parent/"routes8.json")
    progress = report.with_suffix(".progress")
    frames = data/"Documents"/"frames"
    if capture:
        frames.mkdir(parents=True, exist_ok=True)
    try:
        launch = launch_installed(device, ident)
        print(launch, flush=True)
        pid = int(launch.rsplit(":", 1)[-1].strip())
        # A fresh simulator may need over a minute just to present the
        # first window. Give startup its own allowance and keep an absolute
        # deadline even while the scene counter is moving.
        start = time.monotonic()
        until = start + 300
        stage = "launch"
        while not report.exists() and time.monotonic() < until:
            probe_alive(pid, report, name)
            if progress.exists():
                latest = progress.read_text()
                if latest != stage:
                    stage = latest
                    print(name, stage, round(time.monotonic() - start), "seconds", flush=True)
                    until = min(start + 600, time.monotonic() + 180)
            time.sleep(.5)
        if not report.exists():
            raise RuntimeError(f"No iPad Simulator report from {name} after {stage}")
        result = json.loads(report.read_bytes())
        print(name, result, flush=True)
        if info.get("volume") == 2 and info.get("revision") in ("7.4.6","7.5","8.0","8.0.1","8.0.2") and not result.get("editor746"):
            raise RuntimeError(f"Native comment editor check failed: {result}")
        if not result.get("ok"):
            raise RuntimeError(f"Native probe failed in {name}: {result.get('error', result)}")
        if info.get("volume") == 6 and info.get("revision") in ("8.0.1","8.0.2") and not result.get("wick801"):
            raise RuntimeError("Missing Wick letter and wide shot check")
        if info.get("walkAtlas74") and result.get("walkFrames74") != (120 if capture else 60):
            raise RuntimeError(f"Missing native walking frames for {name}: {result}")
        if samples and info.get("series") and result.get("restored74") != 12:
            raise RuntimeError(f"Missing bilingual scene or review checks for {name}: {result}")
        if samples and info.get("beta")==8 and info.get("series"):
            expected_maps = {2:12, 3:6, 4:6, 5:8, 6:8, 7:8}[info["volume"]]
            if result.get("maps8") != expected_maps:
                raise RuntimeError(f"Missing route samples for {name}: {result}")
        if not result["ok"] or result["storage"] != info["storage"]:
            raise RuntimeError(f"Simulator failure for {name}: {result}")
        expected = 20 if info.get("series") else 33
        if info.get("volume") == 1 and info.get("beta") in (6, 7, 8):
            # Count the actual scene registrations independently of Swift.
            script = ROOT / "dist" / (name + ".swiftpm") / "Resources" / "gioco.js"
            count = "const g={};require('vm').runInNewContext(require('fs').readFileSync(process.argv[1],'utf8'),g);console.log(new Set(g.buildList).size)"
            expected = int(command("node", "-e", count, script))
            if expected < 60:
                raise RuntimeError("Missing Book I scenes")
        if result["scenes"] != expected:
            raise RuntimeError("Incomplete scene coverage for " + name)
        if capture:
            images = list(frames.glob("*.png"))
            if len(images) != 4 * result["scenes"] or not all(p.stat().st_size for p in images):
                raise RuntimeError("Incomplete iPad screenshots for " + name)
            shutil.copytree(frames, capture/"ipad"/name)
    except Exception:
        # Include the launch itself, even at the 10-minute maximum probe deadline.
        try:
            log = sim("spawn", device, "log", "show", "--last", "12m", "--style", "compact",
                      "--predicate", f'process == "{name}"', check=False, timeout=60)
            print(log if len(log) <= 8000 else log[:2500] + "\n…\n" + log[-5500:], flush=True)
        except (OSError, subprocess.SubprocessError) as err:
            print("Simulator log unavailable", err, flush=True)
        raise
    finally:
        for operation in ("terminate", "uninstall"):
            try:
                sim(operation, device, ident, check=False, timeout=40)
            except subprocess.TimeoutExpired:
                print(operation, "timed out for", ident, flush=True)


def run_phase(manifests, phase, capture=None):
    failures = []
    summary = [f"### {phase}", "", "| Project | Result |", "| --- | --- |"]

    def record(name, error=None):
        if error is not None:
            failures.append(name)
            print("FAIL", phase, name, error, getattr(error, "stdout", ""), flush=True)
            result = "FAIL"
        else:
            print("PASS", phase, name, flush=True)
            result = "PASS"
        summary.append(f"| {name} | {result} |")

    with tempfile.TemporaryDirectory() as work:
        probes = []
        for file in manifests:
            name = file.parent.name
            try:
                info = json.loads(file.read_bytes())
                name = info["package"]
                pkg = ROOT/"dist"/(name+".swiftpm")
                if not (pkg/"Package.swift").is_file():
                    raise RuntimeError(f"Build {pkg.name} first")
                print("PROJECT-SHA256", pkg.name, project_digest(pkg), flush=True)
                folder = Path(work)/name
                folder.mkdir()
                if phase == "device":
                    build(pkg, folder/name, "iphoneos", "arm64", folder)
                    record(name)
                else:
                    probes.append((info, *build_probe(pkg, folder)))
            except Exception as exc:
                record(name, exc)
        # Keep swiftc and SDK discovery out of the simulator's cold start.
        if probes:
            device = new_ipad(prefer_standard=True)
            try:
                sim("bootstatus", device, "-b", timeout=600)
                for info, app, ident in probes:
                    try:
                        test_one(device, info, app, ident, capture)
                    except Exception as exc:
                        record(info["package"], exc)
                    else:
                        record(info["package"])
            finally:
                sim("shutdown", device, check=False)
                sim("delete", device, check=False)
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a") as out:
            print("\n".join(summary), file=out)
    return failures


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--only", choices=["device", "simulator"])
    parser.add_argument("--capture", type=Path, help="Export both languages at 0 and 157 ms to DIR/ipad")
    subset = parser.add_mutually_exclusive_group()
    subset.add_argument("--sequels", action="store_true", help="Run only volumes II to VII")
    subset.add_argument("--pilots", action="store_true", help="Run only volumes II and III")
    subset.add_argument("--nono", action="store_true", help="Run only Volume III")
    subset.add_argument("--romano", action="store_true", help="Run only Volume II")
    subset.add_argument("--books", nargs="+", type=int, choices=range(1,8),
                        help="Build and test just these book numbers")
    args = parser.parse_args()
    if args.capture and (args.only == "device" or (args.capture/"ipad").exists()):
        parser.error("--capture requires the simulator and a fresh destination")
    if sys.platform != "darwin":
        raise SystemExit("Requires macOS, Xcode, and an iOS Simulator runtime")
    manifests = sorted((ROOT/"books").glob("*/book.json"))
    if len(manifests) != 7:
        raise RuntimeError("Expected seven volumes")
    if args.books:
        manifests = [manifests[i-1] for i in sorted(set(args.books))]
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
        failed.extend(run_phase(manifests, "device"))
    if args.only != "device":
        failed.extend(run_phase(manifests, "simulator", args.capture))
    if failed:
        raise SystemExit("Failed checks: " + ", ".join(failed))


if __name__ == "__main__":
    main()
