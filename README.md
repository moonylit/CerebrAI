# CerebrAI · Brain MRI classification

[![CI](https://github.com/moonylit/CerebrAI/actions/workflows/ci.yml/badge.svg)](https://github.com/moonylit/CerebrAI/actions/workflows/ci.yml)
![Python 3.11](https://img.shields.io/badge/Python-3.11-326998?logo=python&logoColor=white)
![TensorFlow 2.15](https://img.shields.io/badge/TensorFlow-2.15-c04f00?logo=tensorflow&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-API-00796b?logo=fastapi&logoColor=white)
![Next.js 16](https://img.shields.io/badge/Next.js-16-18181b?logo=nextdotjs)

A class label alone gives a reviewer little context. **CerebrAI** puts the MRI, the model’s four class scores, an activation map and related literature in one view. A separate evaluation panel lets reviewers inspect where the model makes mistakes.

**[Watch the 28-second demo](docs/assets/walkthrough.mp4)** · [Run locally](#run-locally) · [Inspect the evidence](#model-performance) · [Explore the API](backend/README.md)

[![CerebrAI showing a raw MRI beside its activation map, a model-generated summary and research links](docs/assets/screenshots/analysis.webp)](docs/assets/walkthrough.mp4)

*The recorded example predicts meningioma. The warm regions show model activity, including activity near the image edges. They do not outline a tumour.*

> **Research use only.** CerebrAI is an academic clinical decision-support prototype. It has no medical certification. Do not use it for diagnosis, treatment, triage or patient referrals. Use only synthetic or appropriately de-identified demonstration images.

## Inside the application

| Classification | Interpretation |
| --- | --- |
| ![Recorded prediction panel identifying the meningioma class](docs/assets/screenshots/classification.webp) | ![Activation overlay with intensity scale](docs/assets/screenshots/overlay.webp) |
| Upload one image to score glioma, meningioma, no tumour and pituitary tumour. Inspect the returned probabilities and inference time. | Switch between the raw image, a side-by-side comparison and the overlay. Grad-CAM uses the last ResNet convolutional block. |
| **Literature** | **Regional search** |
| ![Recorded literature panel with article links](docs/assets/screenshots/literature.webp) | ![Recorded regional hospital search with map links](docs/assets/screenshots/referrals.webp) |
| Review articles associated with the predicted class. The interface labels offline examples when live search is unavailable. | Explore facility listings by region. Check details independently. The application never sends a referral. |

[View the recorded dashboard](docs/assets/screenshots/dashboard.webp) · The screenshots and silent clip come from the original walkthrough. The interface has since changed. The charts below come from saved evaluation outputs.

The history panel supports filtering and sorting. The API can export the latest result as a PDF. The trajectory view uses **simulated** areas and forecasts, including for new uploads. It cannot measure growth.

## Model performance

A fresh inference pass with the recovered Keras checkpoint reproduced the saved confusion matrix exactly. The model correctly classified **2,050 of 2,090 validation images**.

> **890 validation files also occur in training, byte for byte.** The two folders share 855 distinct file hashes. The reported scores describe this internal image split and cannot establish performance on unseen patients. No patient-level split or external evaluation was verified.

| Accuracy | Macro precision | Macro recall | Macro F1 |
| ---: | ---: | ---: | ---: |
| 98.09% | 98.16% | 98.16% | 98.15% |

Each class contributes equally to the macro averages. Rows are actual labels and columns are predictions.

| Actual ↓ / Predicted → | Glioma | Meningioma | No tumour | Pituitary | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| Glioma | **526** | 18 | 2 | 0 | 546 |
| Meningioma | 7 | **534** | 0 | 7 | 548 |
| No tumour | 0 | 0 | **454** | 1 | 455 |
| Pituitary | 1 | 4 | 0 | **536** | 541 |

The largest error group was glioma classified as meningioma, accounting for 18 of 40 mistakes.

[Per-class metrics](docs/evaluation/reports/metrics.json) · [Matrix and curve data](docs/evaluation/reports/evaluation_data.json) · [Metric checks](backend/tests/test_reference_evaluation.py)

<details>
<summary>View the three saved evaluation plots</summary>

![Confusion matrix from the reference run](docs/evaluation/plots/confusion_matrix.png)

![One-vs-rest ROC curves](docs/evaluation/plots/roc_curve.png)

![One-vs-rest precision and recall curves](docs/evaluation/plots/precision_recall_curve.png)

</details>

## Architecture

```mermaid
flowchart LR
  UI["Next.js · React · TypeScript"] -->|Image and region| API["FastAPI"]
  API --> ML["Keras ResNet-50"]
  ML -->|Scores| API
  ML --> CAM["Grad-CAM · OpenCV"]
  CAM --> Local[("Local images and history")]
  API --> Local
  Local --> PDF["ReportLab PDF"]
  UI -->|Evaluation| API
  API --> Reports["Aggregate JSON and plots"]
  API -->|Class and region| Search["Literature and facility search"]
  Search -->|Optional| S["SerpApi"]
  UI -->|Optional city search| Maps["Next.js map route"]
  Maps --> S
```

The API converts an image to RGB, resizes it to 224 × 224 and applies ResNet preprocessing. When gradients are too small, the overlay falls back to mean absolute activations, which are not class-specific. The model does not verify that its input is a brain MRI. Scores are uncalibrated.

## Run locally

Use **Python 3.11** and **Node.js 24**. The dashboard, evaluation and tests work without a dataset, checkpoint or search credentials. Predictions require the checkpoint.

```sh
git clone https://github.com/moonylit/CerebrAI.git
cd CerebrAI
python -m venv .venv
```

Activate with `source .venv/bin/activate` on macOS/Linux or `.\.venv\Scripts\Activate.ps1` in PowerShell. On Windows, use `py -3.11 -m venv .venv` if Python 3.11 is not the default.

```sh
python -m pip install -r backend/requirements.txt
python -m uvicorn app.main:app --app-dir backend --host 127.0.0.1 --port 8000
```

In another terminal at the project root, start the [frontend](frontend/README.md).

```sh
cd frontend
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open [the dashboard](http://127.0.0.1:3000), [interactive API docs](http://127.0.0.1:8000/docs) or [health status](http://127.0.0.1:8000/health).

### Install the model

The reference checkpoint is distributed separately. Request `resnet50_best.keras` privately from [the maintainer](https://github.com/moonylit). There is no public download. From the repository root, supply the path to the trusted file and restart the API.

```sh
python scripts/install_model.py "/path/to/resnet50_best.keras"
python scripts/install_model.py
```

The installer checks SHA-256 before copying to `models/resnet50_best.keras`. The second command verifies the installed copy. A missing model sets `model_loaded` to `false` and prediction requests return HTTP 503.

### Optional search and local storage

- Set `SERPAPI_API_KEY` in `backend/.env` for research and in `frontend/.env.local` for the map route. Leave it unset to avoid search charges. Never prefix this key with `NEXT_PUBLIC_`.
- Live searches send class or location terms to SerpApi. The map embeds Google Maps. Location detection sends browser coordinates to OpenStreetMap Nominatim with location permission.
- Keep both services local. The API has no authentication and serves saved images and history. It stores filenames, predictions and research in `backend/prediction_history.json` and image copies in `backend/heatmaps/`. Clear these files when finished. Keep downloaded PDFs private.

### Evaluate your own split

Use licensed image collections. The original workflow pooled the Training and Testing folders from the Masoud and Sartaj collections before splitting by image. The recovered split has 8,303 training files and 2,090 validation files. Dataset files and patient identifiers are excluded.

Place an existing split under `data/processed/classification/{train,val}/`, with subfolders `glioma`, `meningioma`, `notumor` and `pituitary`. Evaluation only needs the validation folder and weights. The overlap audit needs both folders.

```sh
python -m pip install -r requirements-ml.txt
python -m scripts.audit_split
python -m scripts.evaluate
```

To prepare a **new** split, place raw class folders under `data/raw/classification/{Masoud,Sartaj}/{Training,Testing}/` and run `python -m scripts.split_dataset` from the root. It refuses to overwrite an existing split, removes exact duplicates and excludes conflicting labels. This changes the split. A new split cannot reproduce the historical benchmark or prove patient independence.

Evaluation writes to `outputs/reports/` and `outputs/plots/`. Restart the API to load the new evaluation. The bundled [reference reports](docs/evaluation/) remain unchanged.

## Tests and build

```sh
python -m pip install -r backend/requirements-test.txt
python -m pytest backend/tests -q
cd frontend
npm ci
npm run lint
npx tsc --noEmit
npm test
npm run build
```

[GitHub Actions](.github/workflows/ci.yml) runs the backend and frontend checks independently. Pytest builds a small Keras test model and uses temporary files. [Real-model testing](backend/README.md#test-with-the-reference-checkpoint) is opt-in.
