"""Verify only the first standalone Swift Playground on a disposable iPad."""
from pathlib import Path
import sys, tempfile
ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0,str(ROOT/'tools'))
import apple, apple_package

manifest = ROOT/'books/01-house-of-tides/book.json'
pkg = ROOT/'dist/Maree.swiftpm'
print(apple.command("xcodebuild","-version"),flush=True)
print('PROJECT-SHA256',pkg.name,apple.project_digest(pkg),flush=True)
if sys.argv[1:] == ['device']:
    failed = apple_package.run_phase([manifest], 'iphoneos')
elif sys.argv[1:] == ['simulator']:
    with tempfile.TemporaryDirectory() as work:
        staging = Path(work)
        checker = staging/'check-screen'
        apple.command('xcrun','swiftc',ROOT/'tools/apple_screen.swift','-o',checker)
        device = apple.new_ipad(prefer_standard=True)
        try:
            failed = apple_package.run_phase([manifest],'iphonesimulator',device,checker,staging)
        finally:
            apple.sim("shutdown",device,check=False)
            apple.sim("delete",device,check=False)
elif sys.argv[1:] == ['scenes']:
    failed = apple.run_phase([manifest],'simulator')
else:
    raise SystemExit('Specify device, simulator or scenes')
if failed:
    raise SystemExit('Failed '+str(failed))
