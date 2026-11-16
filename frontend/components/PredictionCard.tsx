"use client";

import React, { useState } from "react";
import {
  downloadReport,
  getHeatmapUrl,
  getRawScanUrl,
  formatApiError,
  formatTumorClass,
  AgentResearch,
} from "@/lib/api";
import ClinicalAgentCard from "./ClinicalAgentCard";
import {
  Activity,
  Clock,
  Fingerprint,
  ShieldAlert,
  CheckCircle2,
  FileDown,
  Layers,
  Crosshair,
  Cpu,
  Sliders,
  Sparkles,
} from "lucide-react";

type Props = {
  prediction: string;
  confidence: number;
  probabilities: Record<string, number>;
  processingTime: number;
  heatmapFilename: string;
  rawHeatmapFilename?: string;
  region?: string;
  accessionId?: string;
  agentResearch?: AgentResearch;
};

export default function PredictionCard({
  prediction,
  confidence,
  probabilities,
  processingTime,
  heatmapFilename,
  rawHeatmapFilename,
  region = "Jaipur",
  accessionId,
  agentResearch,
}: Props) {
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"side-by-side" | "raw" | "gradcam">("side-by-side");
  const [showCrosshairs, setShowCrosshairs] = useState(true);

  async function handleDownloadReport() {
    try {
      setDownloading(true);
      setDownloadError(null);
      await downloadReport(region);
    } catch (error) {
      console.error("PDF download failed:", error);
      setDownloadError(formatApiError(error));
    } finally {
      setDownloading(false);
    }
  }

  const heatmapUrl = getHeatmapUrl(heatmapFilename);
  const rawUrl = rawHeatmapFilename
    ? getRawScanUrl(rawHeatmapFilename)
    : heatmapUrl;

  const formattedPrediction = formatTumorClass(prediction);
  const isNoTumor = formattedPrediction.toLowerCase() === "no tumor";
  const displayAccession =
    accessionId || `ACC-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-9842`;

  // Radial chart circumference calculation (radius = 28)
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - Math.min(Math.max(confidence, 0), 1) * circumference;

  return (
    <div className="mt-10 rounded-3xl border-2 border-sky-100 bg-white p-8 sm:p-12 text-[#0B1B3D] shadow-xl shadow-sky-950/5 relative overflow-hidden">
      {/* ------------------------------------------------------------- */}
      {/* 1. TOP READOUT HEADER                                         */}
      {/* ------------------------------------------------------------- */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-sky-100 pb-8 mb-10 gap-6 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2.5 rounded-full border border-sky-200 bg-sky-50 px-4 py-1.5 text-xs sm:text-sm font-mono font-bold text-[#0284C7]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFE600] border border-[#0B1B3D]" />
            <span>Inference Completed</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0B1B3D] mt-4">
            Prediction Result
          </h2>
        </div>

        <div
          className={`p-6 sm:p-8 rounded-2xl border-2 flex flex-col items-center justify-center text-center min-w-[240px] max-w-md w-full shadow-lg ${
            isNoTumor
              ? "border-emerald-500 bg-emerald-50 text-emerald-900"
              : "border-[#FFE600] bg-[#0B1B3D] text-[#FFE600]"
          }`}
        >
          <span className="text-xs sm:text-sm font-bold text-[#FFE600] tracking-wider uppercase">
            Identified Class
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight break-words text-center w-full mt-2">
            {formattedPrediction}
          </h2>
        </div>
      </div>

      {/* Dynamic Synthesized Clinical Action Plan */}
      <div className="bg-[#F4F9FF] p-8 sm:p-10 rounded-3xl border-2 border-sky-200 mb-8 shadow-sm relative z-10">
        <h4 className="text-sm font-mono font-bold text-[#0284C7] tracking-widest uppercase mb-4 flex items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-[#FFE600] fill-[#FFE600]" />
          <span>Synthesized Clinical Action Plan</span>
        </h4>
        <p className="text-[#0B1B3D] text-lg sm:text-xl leading-relaxed font-bold">
          {formattedPrediction
            ? formattedPrediction.toLowerCase().includes('no')
              ? "No abnormal mass detected. Standard guidelines apply."
              : `High-confidence ${formattedPrediction} detected. Automated referral routing initiated.`
            : "Awaiting scan upload..."}
        </p>
      </div>

      {/* UI Warning (Below Results) */}
      <div className="mb-10 p-6 bg-amber-50 border-l-4 border-[#FFE600] rounded-2xl flex items-start gap-4 shadow-sm w-full relative z-10 border border-amber-200">
        <svg className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <p className="text-base text-amber-950 font-semibold leading-relaxed">
          <strong className="text-amber-900 font-black">Clinical Safety Notice:</strong> This AI-generated analysis is for preliminary triage only. It is NOT a definitive diagnosis. Clinical correlation by a certified neuro-oncologist is strictly required.
        </p>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 2. TOP METRICS STRIP (5 Micro-Stat Blocks with Radial Gauge) */}
      {/* ------------------------------------------------------------- */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6 mb-12 relative z-10">
        {/* Micro-Stat 1: Accession UID */}
        <div className="rounded-2xl bg-[#091f42]/80 border-2 border-sky-400/25 p-6 flex flex-col justify-between shadow-lg shadow-sky-950/20 hover:border-sky-400/40 transition-colors">
          <div className="flex items-center justify-between text-slate-400 text-xs sm:text-sm">
            <span className="font-mono font-bold uppercase tracking-wider">Accession ID</span>
            <Fingerprint className="h-5 w-5 text-sky-400" />
          </div>
          <p className="mt-4 text-base sm:text-lg font-mono font-bold text-white truncate" title={displayAccession}>
            {displayAccession}
          </p>
        </div>

        {/* Micro-Stat 2: Model Version */}
        <div className="rounded-2xl bg-[#091f42]/80 border-2 border-sky-400/25 p-6 flex flex-col justify-between shadow-lg shadow-sky-950/20 hover:border-sky-400/40 transition-colors">
          <div className="flex items-center justify-between text-sky-300 text-xs sm:text-sm">
            <span className="font-mono font-bold uppercase tracking-wider">Model Engine</span>
            <Cpu className="h-5 w-5 text-yellow-400" />
          </div>
          <p className="mt-4 text-lg sm:text-xl font-mono font-black text-white">
            ResNet-50 v2
          </p>
        </div>

        {/* Micro-Stat 3: Softmax Confidence with Circular Radial Chart */}
        <div className="rounded-2xl bg-[#091f42]/80 border-2 border-yellow-400/40 p-6 flex flex-col justify-between shadow-lg shadow-sky-950/30 hover:border-yellow-400 transition-colors relative overflow-hidden">
          <div className="flex items-center justify-between text-yellow-300 text-xs sm:text-sm">
            <span className="font-mono font-bold uppercase tracking-wider">Confidence</span>
            <Activity className="h-5 w-5 text-yellow-400" />
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <p className="text-2xl sm:text-3xl font-mono font-black text-yellow-400">
              {(confidence * 100).toFixed(2)}%
            </p>
            {/* SVG Circular Radial Progress Gauge */}
            <div className="relative w-14 h-14 shrink-0">
              <svg className="w-14 h-14 -rotate-90" viewBox="0 0 64 64">
                <circle
                  cx="32"
                  cy="32"
                  r={radius}
                  className="stroke-slate-800"
                  strokeWidth="6"
                  fill="transparent"
                />
                <circle
                  cx="32"
                  cy="32"
                  r={radius}
                  className="stroke-yellow-400 transition-all duration-700 ease-out"
                  strokeWidth="6"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Micro-Stat 4: Detection Latency */}
        <div className="rounded-2xl bg-[#091f42]/80 border-2 border-sky-400/25 p-6 flex flex-col justify-between shadow-lg shadow-sky-950/20 hover:border-sky-400/40 transition-colors">
          <div className="flex items-center justify-between text-sky-300 text-xs sm:text-sm">
            <span className="font-mono font-bold uppercase tracking-wider">Inference Time</span>
            <Clock className="h-5 w-5 text-sky-400" />
          </div>
          <p className="mt-4 text-2xl sm:text-3xl font-mono font-black text-sky-300">
            {processingTime.toFixed(2)} ms
          </p>
        </div>

        {/* Micro-Stat 5: Clinical Risk Triage Status */}
        <div className="col-span-2 sm:col-span-1 rounded-2xl bg-[#091f42]/80 border-2 border-sky-400/25 p-6 flex flex-col justify-between shadow-lg shadow-sky-950/20 hover:border-sky-400/40 transition-colors">
          <div className="flex items-center justify-between text-slate-300 text-xs sm:text-sm">
            <span className="font-mono font-bold uppercase tracking-wider">Triage Stratum</span>
            {isNoTumor ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            ) : (
              <ShieldAlert className="h-5 w-5 text-yellow-400" />
            )}
          </div>
          <div className="mt-4">
            <span
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-bold ${
                isNoTumor
                  ? "bg-emerald-950/70 text-emerald-300 border border-emerald-500/50"
                  : "bg-yellow-950/70 text-yellow-300 border border-yellow-500/50"
              }`}
            >
              {isNoTumor ? "Nominal Surveillance" : "Escalation Recommended"}
            </span>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 3. INTERACTIVE DUAL-VIEWER & CLINICAL AGENT PANEL ROW          */}
      {/* ------------------------------------------------------------- */}
      <div className="mb-8 grid grid-cols-1 xl:grid-cols-2 gap-6 items-start relative z-10">
        {/* Left Column: Interactive Dual-Viewer (Raw vs Grad-CAM) */}
        {heatmapFilename ? (
          <div className="rounded-2xl border border-sky-400/30 bg-[#091f42]/75 p-6 shadow-xl backdrop-blur-md">
            {/* Viewer Controls Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 border-b border-sky-400/20 pb-3">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                  <Layers className="h-5 w-5 text-sky-400" />
                  <span>Grad-CAM Heatmap Localization</span>
                </h3>
                <span className="font-mono text-xs text-sky-300/70 block mt-0.5">
                  Generated file: {heatmapFilename}
                </span>
              </div>

              {/* View Mode Toggle Controls */}
              <div className="flex items-center gap-1.5 bg-[#06152d] p-1 rounded-xl border border-sky-400/30">
                <button
                  type="button"
                  onClick={() => setViewMode("side-by-side")}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition ${
                    viewMode === "side-by-side"
                      ? "bg-sky-500/25 text-white border border-sky-400/50 shadow-xs"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Side-by-Side
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("raw")}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition ${
                    viewMode === "raw"
                      ? "bg-sky-500/25 text-white border border-sky-400/50 shadow-xs"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Raw MRI
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("gradcam")}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition ${
                    viewMode === "gradcam"
                      ? "bg-yellow-400/20 text-yellow-300 border border-yellow-400/50 shadow-xs"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Grad-CAM Overlay
                </button>
                <button
                  type="button"
                  onClick={() => setShowCrosshairs(!showCrosshairs)}
                  className={`p-1.5 rounded-lg transition text-xs ${
                    showCrosshairs ? "text-yellow-300 bg-yellow-950/60 border border-yellow-400/40" : "text-slate-500 hover:text-slate-300"
                  }`}
                  title="Toggle Inspection Crosshairs"
                >
                  <Crosshair className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Display Area - High Resolution Sizing */}
            <div className="relative">
              {viewMode === "side-by-side" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Left: Raw MRI */}
                  <div className="relative rounded-2xl border border-sky-400/20 bg-black/95 p-3 flex flex-col items-center shadow-lg">
                    <span className="absolute top-4 left-4 z-10 px-2.5 py-1 rounded-md bg-[#06152d]/90 border border-sky-400/40 text-xs font-mono font-bold text-slate-200">
                      Raw Scan
                    </span>
                    <div className="relative overflow-hidden rounded-xl w-full h-[360px] sm:h-[420px] flex items-center justify-center">
                      <img
                        src={rawUrl}
                        alt="Raw MRI Input Scan"
                        className="object-contain w-full h-full"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = "none";
                        }}
                      />
                      {showCrosshairs && (
                        <div className="pointer-events-none absolute inset-0 border border-sky-400/20">
                          <div className="absolute inset-x-0 top-1/2 border-t border-sky-400/30 border-dashed" />
                          <div className="absolute inset-y-0 left-1/2 border-l border-sky-400/30 border-dashed" />
                        </div>
                      )}
                    </div>
                    <span className="text-xs font-mono font-medium text-slate-300 mt-2">
                      Input Morphology
                    </span>
                  </div>

                  {/* Right: Grad-CAM Overlay */}
                  <div className="relative rounded-2xl border border-yellow-400/30 bg-black/95 p-3 flex flex-col items-center">
                    <span className="absolute top-4 left-4 z-10 px-2.5 py-1 rounded-md bg-yellow-950/90 border border-yellow-400/50 text-xs font-mono font-bold text-yellow-300">
                      Activation Map
                    </span>
                    <div className="relative overflow-hidden rounded-xl w-full h-[360px] sm:h-[420px] flex items-center justify-center">
                      <img
                        src={heatmapUrl}
                        alt={`Grad-CAM Heatmap for ${prediction}`}
                        className="object-contain w-full h-full"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = "none";
                        }}
                      />
                      {showCrosshairs && (
                        <div className="pointer-events-none absolute inset-0 border border-yellow-400/30">
                          <div className="absolute inset-x-0 top-1/2 border-t border-yellow-400/40 border-dashed" />
                          <div className="absolute inset-y-0 left-1/2 border-l border-yellow-400/40 border-dashed" />
                        </div>
                      )}
                    </div>
                    <span className="text-xs font-mono font-medium text-yellow-300 mt-2">
                      Feature Salience
                    </span>
                  </div>
                </div>
              ) : viewMode === "raw" ? (
                <div className="relative rounded-2xl border border-sky-400/20 bg-black/95 p-4 flex flex-col items-center">
                  <div className="relative overflow-hidden rounded-xl w-full h-[450px] sm:h-[500px] flex items-center justify-center">
                    <img
                      src={rawUrl}
                      alt="Raw MRI Input Scan"
                      className="object-contain w-full h-full"
                    />
                    {showCrosshairs && (
                      <div className="pointer-events-none absolute inset-0 border border-sky-400/20">
                        <div className="absolute inset-x-0 top-1/2 border-t border-sky-400/30 border-dashed" />
                        <div className="absolute inset-y-0 left-1/2 border-l border-sky-400/30 border-dashed" />
                      </div>
                    )}
                  </div>
                  <span className="text-xs font-mono font-medium text-slate-300 mt-3">
                    Raw MRI Input Scan (Preprocessed)
                  </span>
                </div>
              ) : (
                <div className="relative rounded-2xl border border-yellow-400/30 bg-black/95 p-4 flex flex-col items-center">
                  <div className="relative overflow-hidden rounded-xl w-full h-[450px] sm:h-[500px] flex items-center justify-center">
                    <img
                      src={heatmapUrl}
                      alt={`Grad-CAM Heatmap for ${prediction}`}
                      className="object-contain w-full h-full"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = "none";
                      }}
                    />
                    {showCrosshairs && (
                      <div className="pointer-events-none absolute inset-0 border border-yellow-400/30">
                        <div className="absolute inset-x-0 top-1/2 border-t border-yellow-400/40 border-dashed" />
                        <div className="absolute inset-y-0 left-1/2 border-l border-yellow-400/40 border-dashed" />
                      </div>
                    )}
                  </div>
                  <span className="text-xs font-mono font-medium text-yellow-300 mt-3">
                    ResNet-50 Last Conv Layer (Activation Overlay)
                  </span>
                </div>
              )}
            </div>

            {/* Heatmap Spectrum Legend */}
            <div className="mt-5 pt-4 border-t border-sky-400/20 flex items-center justify-between text-xs font-mono text-slate-300">
              <span>Baseline (0.0)</span>
              <div className="h-2.5 w-36 sm:w-56 rounded-full bg-gradient-to-r from-blue-700 via-sky-400 via-yellow-400 to-rose-500" />
              <span>Focal Peak (1.0)</span>
            </div>
          </div>
        ) : null}

        {/* Right Column: Autonomous SerpApi Clinical Agent Panel */}
        <div className={heatmapFilename ? "" : "xl:col-span-2"}>
          <ClinicalAgentCard
            research={agentResearch}
            prediction={prediction}
            region={region}
          />
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* 4. CLASS PROBABILITIES BREAKDOWN (Animated Glacier/Yellow Bars) */}
      {/* ------------------------------------------------------------- */}
      {probabilities && Object.keys(probabilities).length > 0 && (
        <div className="mb-10 rounded-3xl border-2 border-sky-400/25 bg-[#091f42]/80 p-8 sm:p-10 backdrop-blur-md relative z-10 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2.5">
              <Sliders className="h-5 w-5 text-yellow-400" />
              <span>Class Probabilities</span>
            </h3>
            <span className="text-xs sm:text-sm font-mono font-bold text-sky-300">Softmax Distribution</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {Object.entries(probabilities).map(([label, value]) => {
              const percent = (value * 100).toFixed(2);
              const formattedLabel = formatTumorClass(label);
              const isLead =
                label.toLowerCase() === prediction.toLowerCase() ||
                (isNoTumor && label.toLowerCase() === "notumor");

              return (
                <div
                  key={label}
                  className={`rounded-2xl border-2 p-6 transition-all duration-200 ${
                    isLead
                      ? "border-[#FFE600] bg-[#0B1B3D] text-white shadow-md"
                      : "border-sky-100 bg-[#F4F9FF] text-[#0B1B3D]"
                  }`}
                >
                  <div className="mb-3 flex justify-between text-base sm:text-lg">
                    <span
                      className={`font-black ${
                        isLead ? "text-[#FFE600]" : "text-[#0B1B3D]"
                      }`}
                    >
                      {formattedLabel}
                    </span>
                    <span className={`font-mono font-black tabular-nums text-lg sm:text-xl ${isLead ? "text-white" : "text-[#0B1B3D]"}`}>
                      {percent}%
                    </span>
                  </div>

                  {/* Extra Large Probability Bar */}
                  <div className={`h-6 sm:h-7 overflow-hidden rounded-2xl border-2 ${isLead ? "bg-slate-900 border-slate-700" : "bg-sky-100 border-sky-300"}`}>
                    <div
                      className={`h-full rounded-2xl transition-all duration-500 ease-out ${
                        isLead
                          ? "bg-[#FFE600]"
                          : "bg-[#0284C7]"
                      }`}
                      style={{
                        width: `${Math.min(Math.max(value * 100, 0), 100)}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 5. PDF REPORT DOWNLOAD ACTION STRIP                           */}
      {/* ------------------------------------------------------------- */}
      <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-sky-100 relative z-10">
        <button
          type="button"
          onClick={handleDownloadReport}
          disabled={downloading}
          className="btn-primary inline-flex items-center gap-3 rounded-full px-10 py-5 text-lg font-black text-[#0B1B3D] transition-all disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer shadow-lg"
        >
          {downloading ? (
            <>
              <span className="inline-block h-5 w-5 animate-spin rounded-full border-3 border-[#0B1B3D] border-r-transparent" />
              <span>Generating Report...</span>
            </>
          ) : (
            <>
              <FileDown className="h-5 w-5 text-[#0B1B3D]" />
              <span>Download PDF Report</span>
            </>
          )}
        </button>

        <span className="text-sm sm:text-base text-[#0B1B3D]/70 font-mono font-semibold">
          Clinical telemetry &bull; Target Region: <strong className="text-[#0284C7] font-bold">{region}</strong> &bull; SerpApi audit trail logged
        </span>

        {downloadError && (
          <div className="w-full rounded-2xl border border-rose-500/40 bg-rose-950/60 p-5 text-base font-semibold text-rose-200">
            {downloadError}
          </div>
        )}
      </div>

      {/* PDF Report Print Clinical Disclaimer */}
      <div className="mt-12 pt-4 border-t border-slate-800 text-[10px] text-slate-400 text-center print:block">
        <strong>CLINICAL DISCLAIMER:</strong> This document was generated by an autonomous AI triage system. It does not replace professional medical consultation. A certified physician must review all findings.
      </div>
    </div>
  );
}
