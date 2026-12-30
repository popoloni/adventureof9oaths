"""Render Book I only in WebKit. Optionally compare to an earlier run."""
import argparse
import json
from pathlib import Path
import sys
root = Path(__file__).resolve().parents[3]
sys.path.insert(0,str(root/'tools'))
import visual

cli = argparse.ArgumentParser(description=__doc__)
cli.add_argument('dest',type=Path)
cli.add_argument('--dist',type=Path,default=root/'dist')
cli.add_argument('--browser',type=Path)
cli.add_argument('--reference',type=Path)
args = cli.parse_args()
book = json.loads((Path(__file__).resolve().parents[1]/'book.json').read_bytes())
visual.volumes = lambda: [(book,107)]
visual.capture(args)
if args.reference:
    args.platform = 'webkit'
    visual.compare(args)
