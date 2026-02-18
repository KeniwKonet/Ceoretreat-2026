#!/usr/bin/env python3
"""
REDAN CEO Retreat 2026 — Site Builder
======================================
Rebuilds public/index.html by re-embedding logos and flyer as base64.

Usage:
    python3 scripts/build.py
    python3 scripts/build.py --redan path/to/logo.png --pison path/to/pison.jpg --flyer path/to/flyer.jpg

The script reads the current public/index.html, finds the embedded base64
image data URIs, and replaces them with fresh encodings from the source files.
"""

import argparse
import base64
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).parent.parent
PUBLIC = ROOT / "public" / "index.html"

DEFAULTS = {
    "redan": ROOT / "assets" / "REDAN-LOGO-FULL.png",
    "pison": ROOT / "assets" / "pisonLogo.jpeg",
    "flyer": ROOT / "assets" / "flyer.jpg",
}

MIMES = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".svg": "image/svg+xml",
}


def encode(path: Path) -> str:
    ext = path.suffix.lower()
    mime = MIMES.get(ext, "image/jpeg")
    with open(path, "rb") as f:
        data = base64.b64encode(f.read()).decode()
    return f"data:{mime};base64,{data}"


def replace_image(html: str, old_uri: str, new_uri: str) -> str:
    return html.replace(old_uri, new_uri)


def extract_data_uris(html: str) -> list[str]:
    return re.findall(r'data:image/[^;]+;base64,[A-Za-z0-9+/=]+', html)


def main():
    parser = argparse.ArgumentParser(description="Rebuild REDAN CEO Retreat site with fresh images")
    parser.add_argument("--redan", type=Path, default=DEFAULTS["redan"], help="Path to REDAN logo")
    parser.add_argument("--pison", type=Path, default=DEFAULTS["pison"], help="Path to Pison logo")
    parser.add_argument("--flyer", type=Path, default=DEFAULTS["flyer"], help="Path to event flyer")
    parser.add_argument("--output", type=Path, default=PUBLIC, help="Output path for index.html")
    args = parser.parse_args()

    # Validate inputs
    missing = []
    for name, path in [("REDAN logo", args.redan), ("Pison logo", args.pison), ("Flyer", args.flyer)]:
        if not path.exists():
            missing.append(f"  {name}: {path}")
    if missing:
        print("ERROR — missing source files:")
        print("\n".join(missing))
        print("\nPlace source images in assets/ or pass --redan / --pison / --flyer flags.")
        sys.exit(1)

    if not PUBLIC.exists():
        print(f"ERROR — {PUBLIC} not found. Run from repo root.")
        sys.exit(1)

    print(f"Reading {PUBLIC}...")
    html = PUBLIC.read_text(encoding="utf-8")

    # Extract existing URIs (in order of appearance)
    existing = extract_data_uris(html)
    unique = list(dict.fromkeys(existing))  # preserve order, deduplicate
    print(f"Found {len(unique)} unique embedded data URIs")

    # Determine which URI belongs to which image by size (rough heuristic)
    # REDAN PNG is usually smallest, flyer JPEG is largest
    sized = sorted([(len(u), u) for u in unique])
    
    # Encode new images
    new_pison = encode(args.pison)
    new_redan = encode(args.redan)
    new_flyer = encode(args.flyer)

    new_sized = sorted([
        (len(new_pison), "pison", new_pison),
        (len(new_redan), "redan", new_redan),
        (len(new_flyer), "flyer", new_flyer),
    ])

    # Replace by size-rank matching
    if len(sized) >= 3:
        for i, (old_size, old_uri) in enumerate(sized[:3]):
            _, label, new_uri = new_sized[i]
            print(f"  Replacing {label} ({old_size:,} → {len(new_uri):,} chars)")
            html = html.replace(old_uri, new_uri)
    else:
        print(f"WARNING: Expected 3 data URIs, found {len(sized)}. Manual replacement may be needed.")

    # Write output
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(html, encoding="utf-8")
    print(f"\nWritten: {args.output} ({len(html):,} bytes)")
    print("Done.")


if __name__ == "__main__":
    main()
