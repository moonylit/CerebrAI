"""Report byte-identical overlap without printing filenames or image digests."""

import argparse
from collections import Counter
from hashlib import file_digest
from pathlib import Path

from src.config import TRAIN_DIR, VALIDATION_DIR


def digest(path):
    with path.open("rb") as stream:
        return file_digest(stream, "sha256").hexdigest()


def counts(folder):
    hashes = Counter(
        digest(path) for path in folder.glob("*/*")
        if path.is_file() and path.suffix.lower() in {".jpg", ".jpeg", ".png", ".bmp", ".gif"}
    )
    if not hashes:
        raise SystemExit(f"No images found in {folder}")
    return hashes


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--train", type=Path, default=Path(TRAIN_DIR))
    parser.add_argument("--val", type=Path, default=Path(VALIDATION_DIR))
    args = parser.parse_args()
    train, val = counts(args.train), counts(args.val)
    shared = train.keys() & val.keys()
    print(f"Training: {train.total()} files, {len(train)} distinct")
    print(f"Validation: {val.total()} files, {len(val)} distinct")
    print(f"Overlap: {sum(val[key] for key in shared)} validation files, {len(shared)} distinct")


if __name__ == "__main__":
    main()
