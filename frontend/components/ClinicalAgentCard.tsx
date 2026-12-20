"use client";

import React, { useState } from "react";
import {
  AgentResearch,
  formatTumorClass,
} from "@/lib/api";
import {
  Sparkles,
  ExternalLink,
  Phone,
  MapPin,
  Building2,
  BookOpen,
  ShieldAlert,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Zap,
} from "lucide-react";

interface Props {
  research?: AgentResearch;
  prediction: string;
  loading?: boolean;
  region?: string;
}

export default function ClinicalAgentCard({
  research,
  prediction,
  loading = false,
  region,
}: Props) {
  const [activeTab, setActiveTab] = useState<"literature" | "facilities">("literature");
  const [showQueries, setShowQueries] = useState(false);

  const formattedPrediction = formatTumorClass(prediction);
  const isNoTumor =
    formattedPrediction.toLowerCase() === "no tumor" ||
    (research && !research.escalation_required);

  if (loading) {
    return (
      <div className="glass-panel rounded-[2.5rem] border border-sky-400/25 bg-[#081a38]/85 p-8 shadow-2xl animate-pulse">
        <div className="flex items-center justify-between border-b border-sky-400/20 pb-4 mb-4">
          <div className="space-y-2">
            <div className="h-4 w-44 rounded bg-slate-800" />
            <div className="h-3 w-64 rounded bg-slate-800" />
          </div>
          <span className="h-6 w-28 rounded-full bg-slate-800" />
        </div>
        <div className="space-y-4">
          <div className="h-16 rounded-xl bg-[#06152d]/60 p-3" />
          <div className="h-28 rounded-xl bg-[#06152d]/60 p-3" />
          <div className="h-28 rounded-xl bg-[#06152d]/60 p-3" />
        </div>
      </div>
    );
  }

  if (!research) {
    return (
      <div className="glass-panel rounded-[2.5rem] border border-sky-400/20 bg-[#081a38]/85 p-8 text-center text-slate-400">
        <p className="text-sm font-medium">Autonomous Clinical Agent research pending or unavailable.</p>
      </div>
    );
  }

  const effectiveRegion = region || research.region || research.patient_city || "Jaipur";

  return (
    <div className="flex flex-col rounded-2xl border border-sky-500/20 bg-[#0a1830] p-6 sm:p-8 text-slate-100 relative shadow-sm">
      {/* Panel Header */}
      <div className="border-b border-slate-800 pb-5 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-[#071224] px-3 py-1 text-xs font-mono font-semibold text-sky-400">
              <span className="h-2 w-2 rounded-full bg-yellow-400" />
              Autonomous Clinical Agent
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-[#071224] px-3 py-1 text-xs font-mono font-semibold text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              {effectiveRegion}
            </span>
          </div>

          <span
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold ${
              isNoTumor
                ? "border border-emerald-500/40 bg-emerald-950/60 text-emerald-300"
                : "border border-yellow-400/40 bg-yellow-950/60 text-yellow-300"
            }`}
          >
            {isNoTumor ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Baseline Guidance</span>
              </>
            ) : (
              <>
                <ShieldAlert className="h-4 w-4 text-yellow-400" />
                <span>Escalation Recommended</span>
              </>
            )}
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-yellow-400" />
          Autonomous Clinical Agent Research &amp; Care Facilities
        </h3>
        <p className="text-sm text-slate-400 mt-1 font-normal">
          SerpApi Tools: <code className="text-yellow-400 font-mono font-semibold bg-slate-900 px-1.5 py-0.5 rounded border border-slate-700">web_search</code> (PubMed/NCCN) &amp;{" "}
          <code className="text-yellow-400 font-mono font-semibold bg-slate-900 px-1.5 py-0.5 rounded border border-slate-700">maps_search</code> (Tertiary Oncology Centers in {effectiveRegion})
        </p>
      </div>

      {research.source_mode && (
        <p className="mb-4 text-sm text-slate-300">
          {research.source_mode === "curated_clinical_benchmark" || research.source_mode === "baseline_guidance"
            ? "Offline examples. Facility listings may be outside the selected region."
            : "Search results may include curated examples."} Verify sources and facility details independently.
        </p>
      )}
      {/* Clinical Guidance / Decision Support Summary */}
      <div
        className={`mb-6 rounded-xl border p-5 text-sm leading-relaxed ${
          isNoTumor
            ? "border-emerald-500/30 bg-emerald-950/30 text-emerald-200"
            : "border-sky-500/20 bg-[#071224] text-slate-200"
        }`}
      >
        <div className="flex items-center gap-2 mb-2 font-bold">
          <Zap className={`h-5 w-5 ${isNoTumor ? "text-emerald-400" : "text-yellow-400"}`} />
          <span className="text-sm font-mono font-bold uppercase tracking-wider text-sky-300">
            Synthesized Clinical Action Plan
          </span>
        </div>
        <p className="leading-relaxed font-medium">{research.clinical_summary}</p>
      </div>

      {/* Autonomous Queries Collapsible */}
      {research.queries_executed && research.queries_executed.length > 0 && (
        <div className="mb-4">
          <button
            type="button"
            onClick={() => setShowQueries(!showQueries)}
            className="flex items-center justify-between w-full text-left font-mono text-[11px] text-slate-400 hover:text-yellow-300 transition py-1 cursor-pointer"
          >
            <span className="flex items-center gap-1.5">
              <Zap className="h-3 w-3 text-yellow-400" />
              <span>{research.queries_executed.length} Autonomous SerpApi Queries Dispatched</span>
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-400">
              {showQueries ? (
                <>
                  <span>Hide</span>
                  <ChevronUp className="h-3 w-3" />
                </>
              ) : (
                <>
                  <span>View</span>
                  <ChevronDown className="h-3 w-3" />
                </>
              )}
            </span>
          </button>
          {showQueries && (
            <div className="mt-2 space-y-1.5 rounded-lg border border-sky-400/20 bg-[#06152d]/90 p-2.5 text-[11px] font-mono text-slate-300">
              {research.queries_executed.map((q, idx) => (
                <div key={idx} className="flex items-start gap-1.5">
                  <span className="text-yellow-400">›</span>
                  <span className="break-all">{q}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab Selectors (Literature vs Facilities) */}
      <div className="flex border-b border-sky-950 mb-4 gap-2">
        <button
          type="button"
          onClick={() => setActiveTab("literature")}
          className={`flex items-center gap-1.5 pb-2.5 px-3 text-xs font-semibold transition border-b-2 cursor-pointer ${
            activeTab === "literature"
              ? "border-yellow-400 text-yellow-300 font-bold"
              : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>Evidence &amp; Clinical Trials ({research.articles?.length || 0})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("facilities")}
          className={`flex items-center gap-1.5 pb-2.5 px-3 text-xs font-semibold transition border-b-2 cursor-pointer ${
            activeTab === "facilities"
              ? "border-yellow-400 text-yellow-300 font-bold"
              : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <Building2 className="h-3.5 w-3.5" />
          <span>Regional Care Centers ({research.facilities?.length || 0})</span>
        </button>
      </div>

      {/* Tab 1: Evidence-Based Literature & Ongoing Clinical Trials */}
      {activeTab === "literature" && (
        <div className="space-y-3 flex-1 overflow-y-auto max-h-96 pr-1">
          {!research.articles || research.articles.length === 0 ? (
            <p className="text-xs text-slate-400 py-4 text-center">
              No literature entries returned for this scan.
            </p>
          ) : (
            research.articles.map((article, idx) => (
              <div
                key={idx}
                className="group rounded-xl border border-sky-950 bg-[#06152d]/70 p-3.5 transition hover:border-sky-400/50 hover:bg-[#091f42]/80"
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <h4 className="text-xs font-semibold text-white group-hover:text-yellow-300 leading-snug">
                    {article.title}
                  </h4>
                  {article.url && (
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 p-1 rounded-md text-sky-400 hover:text-yellow-300 hover:bg-sky-950 transition"
                      title="Open publication"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <p className="text-[11px] text-slate-300 line-clamp-3 leading-relaxed mb-2.5">
                  {article.snippet}
                </p>

                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1.5 border-t border-sky-950">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#091f42] text-slate-300 border border-sky-900 truncate max-w-[200px]">
                    {article.source || "PubMed / Medical Registry"}
                  </span>
                  {article.url && (
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-yellow-400 hover:underline inline-flex items-center gap-1 font-sans text-[11px]"
                    >
                      <span>Read full study</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: Regional Tertiary Neuro-Oncology & Specialized Referral Centers */}
      {activeTab === "facilities" && (
        <div className="space-y-3 flex-1 overflow-y-auto max-h-96 pr-1">
          {!research.facilities || research.facilities.length === 0 ? (
            <div className="rounded-xl border border-sky-950 bg-[#06152d]/70 p-4 text-center">
              <p className="text-xs text-slate-400">
                {isNoTumor
                  ? "Scan is nominal. Specialized tertiary oncology hospital referral is not required."
                  : `No localized hospital facilities found in ${effectiveRegion}.`}
              </p>
            </div>
          ) : (
            research.facilities.map((facility, idx) => (
              <div
                key={idx}
                className="group rounded-xl border border-sky-950 bg-[#06152d]/70 p-3.5 transition hover:border-yellow-400/50 hover:bg-[#091f42]/80"
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <h4 className="text-xs font-semibold text-white group-hover:text-yellow-300 flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                    <span>{facility.name}</span>
                  </h4>
                  {facility.rating !== null && facility.rating !== undefined && (
                    <span className="shrink-0 inline-flex items-center gap-1 rounded-md bg-yellow-950/60 px-1.5 py-0.5 text-[10px] font-mono font-semibold text-yellow-300 border border-yellow-400/40">
                      ★ {facility.rating}
                    </span>
                  )}
                </div>

                {facility.address && (
                  <p className="text-[11px] text-slate-300 flex items-start gap-1.5 mb-2 leading-relaxed">
                    <MapPin className="h-3 w-3 text-slate-400 shrink-0 mt-0.5" />
                    <span>{facility.address}</span>
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-slate-400 pt-2 border-t border-sky-950">
                  {facility.phone ? (
                    <a
                      href={`tel:${facility.phone.replace(/[^0-9+]/g, "")}`}
                      className="inline-flex items-center gap-1 text-slate-300 hover:text-yellow-300 transition"
                      title="Direct phone dialer"
                    >
                      <Phone className="h-3 w-3 text-yellow-400" />
                      <span>{facility.phone}</span>
                    </a>
                  ) : (
                    <span className="text-slate-400">Helpline via portal</span>
                  )}

                  {facility.link && (
                    <a
                      href={facility.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-yellow-400 hover:underline inline-flex items-center gap-1 ml-auto text-[11px] font-sans"
                    >
                      <span>Visit Center Portal</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
