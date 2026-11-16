# CerebrAI — Next.js Clinical Frontend Dashboard

Academic Project-Based Learning (PBL) submission for 3rd-year B.Tech Information Technology coursework at Manipal University Jaipur.

---

## Overview

The CerebrAI frontend is an enterprise-grade clinical decision-support interface engineered using **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS**. It communicates with the FastAPI neural inference backend to provide real-time MRI anomaly classification, Grad-CAM anatomical explainability overlays, longitudinal patient tracking, and automated geospatial tertiary referral routing.

---

## Getting Started

### 1. Configure Backend API URL
Copy `.env.local.example` to `.env.local`:

```bash
cp .env.local.example .env.local
```

Ensure `NEXT_PUBLIC_API_URL` points to the active FastAPI backend service:
```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

### 2. Run Development Server

```bash
npm install --legacy-peer-deps
npm run dev
```

Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

---

## Build for Production

```bash
npm run build
npm run start
```

---

## Core Modules & Features

- **MRI Ingestion & Inference:** Diagnostic upload interface supporting axial brain MRI scans (WebP, JPG, PNG, up to 10MB) with client-side validation.
- **Explainable AI (Grad-CAM) Visualizer:** Synchronized dual-viewer overlay highlighting localized anatomical salience regions.
- **Autonomous Decision Agent:** Evidence synthesis coupling diagnostic findings with PubMed clinical standard-of-care guidelines and regional tertiary neurotrauma transfer routing.
- **Model Evaluation Suite:** Segmented tabs for inspecting Confusion Matrix, Multi-Class ROC Curves, and Precision-Recall metrics.
- **Patient History & Longitudinal Trajectory:** Longitudinal tumor tracking across patient accession records with filtering and sorting.
- **Audit-Ready PDF Dossier:** Client-side and server-rendered generation of comprehensive clinical transfer dossiers.

---

## Automated Testing Suite

Built with [Vitest](https://vitest.dev/), [React Testing Library](https://testing-library.com/), and [jsdom](https://github.com/jsdom/jsdom).

```bash
# Run all tests once
npm test

# Run tests in CI mode
npm run test:run

# Run tests in watch mode
npm run test:watch
```
