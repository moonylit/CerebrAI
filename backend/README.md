# CerebrAI API

Follow the [root setup](../README.md#run-locally) using Python 3.11. Start Uvicorn from the repository root. The [OpenAPI explorer](http://127.0.0.1:8000/docs) shows request and response schemas.

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/health` | Check whether the reference model loaded |
| POST | `/predict` | Submit a multipart `file` and optional `region`. Maximum size is 10 MB |
| POST | `/agent-research` | Look up literature and facilities for a class and region |
| GET | `/evaluation` | Read macro scores, confusion matrix and curve data |
| GET | `/evaluation/plots` | Get paths to the three plots |
| GET | `/history` | Filter local records by `prediction`, `sort` and `limit` |
| GET | `/statistics` | Summarize local requests, separate from validation results |
| GET | `/report` | Download the latest prediction as a PDF. Empty history returns 404 |

Use only de-identified examples. Keep the API on loopback. Anyone with access to it can read the shared history, latest report and unprotected image files. A search key in `backend/.env` enables external requests that may incur charges.

## Test with the reference checkpoint

Install the [verified checkpoint](../README.md#install-the-model) and test dependencies. From the root, point the suite at a local de-identified JPEG. For example, in a POSIX shell run

```sh
CEREBRAI_TEST_MODEL=real CEREBRAI_TEST_IMAGE=/path/to/example.jpg python -m pytest backend/tests -q
```

In PowerShell set `$env:CEREBRAI_TEST_MODEL = "real"` and `$env:CEREBRAI_TEST_IMAGE = "C:\path\to\example.jpg"` before running Pytest. Tests isolate records and image files and disable live searches. The default suite creates a tiny model and a synthetic image to check the API contract. Model accuracy is checked separately through [evaluation](../README.md#evaluate-your-own-split).
