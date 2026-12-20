"""Re-evaluate an installed model on an existing validation split."""

from tensorflow import keras

from src.classification.dataset import preprocess
from src.classification.evaluator import Evaluator
from src.config import BATCH_SIZE, IMAGE_SIZE, MODEL_PATH, VALIDATION_DIR


def main():
    dataset = keras.utils.image_dataset_from_directory(
        VALIDATION_DIR,
        shuffle=False,
        class_names=["glioma", "meningioma", "notumor", "pituitary"],
        image_size=IMAGE_SIZE,
        batch_size=BATCH_SIZE,
    )
    model = keras.models.load_model(MODEL_PATH, compile=False)
    Evaluator(model).evaluate(dataset.map(preprocess))


if __name__ == "__main__":
    main()
