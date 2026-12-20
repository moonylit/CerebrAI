from pathlib import Path
import random
import shutil

from scripts.audit_split import digest

RANDOM_SEED = 42
TRAIN_RATIO = 0.8

random.seed(RANDOM_SEED)

MASOUD = Path("data/raw/classification/Masoud")
SARTAJ = Path("data/raw/classification/Sartaj")

OUTPUT = Path("data/processed/classification")

TRAIN = OUTPUT / "train"
VAL = OUTPUT / "val"

CLASS_MAP = {
    "glioma": "glioma",
    "glioma_tumor": "glioma",

    "meningioma": "meningioma",
    "meningioma_tumor": "meningioma",

    "notumor": "notumor",
    "no_tumor": "notumor",

    "pituitary": "pituitary",
    "pituitary_tumor": "pituitary",
}

VALID_EXTENSIONS = {
    ".jpg",
    ".jpeg",
    ".png",
    ".bmp",
}

all_images = {
    "glioma": [],
    "meningioma": [],
    "notumor": [],
    "pituitary": [],
}


def collect_images(dataset_path):

    for split in ["Training", "Testing"]:

        split_path = dataset_path / split

        if not split_path.exists():
            continue

        for class_folder in sorted(split_path.iterdir()):

            if not class_folder.is_dir():
                continue

            class_name = CLASS_MAP.get(class_folder.name)

            if class_name is None:
                continue

            for image in sorted(class_folder.iterdir()):

                if image.suffix.lower() in VALID_EXTENSIONS:
                    all_images[class_name].append(image)


collect_images(MASOUD)
collect_images(SARTAJ)

if OUTPUT.exists():
    raise SystemExit(f"Refusing to overwrite {OUTPUT}. Back up the existing split first.")

# Retain one copy per digest. Exclude ambiguous images with conflicting labels.
unique = {}
conflicts = set()
for label, images in all_images.items():
    for image in images:
        key = digest(image)
        previous, _ = unique.setdefault(key, (label, image))
        if previous != label:
            conflicts.add(key)

all_images = {label: [] for label in all_images}
for key, (label, image) in unique.items():
    if key not in conflicts:
        all_images[label].append((key, image))

print(f"Excluded {len(conflicts)} distinct images with conflicting labels.")
if any(len(images) < 2 for images in all_images.values()):
    raise SystemExit("Expected at least two images per class under Masoud or Sartaj.")

TRAIN.mkdir(parents=True)
VAL.mkdir(parents=True)

for class_name in all_images:
    (TRAIN / class_name).mkdir()
    (VAL / class_name).mkdir()

for class_name, images in all_images.items():

    random.shuffle(images)

    split_index = int(len(images) * TRAIN_RATIO)

    train_images = images[:split_index]
    val_images = images[split_index:]

    for folder, subset in ((TRAIN, train_images), (VAL, val_images)):
        for key, image in subset:
            shutil.copy2(image, folder / class_name / (key + image.suffix.lower()))

    print(
        f"{class_name}: "
        f"{len(train_images)} train | "
        f"{len(val_images)} val"
    )

print("\nDataset successfully created.")