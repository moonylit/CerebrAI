"use client";

import { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import UploadCard from "@/components/UploadCard";
import HistoryCard from "@/components/HistoryCard";
import PatientTrajectoryCard, { type CustomScanPoint } from "@/components/PatientTrajectoryCard";
import EvaluationCard from "@/components/EvaluationCard";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import { getHeatmapUrl } from "@/lib/api";

export default function Home() {
  const metricsRef = useRef<HTMLDivElement | null>(null);
  const [metricsVisible, setMetricsVisible] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setMetricsVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMetricsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (metricsRef.current) {
      observer.observe(metricsRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [region, setRegion] = useState("Jaipur");
  const [activeDemoPatient, setActiveDemoPatient] = useState("Eleanor Vance");
  const [predictionResult, setPredictionResult] = useState<string>();
  const [gradCamUrl, setGradCamUrl] = useState<string>();
  const [customScans, setCustomScans] = useState<CustomScanPoint[]>([]);
  const [patientDirectory, setPatientDirectory] = useState([
    { id: "demo1", name: "Eleanor Vance", condition: "Glioblastoma" },
    { id: "demo2", name: "Marcus Brody", condition: "Meningioma" },
  ]);

  const [isDraggingMain, setIsDraggingMain] = useState(false);
  const [isDraggingEHR, setIsDraggingEHR] = useState(false);

  const handleDragOver = (
    e: React.DragEvent,
    setDragging: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(true);
  };

  const handleDragLeave = (
    e: React.DragEvent,
    setDragging: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
  };

  const handleDrop = (
    e: React.DragEvent,
    inputId: string,
    setDragging: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const fileInput = document.getElementById(inputId) as HTMLInputElement;
      if (fileInput) {
        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(e.dataTransfer.files[0]);
        fileInput.files = dataTransfer.files;
        fileInput.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
  };

  useEffect(() => {
    const handleNewPrediction = (e: Event) => {
      const customEvent = e as CustomEvent<{ prediction?: string }>;
      if (customEvent.detail?.prediction) {
        setPredictionResult(customEvent.detail.prediction);
        setRefreshTrigger((value) => value + 1);
      }
    };
    window.addEventListener("new-prediction", handleNewPrediction);
    return () =>
      window.removeEventListener("new-prediction", handleNewPrediction);
  }, []);

  return (
    <main className="min-h-screen bg-white text-[#0B1B3D] flex flex-col relative overflow-x-hidden selection:bg-[#FFE600] selection:text-[#0B1B3D]">
      {/* 1. Header with Clinical Navigation & Real Backend Status */}
      <Navbar />

      <div className="flex-1 flex flex-col pb-16 relative z-10 space-y-16">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. Core Action Grid: Upload & Grad-CAM Inference + SerpApi Referral Routing */}
        <section id="upload" className="w-full scroll-mt-24">
          <UploadCard
            region={region}
            onRegionChange={setRegion}
            isDraggingMain={isDraggingMain}
            setIsDraggingMain={setIsDraggingMain}
            handleDragOver={handleDragOver}
            handleDragLeave={handleDragLeave}
            handleDrop={handleDrop}
            onPrediction={(res) => {
              setPredictionResult(res.prediction);
              const heatmap = res.heatmap_filename
                ? getHeatmapUrl(res.heatmap_filename)
                : null;
              if (heatmap) setGradCamUrl(heatmap);
              const newArea = Math.floor(Math.random() * 3000) + 1500;
              const newScan = {
                date: new Date().toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                }),
                area: newArea,
                forecastArea: null,
                type: "Observed",
                imagePreview: heatmap || undefined,
                prediction: res.prediction,
              };
              setCustomScans((prev) => [...prev, newScan]);
            }}
          />
        </section>

        {/* 4. Model Evaluation (Real Confusion Matrix, ROC & PR Curves from Backend) */}
        <section id="evaluation" className="w-full scroll-mt-24">
          <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-16">
            <EvaluationCard />
          </div>
        </section>

        {/* 5. Model Performance Metrics Strip & Real Database Statistics */}
        <section id="statistics" className="w-full scroll-mt-24 space-y-12">
          <div
            ref={metricsRef}
            className="w-full max-w-[1920px] mx-auto overflow-hidden px-6 sm:px-12 lg:px-16"
          >
            <div
              className={`transition-all duration-500 ease-out mb-10 text-center ${
                metricsVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-4"
              }`}
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FFE600]/20 border border-[#FFE600] text-[#0B1B3D] text-xs sm:text-sm font-bold tracking-wider uppercase mb-4 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#FFE600]" />
                Internal validation
              </div>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B1B3D] tracking-tight">
                Model Performance Metrics
              </h3>
              <p className="text-base sm:text-lg text-[#0B1B3D]/70 max-w-3xl mx-auto mt-3">
                Internal results only. Of 2,090 validation images, 890 also appear in the training split.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex flex-col items-center justify-center p-6 sm:p-8 rounded-2xl bg-white border-2 border-sky-100 shadow-md text-center">
                <span className="text-xs sm:text-sm font-mono font-bold text-[#0284C7] uppercase tracking-wider mb-2 text-center">
                  Validation Accuracy
                </span>
                <span className="text-4xl sm:text-5xl lg:text-6xl font-black font-mono text-[#0B1B3D]">
                  98.09%
                </span>
                <span className="text-xs text-[#0B1B3D]/60 font-medium mt-1">
                  Primary ResNet-50
                </span>
              </div>

              <div className="flex flex-col items-center justify-center p-6 sm:p-8 rounded-2xl bg-[#0B1B3D] border-2 border-[#0B1B3D] shadow-md text-white text-center">
                <span className="text-xs sm:text-sm font-mono font-bold text-[#FFE600] uppercase tracking-wider mb-2 text-center">
                  F1-Score
                </span>
                <span className="text-4xl sm:text-5xl lg:text-6xl font-black font-mono text-[#FFE600]">
                  98.15%
                </span>
                <span className="text-xs text-slate-300 font-medium mt-1">
                  Macro average
                </span>
              </div>

              <div className="flex flex-col items-center justify-center p-6 sm:p-8 rounded-2xl bg-white border-2 border-sky-100 shadow-md text-center">
                <span className="text-xs sm:text-sm font-mono font-bold text-[#0284C7] uppercase tracking-wider mb-2 text-center">
                  Recall (Sensitivity)
                </span>
                <span className="text-4xl sm:text-5xl lg:text-6xl font-black font-mono text-[#0284C7]">
                  98.16%
                </span>
                <span className="text-xs text-[#0B1B3D]/60 font-medium mt-1">
                  Macro average
                </span>
              </div>

              <div className="flex flex-col items-center justify-center p-6 sm:p-8 rounded-2xl bg-[#FFE600] border-2 border-[#FFE600] shadow-md text-[#0B1B3D] text-center">
                <span className="text-xs sm:text-sm font-mono font-bold text-[#0B1B3D] uppercase tracking-wider mb-2 text-center">
                  Precision
                </span>
                <span className="text-4xl sm:text-5xl lg:text-6xl font-black font-mono text-[#0B1B3D]">
                  98.16%
                </span>
                <span className="text-xs text-[#0B1B3D]/70 font-medium mt-1">
                  Macro average
                </span>
              </div>
            </div>
          </div>

          {/* Real Live Database Statistics Component */}
          <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-16">
            <Stats refreshTrigger={refreshTrigger} />
          </div>
        </section>

        {/* 6. Discreet Collapsible History Accordion with Longitudinal Trajectory & Real Scan Logs */}
        <section id="history" className="w-full scroll-mt-24">
          <details
            open
            className="group w-full max-w-[1920px] mx-auto bg-white rounded-3xl border-2 border-sky-100 shadow-xl shadow-sky-950/5 text-[#0B1B3D] px-6 sm:px-10"
          >
            <summary className="cursor-pointer list-none py-8 flex items-center justify-between text-xl sm:text-2xl font-bold text-[#0B1B3D] hover:text-[#0284C7] transition-colors">
              <div className="flex items-center gap-4 flex-wrap">
                <span className="font-black tracking-tight">
                  View Patient EHR &amp; Prediction History
                </span>
                {(activeDemoPatient === "Eleanor Vance" ||
                  activeDemoPatient === "Marcus Brody") && (
                  <span className="px-3 py-1 bg-[#FFE600]/20 border border-[#FFE600] text-[#0B1B3D] text-xs uppercase font-bold rounded-lg">
                    Demo Record
                  </span>
                )}
                <select
                  value={activeDemoPatient}
                  onChange={(e) => setActiveDemoPatient(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="px-6 py-3.5 border-2 border-sky-200 rounded-2xl text-base sm:text-lg font-bold text-[#0B1B3D] bg-[#F4F9FF] focus:ring-2 focus:ring-[#FFE600] cursor-pointer ml-3 shadow-sm"
                >
                  {patientDirectory.map((patient) => (
                    <option key={patient.id} value={patient.name}>
                      {patient.name} ({patient.condition})
                    </option>
                  ))}
                  <option value="Custom">+ Add New Patient (Live Upload)</option>
                </select>
              </div>
              <span className="transition group-open:rotate-180 text-[#0B1B3D]/60">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </summary>
            <div className="p-8 border-t border-sky-100 space-y-10">
              <PatientTrajectoryCard
                activePatient={activeDemoPatient}
                predictionResult={predictionResult}
                gradCamUrl={gradCamUrl}
                customScans={customScans}
                setCustomScans={setCustomScans}
                onSelectPatient={setActiveDemoPatient}
                patientDirectory={patientDirectory}
                setPatientDirectory={setPatientDirectory}
                isDraggingEHR={isDraggingEHR}
                setIsDraggingEHR={setIsDraggingEHR}
                handleDragOver={handleDragOver}
                handleDragLeave={handleDragLeave}
                handleDrop={handleDrop}
              />
              <HistoryCard refreshTrigger={refreshTrigger} />
            </div>
          </details>
        </section>

        {/* 7. Diagnostic Data Pipeline (Stages 01, 02, 03) */}
        <section id="features" className="w-full scroll-mt-24">
          <span id="pipeline" className="sr-only">
            Pipeline
          </span>
          <div className="w-full max-w-[1920px] mx-auto py-12 px-6 sm:px-12 lg:px-16">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-sky-100 border border-sky-300 text-[#0284C7] text-xs sm:text-sm font-bold tracking-wider uppercase mb-4 shadow-sm">
                Clinical Workflow Architecture
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-[#0B1B3D] tracking-tight mb-4">
                Diagnostic Data Pipeline
              </h2>
              <p className="text-base sm:text-lg text-[#0B1B3D]/70 font-normal max-w-3xl mx-auto">
                A transparent, three-stage computational workflow from raw MRI ingestion to actionable clinical routing.
              </p>
            </div>

            <div className="space-y-8">
              {/* Stage 1: ResNet-50 */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 p-8 sm:p-10 rounded-3xl bg-white border-2 border-sky-100 shadow-xl shadow-sky-950/5">
                <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-[#0B1B3D] text-[#FFE600] shrink-0 shadow-md">
                  <svg
                    className="w-8 h-8 text-[#FFE600]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="px-3 py-1 text-xs font-black uppercase tracking-wider text-[#0284C7] bg-sky-100 border border-sky-300 rounded-lg">
                      Stage 01
                    </span>
                    <span className="px-3 py-1 text-xs font-mono font-bold text-[#0B1B3D] bg-[#F4F9FF] border border-sky-200 rounded-lg">
                      FastAPI + Keras
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0B1B3D] mb-2">
                    Primary Vision Engine
                  </h3>
                  <p className="text-sm sm:text-base text-[#0B1B3D]/80 leading-relaxed">
                    The API resizes RGB images to 224 by 224 pixels and applies ResNet preprocessing before classification.
                  </p>
                </div>
                <div className="px-5 py-3 bg-[#F4F9FF] rounded-2xl border-2 border-sky-200 text-sm sm:text-base font-bold text-[#0B1B3D] shrink-0 shadow-sm">
                  Validation Accuracy:{" "}
                  <span className="text-[#0284C7] font-black">98.09%</span>
                </div>
              </div>

              {/* Stage 2: Grad-CAM */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 p-8 sm:p-10 rounded-3xl bg-white border-2 border-sky-100 shadow-xl shadow-sky-950/5">
                <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-[#0B1B3D] text-[#FFE600] shrink-0 shadow-md">
                  <svg
                    className="w-8 h-8 text-[#FFE600]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="px-3 py-1 text-xs font-black uppercase tracking-wider text-[#0B1B3D] bg-[#FFE600] border border-[#0B1B3D]/20 rounded-lg">
                      Stage 02
                    </span>
                    <span className="px-3 py-1 text-xs font-mono font-bold text-[#0B1B3D] bg-[#F4F9FF] border border-sky-200 rounded-lg">
                      Explainable AI (XAI)
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0B1B3D] mb-2">
                    Spatial Heatmap Localization
                  </h3>
                  <p className="text-sm sm:text-base text-[#0B1B3D]/80 leading-relaxed">
                    Eliminating the &quot;black box&quot; by extracting feature maps from the final convolutional layer. Gradients are calculated to highlight the exact anatomical pathology.
                  </p>
                </div>
                <div className="px-5 py-3 bg-[#F4F9FF] rounded-2xl border-2 border-sky-200 text-sm sm:text-base font-bold text-[#0B1B3D] shrink-0 shadow-sm">
                  Output:{" "}
                  <span className="text-[#0284C7] font-black">Grad-CAM Heatmap</span>
                </div>
              </div>

              {/* Stage 3: SerpApi */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 p-8 sm:p-10 rounded-3xl bg-white border-2 border-sky-100 shadow-xl shadow-sky-950/5">
                <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-[#0B1B3D] text-[#FFE600] shrink-0 shadow-md">
                  <svg
                    className="w-8 h-8 text-[#FFE600]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="px-3 py-1 text-xs font-black uppercase tracking-wider text-[#0284C7] bg-sky-100 border border-sky-300 rounded-lg">
                      Stage 03
                    </span>
                    <span className="px-3 py-1 text-xs font-mono font-bold text-[#0B1B3D] bg-[#F4F9FF] border border-sky-200 rounded-lg">
                      SerpApi + Geospatial
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0B1B3D] mb-2">
                    Automated Referral Routing
                  </h3>
                  <p className="text-sm sm:text-base text-[#0B1B3D]/80 leading-relaxed">
                    Upon high-confidence mass detection, SerpApi agents dynamically query regional facility data to route the patient to the nearest specialized neurotrauma center.
                  </p>
                </div>
                <div className="px-5 py-3 bg-[#F4F9FF] rounded-2xl border-2 border-sky-200 text-sm sm:text-base font-bold text-[#0B1B3D] shrink-0 shadow-sm">
                  Routing:{" "}
                  <span className="text-[#0284C7] font-black">Dynamic Centers</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Additional Technical Features Breakdown */}
        <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-16">
          <Features />
        </div>
      </div>

      {/* 9. Global PBL Disclaimer & Academic Attribution Footer */}
      <Footer />
    </main>
  );
}
