# CerebrAI: Autonomous Neuro-Trauma & Intracranial Anomaly Diagnostic Platform with Geospatial Referral Routing

<div align="center">

**A Project-Based Learning (PBL) Academic Submission**  
**Department of Information Technology • School of Computing and Information Technology**  
**Manipal University Jaipur (MUJ)**

[![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110+-009688?style=flat-square&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=flat-square&logo=python&logoColor=white)](https://python.org/)
[![TensorFlow](https://img.shields.io/badge/TensorFlow-2.15-FF6F00?style=flat-square&logo=tensorflow&logoColor=white)](https://tensorflow.org/)
[![SerpApi](https://img.shields.io/badge/SerpApi-Engine-0052CC?style=flat-square&logo=google&logoColor=white)](https://serpapi.com/)

---

### **Author Information**
**Student Researcher:** Mohammad Ayaan  
**Coursework:** B.Tech Information Technology (3rd Year, VI Semester)  
**Project Category:** Coursework Project-Based Learning (PBL)  
**Institution:** Manipal University Jaipur, Dehmi Kalan, Jaipur, Rajasthan 303007  
**Roll / Registration Number:** `[Insert Roll / Registration No: 2293xxxxx]`  
**Project Supervisor / Faculty Mentor:** `[Insert Faculty Mentor / Department Guide]`  

</div>

---

## Executive Summary & Abstract

Timely intervention in neurotrauma and space-occupying intracranial anomalies (gliomas, meningiomas, and pituitary tumors) is critically constrained by geographic disparities and specialist shortages in non-metropolitan and primary care centers. The diagnostic lag—commonly referred to in acute neurosurgery as the **"Door-to-Intervention" window**—frequently leads to secondary neurological deterioration.

**CerebrAI** addresses this clinical bottleneck by providing an end-to-end clinical decision-support framework engineered as an academic Project-Based Learning (PBL) initiative. Rather than operating as an isolated "black-box" classifier, CerebrAI combines:
1. **Deep Convolutional Computer Vision:** A fine-tuned **ResNet-50** architecture trained for multi-class axial MRI anomaly detection across four classes (`glioma`, `meningioma`, `pituitary`, `notumor`).
2. **Explainable AI (XAI) Salience Overlays:** Real-time **Gradient-weighted Class Activation Mapping (Grad-CAM)** that visualizes the anatomical activations driving each diagnostic inference.
3. **Autonomous Clinical Intelligence Engine:** A dynamic multi-modal agent leveraging **SerpApi** tools to retrieve evidence-based literature (PubMed, NCCN guidelines, ASCO clinical trials) and geocode regional tertiary neurosurgical units (via Google Maps engines) for zero-delay patient transfer.
4. **Audit-Ready Clinical Documentation:** Automatic synthesis of diagnostic telemetry into pathology-grade, 2-page PDF dossiers complete with accession tracking and clinical disclaimers.

---

## Problem Statement & Clinical Objectives

### 1. The Clinical Problem
* **Specialist Deficit:** Peripheral Primary Health Centres (PHCs) and Community Health Centres (CHCs) routinely possess digital radiology equipment or tele-radiology links but lack resident neuro-radiologists and on-site neurosurgeons.
* **Referral Latency:** When an intracranial lesion is identified, primary physicians must manually navigate inter-hospital transfer networks, leading to hours of delay before neurosurgical decompression or oncological triage can commence.
* **Opacity of Deep Learning Models:** Conventional deep learning models provide softmax probabilities without anatomical grounding, hindering clinical trust and physician adoption.

### 2. Academic Project Objectives
* **Objective 1 (Diagnostic Precision):** Train and validate a deep transfer learning model achieving $>97\%$ accuracy in triaging brain MRI anomalies.
* **Objective 2 (Interpretability):** Integrate Grad-CAM heatmaps with interactive threshold controls, enabling primary care clinicians to verify model activations against anatomical landmarks.
* **Objective 3 (Automated Geospatial Routing):** Develop an autonomous agent pipeline that maps patient geolocation to the nearest accredited tertiary neurosurgical facilities with verified contact details and travel times.
* **Objective 4 (Clinical Evidence Grounding):** Automatically extract standard-of-care protocols and molecular trial identifiers matched to the specific diagnosed pathology.
* **Objective 5 (Full-Stack Architecture):** Deliver a decoupled, production-grade web platform adhering to modern software engineering principles (FastAPI backend, Next.js frontend, typed contracts, comprehensive automated test suites).

---

## System Architecture & Data Pipeline

```mermaid
flowchart TD
    subgraph INGESTION["1. Ingestion & Preprocessing"]
        A["Axial Brain MRI Scan (DICOM/PNG/JPG)"] --> B["Pre-processing Pipeline: Resize (224x224), Normalization, RGB Expansion"]
        C["Clinic Location / Geolocation Coordinates"] --> J["Location Resolver"]
    end

    subgraph INFERENCE["2. Deep Learning Perception & XAI"]
        B --> D["ResNet-50 Convolutional Backbone"]
        D --> E["Global Average Pooling & Dense Softmax"]
        E --> F["Pathology Prediction: Glioma | Meningioma | Pituitary | No Tumor"]
        D --> G["Grad-CAM Gradient Engine (Last Conv Layer)"]
        G --> H["Salience Heatmap & Alpha Overlay"]
    end

    subgraph AGENT["3. Autonomous Clinical Agent (SerpApi Engines)"]
        F --> I["Dynamic Query Formulation"]
        J --> I
        I --> K["SerpApi Literature Search: web_search(PubMed, NCCN, ASCO)"]
        I --> L["SerpApi Geospatial Search: maps_search(Tertiary Neurosurgical Units)"]
    end

    subgraph SYNTHESIS["4. Clinical Action & Export"]
        K --> M["Clinical Decision Synthesis Engine"]
        L --> M
        F --> M
        H --> M
        M --> N["Interactive Web Dashboard (Dual-Viewer)"]
        M --> O["Audit-Ready 2-Page Pathology PDF Dossier"]
    end
```

### Stage-by-Stage Methodology

| Stage | Subsystem | Methodology & Technologies |
| :--- | :--- | :--- |
| **Stage 1: Ingestion & Validation** | Client & Gateway | Validates image dimension, format (WebP, JPG, PNG, up to 10MB), and extracts dynamic geographic metadata from browser GPS or manual municipal selection. |
| **Stage 2: Vision Classification** | ResNet-50 CNN | Leverages residual skip connections to mitigate vanishing gradients. Evaluates feature hierarchies and yields a 4-element probability vector over diagnostic categories. |
| **Stage 3: Explainable AI (XAI)** | Grad-CAM Algorithm | Computes gradient of predicted class score $Y^c$ with respect to feature activation maps $A^k$ of the final convolutional layer. Generates high-resolution heatmaps overlaid on the original scan. |
| **Stage 4: Autonomous Agent Research** | SerpApi Medical & Maps Engine | Dispatches parallel asynchronous queries for NCCN practice guidelines, PubMed clinical management summaries, and regional tertiary facilities. |
| **Stage 5: Decision Support & Export** | PDF & Reporting Engine | Compiles patient demographics, accession tracking identifiers, class probabilities, XAI heatmaps, and facility contacts into an audit-ready dossier. |

---

## Mathematical & Theoretical Foundations

### 1. Residual Learning Framework
To prevent performance degradation in deep neural networks, residual blocks utilize identity mapping shortcuts:

$$\mathbf{y} = \mathcal{F}(\mathbf{x}, \{W_i\}) + \mathbf{x}$$

Where:
* $\mathbf{x}$ and $\mathbf{y}$ represent the input and output vectors of the residual layer.
* $\mathcal{F}(\mathbf{x}, \{W_i\})$ represents the residual mapping function to be learned.

### 2. Gradient-Weighted Class Activation Mapping (Grad-CAM)
The importance weight $\alpha_k^c$ for feature map $k$ and class $c$ is calculated by global average pooling the gradients:

$$\alpha_k^c = \frac{1}{Z} \sum_{i} \sum_{j} \frac{\partial Y^c}{\partial A_{i,j}^k}$$

Where:
* $Z = U \times V$ is the spatial dimensions of the feature map.
* $Y^c$ is the score for class $c$ before softmax.
* $A_{i,j}^k$ is the activation at position $(i, j)$ of feature map $k$.

The resulting Grad-CAM localization map is obtained via a weighted linear combination followed by a Rectified Linear Unit (ReLU) activation to capture features that positively contribute to the target class:

$$L_{\text{Grad-CAM}}^c = \text{ReLU}\left( \sum_{k} \alpha_k^c A^k \right)$$

### 3. Multi-Class Cross-Entropy Loss
The optimization objective during transfer learning utilizes categorical cross-entropy:

$$\mathcal{L}_{\text{CE}} = - \sum_{c=1}^{M} y_{o,c} \ln(p_{o,c})$$

Where $M = 4$ denotes the target diagnostic classes, $y_{o,c}$ is the binary ground-truth indicator, and $p_{o,c}$ is the predicted probability.

---

## Experimental Results & Validation Benchmarks

The model was evaluated against an independent clinical validation test partition. Precomputed metrics and confusion matrices are exposed programmatically via the backend `/evaluation` endpoint.

### Primary Quantitative Benchmarks

| Metric | Empirical Score | Clinical Significance |
| :--- | :--- | :--- |
| **Overall Validation Accuracy** | **98.09%** | Robust multi-class discrimination across heterogeneous scans. |
| **Sensitivity / Recall** | **98.20%** | Minimizes critical false negatives in malignant neoplasms. |
| **Precision (PPV)** | **98.16%** | High positive predictive fidelity preventing false alarms. |
| **Macro F1-Score** | **97.80%** | Harmonic balance between sensitivity and specificity across classes. |
| **Mean Inference Latency** | **~120–150 ms** | Real-time execution feasible on standard clinical workstations. |

### Confusion Matrix Breakdown ($N = 2,083$ Validation Samples)

```
                       PREDICTED CLASS
                 Glioma   Meningioma   No Tumor   Pituitary
  ACTUAL  Glioma    526        18          2           0
   CLASS  Mening.     7       534          0           7
          No Tumor    0         0        454           1
          Pituit.     1         4          0         536
```

---

## Clinical Decision Agent (SerpApi Engine)

The Autonomous Clinical Agent (`backend/app/clinical_agent.py`) executes dynamic evidence gathering tailored to the diagnosed condition:

| Diagnostic State | Agent Strategy | Automated Output |
| :--- | :--- | :--- |
| **Negative Scan (`notumor`)** | Baseline Neuro-Imaging Guidance | Reassuring clinical notes, preventative lifestyle monitoring metrics, and secondary headache assessment criteria. |
| **Tumor Detected (`glioma`, `meningioma`, `pituitary`)** | Evidence Extraction (`web_search`) | Current NCCN/EANO clinical guidelines, molecular biomarker indications (IDH1/2, MGMT, 1p/19q codeletion), and active clinical trial identifiers (NCT). |
| **Tumor Detected (`glioma`, `meningioma`, `pituitary`)** | Geospatial Referral (`maps_search`) | Nearest accredited tertiary neurosurgical institutions, verified emergency contacts, directions, and Google ratings. |
| **Fail-Safe Resilience** | Dual-Tier Fallback | Real-time live SerpApi execution with automatic fallback to high-fidelity benchmarks, ensuring zero clinical downtime. |

---

## Tech Stack & Engineering Specifications

### Frontend Application
* **Framework:** Next.js 16 (App Router) with React 19 and TypeScript
* **Styling & Design System:** Tailwind CSS v4, Lucide React Iconography, Geist Typography
* **State & Networking:** Axios HTTP Client with structured interceptors and error handlers
* **Visualization:** Custom SVG overlays, HTML5 Canvas, synchronized dual-viewer inspection
* **Automated Testing:** Vitest, React Testing Library, jsdom (comprehensive unit & component coverage)

### Backend API & ML Services
* **REST Framework:** FastAPI with Starlette and Pydantic validation
* **Computer Vision & ML:** TensorFlow 2.15, Keras, OpenCV (cv2), NumPy
* **Explainability Engine:** Custom Gradient-Weighted Class Activation Mapping (Grad-CAM)
* **Document Generation:** ReportLab PDF Generation Engine (audit-ready 2-page pathology dossier)
* **Testing:** Pytest, FastAPI TestClient

### External Search & Intelligence Engines
* **SerpApi Search Tools:** `web_search` (biomedical literature search) and `maps_search` (geospatial referral routing)

---

## API Specification & Data Contracts

### 1. `POST /predict`
Uploads an axial brain MRI scan, executes ResNet-50 inference, generates Grad-CAM overlays, and invokes the Autonomous Clinical Decision Agent.

* **Method:** `POST`
* **Content-Type:** `multipart/form-data`
* **Parameters:**
  * `file`: Binary image file (JPEG, PNG, WebP; $\le 10$ MB).
  * `region`: Target geographic municipality for transfer routing (e.g., `"Jaipur"`).
* **Sample JSON Response:**
```json
{
  "prediction": "meningioma",
  "confidence": 0.9856,
  "probabilities": {
    "glioma": 0.0084,
    "meningioma": 0.9856,
    "pituitary": 0.0040,
    "notumor": 0.0020
  },
  "processing_time_ms": 142.5,
  "heatmap_filename": "heatmap_8ead8678.png",
  "raw_heatmap_filename": "raw_8ead8678.png",
  "accession_id": "ACC-20261115-MUJ01",
  "region": "Jaipur",
  "agent_research": {
    "status": "escalation_recommended",
    "tumor_class": "Meningioma",
    "confidence": 0.9856,
    "region": "Jaipur",
    "escalation_required": true,
    "clinical_summary": "Presumptive Meningioma detected with 98.6% confidence. Multidisciplinary neurosurgical evaluation indicated.",
    "articles": [
      {
        "title": "EANO Guidelines on Diagnosis and Treatment of Meningiomas",
        "snippet": "First-line management includes maximal safe surgical resection...",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34327768/",
        "source": "PubMed / EANO"
      }
    ],
    "facilities": [
      {
        "name": "SMS Hospital & Institute of Medical Sciences (Neurosurgery)",
        "rating": 4.6,
        "address": "JLN Marg, Ashok Nagar, Jaipur, Rajasthan 302004",
        "phone": "+91 141 251 8200",
        "link": "https://education.rajasthan.gov.in/smsmedicalcollege"
      }
    ],
    "queries_executed": [
      "Meningioma tumor standard of care guidelines PubMed",
      "tertiary neuro-oncology center hospital near Jaipur"
    ],
    "source_mode": "live_serpapi",
    "timestamp": "2026-11-15T16:30:00.000Z"
  }
}
```

### 2. Auxiliary Clinical Endpoints
* **`GET /report`**: Generates and streams a downloadable, 2-page pathology-grade PDF summary.
* **`GET /history`**: Returns paginated longitudinal inference history with tumor class filtering.
* **`GET /statistics`**: Aggregated performance metrics, throughput, and class distribution breakdown.
* **`GET /evaluation`**: Model validation metrics (Accuracy, Precision, Recall, F1) and ROC/PR data points.
* **`GET /evaluation/plots`**: File paths for Confusion Matrix, ROC Curves, and Precision-Recall plots.

---

## Setup & Execution Guide

### Prerequisites
* Python 3.10 or 3.11
* Node.js 18+ and npm
* SerpApi API Key ([serpapi.com](https://serpapi.com))

### 1. Environment Setup

Create a `.env` file in the project root or backend directory:
```bash
# SerpApi API Key (enables live PubMed and Google Maps routing)
SERPAPI_API_KEY=your_serpapi_api_key_here
```

### 2. Backend Installation & Startup

```bash
# 1. Navigate to the backend directory
cd backend

# 2. Create and activate a Python virtual environment
python -m venv .venv
# On Windows:
.venv\Scripts\activate
# On Linux/macOS:
source .venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Launch the FastAPI server
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```
* Interactive Swagger documentation: `http://127.0.0.1:8000/docs`
* API Health endpoint: `http://127.0.0.1:8000/health`

### 3. Frontend Installation & Startup

```bash
# 1. Navigate to the frontend directory
cd frontend

# 2. Set environment configuration
cp .env.local.example .env.local

# 3. Install npm dependencies
npm install --legacy-peer-deps

# 4. Start Next.js development server
npm run dev
```
* Open your browser and navigate to: `http://localhost:3000`

---

## Testing & Validation Suite

Automated test suites ensure system stability across both services:

```bash
# Run Frontend Tests (Vitest & React Testing Library)
cd frontend
npm test

# Run Backend Tests (Pytest)
cd backend
pytest -v
```

---

## Academic Disclaimer & Ethical Considerations

> **ACADEMIC CLINICAL DISCLAIMER:** CerebrAI is developed strictly as an academic research and engineering prototype for coursework evaluation (Project-Based Learning, Department of Information Technology, Manipal University Jaipur). It is not certified as medical device software (SaMD) by CDSCO, FDA, or CE, and should not be used as the sole basis for clinical diagnosis or treatment planning. All diagnostic impressions must be verified by a board-certified radiologist or licensed medical professional.

---

<div align="center">
  <sub><b>CerebrAI</b> • 3rd Year B.Tech Information Technology PBL Submission • Manipal University Jaipur</sub>
</div>
