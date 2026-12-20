"""Cross-check the bundled reports without relying on a local model or dataset."""

import json
from statistics import mean

import pytest

from app.config import BASE_DIR, CLASS_NAMES


def test_reference_evaluation():
    reports = BASE_DIR / "docs" / "evaluation" / "reports"
    data = json.loads((reports / "evaluation_data.json").read_text())
    report = json.loads((reports / "metrics.json").read_text())
    matrix = data["confusion_matrix"]
    assert data["class_labels"] == CLASS_NAMES
    assert len(matrix) == 4
    assert all(len(row) == 4 for row in matrix)
    total = sum(map(sum, matrix))
    correct = sum(row[i] for i, row in enumerate(matrix))
    assert (correct, total) == (2050, 2090)
    assert report["accuracy"] == data["accuracy"] == pytest.approx(correct / total)
    values = {"precision": [], "recall": [], "f1_score": []}
    for i, row in enumerate(matrix):
        predicted = sum(r[i] for r in matrix)
        assert report[str(i)]["support"] == sum(row)
        values["precision"].append(row[i] / predicted)
        values["recall"].append(row[i] / sum(row))
        values["f1_score"].append(2 * row[i] / (sum(row) + predicted))

    for key, scores in values.items():
        column = key.replace("_", "-")
        for i, score in enumerate(scores):
            assert report[str(i)][column] == pytest.approx(score)
        assert data[key] == pytest.approx(mean(scores))
        assert report["macro avg"][column] == pytest.approx(mean(scores))
