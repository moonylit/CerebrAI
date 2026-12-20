"""Install a local copy of the reference checkpoint after verifying its digest."""

import argparse
import hashlib
from pathlib import Path
import shutil
import tempfile

SHA256 = "e78adb88c431844ee0fe07766b4f05564f8f4a13b340fd1bc3222645a3acfcba"
TARGET = Path(__file__).resolve().parents[1] / "models" / "resnet50_best.keras"


def verify(path):
    with path.open("rb") as stream:
        digest = hashlib.file_digest(stream, "sha256").hexdigest()
    if digest != SHA256:
        raise SystemExit(f"Unexpected SHA-256 for {path}. No files were replaced.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, nargs="?", help="Omit to verify the installed model")
    args = parser.parse_args()
    if TARGET.exists():
        verify(TARGET)
    elif args.source and args.source.is_file():
        TARGET.parent.mkdir(exist_ok=True)
        with tempfile.TemporaryDirectory(dir=TARGET.parent) as folder:
            staged = Path(folder) / TARGET.name
            shutil.copyfile(args.source, staged)
            verify(staged)
            staged.rename(TARGET)
    else:
        parser.error("Supply a local path to resnet50_best.keras")
    print(f"Verified {TARGET.name} ({SHA256})")


if __name__ == "__main__":
    main()
