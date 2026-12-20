import os
from pathlib import Path
import sys

import pytest
from fastapi.testclient import TestClient
from PIL import Image

BACKEND_DIR = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BACKEND_DIR))

from app import config, history, history_api


@pytest.fixture(autouse=True)
def preserve_history(tmp_path, monkeypatch):
    # Never read or overwrite a developer's records, even on a failed test.
    path = tmp_path / "history.json"
    monkeypatch.setattr(history, "HISTORY_PATH", path)
    monkeypatch.setattr(history_api, "HISTORY_PATH", path)
    monkeypatch.delenv("SERPAPI_API_KEY", raising=False)
    monkeypatch.delenv("SERPAPI_KEY", raising=False)
    for label in config.CLASS_NAMES:
        history.save_prediction("sample.jpg", label, 0.9, 10, "example.png")


@pytest.fixture(scope="session")
def client(tmp_path_factory):
    import tensorflow as tf

    with pytest.MonkeyPatch.context() as patch:
        patch.setenv("PYTHON_DOTENV_DISABLED", "1")
        temp = tmp_path_factory.mktemp("api")
        patch.setattr(config, "HEATMAP_DIRECTORY", temp / "heatmaps")
        if os.environ.get("CEREBRAI_TEST_MODEL") != "real":
            # Exercise the full prediction, gradient and image paths without private weights.
            model = tf.keras.Sequential([
                tf.keras.Input(shape=(224, 224, 3)),
                tf.keras.layers.Conv2D(4, 3, strides=8, name="conv5_block3_out"),
                tf.keras.layers.GlobalAveragePooling2D(),
                tf.keras.layers.Dropout(0.1, name="dropout"),
                tf.keras.layers.Dense(4, activation="softmax", name="classifier"),
            ])
            patch.setattr(config, "MODEL_PATH", temp / "test.keras")
            model.save(config.MODEL_PATH)
        from app.main import app
        with TestClient(app) as test_client:
            yield test_client


@pytest.fixture(scope="session")
def sample_mri_path(tmp_path_factory):
    if os.environ.get("CEREBRAI_TEST_MODEL") == "real":
        return Path(os.environ["CEREBRAI_TEST_IMAGE"])
    path = tmp_path_factory.mktemp("input") / "sample.jpg"
    Image.linear_gradient("L").convert("RGB").save(path)
    return path
