"""Convert approved product photos into the two local catalogue image sizes."""
import argparse
import json
from pathlib import Path

from PIL import Image, ImageOps


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("downloads", type=Path, help="Directory containing the approved source photos")
    parser.add_argument("--only", nargs="+", help="Convert only these product slugs")
    args = parser.parse_args()

    scripts = Path(__file__).resolve().parent
    sources = json.loads((scripts / "imprint-photo-sources.json").read_text(encoding="utf-8"))
    if args.only:
        unknown = sorted(set(args.only) - sources.keys())
        if unknown:
            parser.error("Unknown products: " + ", ".join(unknown))
        sources = {product: sources[product] for product in args.only}
    files = {path.stem: path for path in args.downloads.iterdir() if path.is_file()}
    missing = sorted(set(sources.values()) - files.keys())
    if missing:
        parser.error("Missing approved photos: " + ", ".join(missing))
    output = scripts.parent / "public" / "imprint" / "product-photos"
    output.mkdir(exist_ok=True)

    for product, reference in sources.items():
        with Image.open(files[reference]) as source:
            photo = ImageOps.exif_transpose(source).convert("RGBA")
            for width, suffix, quality in ((480, "", 84), (960, "-large", 88)):
                height = width * 5 // 8
                inset = round(width * 0.035)
                scaled = ImageOps.contain(photo, (width - 2 * inset, height - 2 * inset), Image.Resampling.LANCZOS)
                canvas = Image.new("RGB", (width, height), "#f5f4ef")
                canvas.paste(scaled, ((width - scaled.width) // 2, (height - scaled.height) // 2), scaled)
                canvas.save(output / (product + suffix + ".webp"), "WEBP", quality=quality, method=6)

    print(f"Prepared {len(sources)} approved photos at 480 × 300 and 960 × 600.")


if __name__ == "__main__":
    main()
