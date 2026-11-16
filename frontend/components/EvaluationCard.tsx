"use client";

import { useEffect, useState, useCallback } from "react";
import {
  EvaluationMetrics,
  EvaluationPlots,
  getEvaluation,
  getEvaluationPlots,
  getPlotUrl,
  formatTumorClass,
  formatApiError,
} from "@/lib/api";

export type EvaluationTab = "confusion_matrix" | "roc_curve" | "precision_recall";

type Props = {
  metrics?: EvaluationMetrics;
  plots?: EvaluationPlots;
  initialMetrics?: EvaluationMetrics;
  initialPlots?: EvaluationPlots;
  defaultTab?: EvaluationTab | null;
};

export const TAB_CONFIG: {
  id: EvaluationTab;
  label: string;
  explanation: string;
}[] = [
  {
    id: "confusion_matrix",
    label: "Confusion Matrix",
    explanation:
      "Shows how often the model correctly identifies each tumor class and where classifications are confused.",
  },
  {
    id: "roc_curve",
    label: "ROC Curve",
    explanation:
      "Shows the model's class discrimination performance across classification thresholds.",
  },
  {
    id: "precision_recall",
    label: "Precision-Recall",
    explanation:
      "Shows the trade-off between precision and recall across classification thresholds.",
  },
];

export default function EvaluationCard({
  metrics: propMetrics,
  plots: propPlots,
  initialMetrics,
  initialPlots,
  defaultTab = null,
}: Props) {
  const incomingMetrics = propMetrics || initialMetrics || null;
  const incomingPlots = propPlots || initialPlots || null;

  const [metrics, setMetrics] = useState<EvaluationMetrics | null>(incomingMetrics);
  const [plots, setPlots] = useState<EvaluationPlots | null>(incomingPlots);
  const [activeTab, setActiveTab] = useState<EvaluationTab | null>(defaultTab);
  const [loading, setLoading] = useState(!incomingMetrics || !incomingPlots);
  const [error, setError] = useState<string | null>(null);

  const fetchEvaluationData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [metricsData, plotsData] = await Promise.all([
        getEvaluation(),
        getEvaluationPlots(),
      ]);
      setMetrics(metricsData);
      setPlots(plotsData);
    } catch (err) {
      console.error("Failed to load evaluation data:", err);
      setError(formatApiError(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!incomingMetrics || !incomingPlots) {
      fetchEvaluationData();
    }
  }, [incomingMetrics, incomingPlots, fetchEvaluationData]);

  const activeTabConfig = TAB_CONFIG.find((tab) => tab.id === activeTab);

  function handleTabClick(tabId: EvaluationTab) {
    setActiveTab((prev) => (prev === tabId ? null : tabId));
  }

  return (
    <section id="evaluation" className="mx-auto max-w-[1920px] w-full px-6 sm:px-12 lg:px-16 py-16 text-[#0B1B3D]">
      <div className="bg-white rounded-3xl border-2 border-sky-100 p-8 sm:p-12 shadow-xl shadow-sky-950/5">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end border-b border-sky-100 pb-8">
          <div>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-sky-200 bg-sky-50 px-4 py-1.5 text-xs sm:text-sm font-mono font-bold text-[#0284C7]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFE600] border border-[#0B1B3D]" />
              <span>Validated Test Performance</span>
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0B1B3D]">
              Model Evaluation
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#0B1B3D]/70 max-w-4xl leading-relaxed font-medium">
              Performance metrics and diagnostic curves evaluated on the validation dataset using the trained ResNet-50 network.
            </p>
          </div>

          {error && (
            <button
              onClick={fetchEvaluationData}
              className="inline-flex items-center gap-2 self-start rounded-full border border-sky-200 bg-white px-6 py-3 text-sm font-bold text-[#0B1B3D] hover:bg-sky-50 shadow-sm transition cursor-pointer"
            >
              Retry Load
            </button>
          )}
        </div>

        {/* Loading Skeleton */}
        {loading && !metrics && (
          <div className="space-y-8 animate-pulse">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="rounded-2xl border-2 border-sky-100 bg-[#F4F9FF] p-8 text-center"
                >
                  <div className="mx-auto h-5 w-24 rounded bg-sky-200" />
                  <div className="mx-auto mt-4 h-12 w-32 rounded bg-sky-200" />
                </div>
              ))}
            </div>
            <div className="h-48 rounded-2xl border-2 border-sky-100 bg-[#F4F9FF]" />
          </div>
        )}

        {/* Error State */}
        {error && !metrics && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center">
            <p className="font-bold text-lg text-rose-800">
              Unable to load model evaluation data
            </p>
            <p className="mt-2 text-sm text-rose-600">{error}</p>
          </div>
        )}

        {/* Evaluation Metrics Cards */}
        {metrics && (
          <div className="mb-12 grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-4">
            <div className="rounded-2xl border-2 border-[#FFE600] bg-[#0B1B3D] p-8 text-center shadow-xl text-white">
              <span className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-[#FFE600]">
                Accuracy
              </span>
              <p className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-black font-mono tracking-tight text-[#FFE600]">
                {(metrics.accuracy * 100).toFixed(2)}%
              </p>
            </div>

            <div className="rounded-2xl border-2 border-sky-100 bg-[#F4F9FF] p-8 text-center shadow-sm">
              <span className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-[#0284C7]">
                Precision
              </span>
              <p className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-black font-mono tracking-tight text-[#0B1B3D]">
                {(metrics.precision * 100).toFixed(2)}%
              </p>
            </div>

            <div className="rounded-2xl border-2 border-sky-100 bg-[#F4F9FF] p-8 text-center shadow-sm">
              <span className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-[#0284C7]">
                Recall
              </span>
              <p className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-black font-mono tracking-tight text-[#0284C7]">
                {(metrics.recall * 100).toFixed(2)}%
              </p>
            </div>

            <div className="rounded-2xl border-2 border-[#0B1B3D]/20 bg-[#FFE600] p-8 text-center shadow-xl text-[#0B1B3D]">
              <span className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-[#0B1B3D]">
                F1 Score
              </span>
              <p className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-black font-mono tracking-tight text-[#0B1B3D]">
                {(metrics.f1_score * 100).toFixed(2)}%
              </p>
            </div>
          </div>
        )}

        {/* Buttons for Curves & Matrix (Click to toggle display) */}
        <div className="mb-6 border-b border-sky-100 pb-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <span className="text-base font-mono font-bold uppercase tracking-wider text-[#0284C7]">
              Evaluation Visualizations
            </span>
            {activeTab && (
              <button
                type="button"
                onClick={() => setActiveTab(null)}
                className="text-base text-[#0B1B3D]/60 hover:text-[#0B1B3D] font-bold transition flex items-center gap-2 self-start sm:self-auto cursor-pointer"
              >
                <span>Hide Visualization</span>
                <span className="font-mono text-sm px-2.5 py-0.5 rounded-full bg-slate-100 text-[#0B1B3D]">Close</span>
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Model Evaluation Visualizations"
            className="flex flex-wrap items-center gap-3.5"
          >
            {TAB_CONFIG.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-label={tab.label}
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => handleTabClick(tab.id)}
                  className={`inline-flex items-center gap-3 rounded-full px-8 py-4 text-base sm:text-lg font-black transition-all duration-200 cursor-pointer shadow-md ${
                    isSelected
                      ? "btn-primary bg-[#FFE600] text-[#0B1B3D] border border-yellow-300 shadow-xl"
                      : "bg-[#F4F9FF] text-[#0B1B3D] border-2 border-sky-200 hover:border-[#FFE600] hover:bg-white"
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      isSelected ? "bg-[#0B1B3D]" : "bg-[#0284C7]"
                    }`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Visualization One-Line Explanation (Shown ONLY when a tab is active) */}
          {activeTabConfig && (
            <div className="mt-4 flex items-center gap-3 rounded-xl border border-slate-750 bg-[#071224] px-4 py-3 text-sm text-slate-300">
              <span className="h-2 w-2 rounded-full bg-yellow-400 shrink-0" />
              <span className="font-semibold text-yellow-400 font-mono text-xs uppercase tracking-wider">
                {activeTabConfig.label}:
              </span>
              <span className="text-slate-200">{activeTabConfig.explanation}</span>
            </div>
          )}
        </div>

        {/* If no tab selected, show clean prompt */}
        {!activeTab && (
          <div className="rounded-2xl border border-dashed border-sky-400/25 bg-[#06152d]/50 p-8 text-center">
            <p className="text-sm font-medium text-slate-200">
              Diagnostic Visualizations
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Click any button above to display the Confusion Matrix, ROC Curve, or Precision-Recall Curve.
            </p>
          </div>
        )}

        {/* Selected Visualization Panel (Displays ONLY when a button is clicked) */}
        {activeTab && plots && (
          <div
            role="tabpanel"
            id={`panel-${activeTab}`}
            aria-labelledby={`tab-${activeTab}`}
            className="rounded-2xl border border-sky-400/30 bg-[#06152d]/90 p-6 sm:p-8"
          >
            {activeTab === "confusion_matrix" && plots.confusion_matrix && (
              <div className="flex flex-col items-center">
                <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-sky-400/30 bg-black/80 shadow-md p-2">
                  <img
                    src={getPlotUrl(plots.confusion_matrix)}
                    alt="Confusion Matrix"
                    className="w-full object-contain rounded-xl"
                  />
                </div>

                {metrics?.confusion_matrix && metrics?.class_labels && (
                  <div className="mt-8 w-full max-w-2xl">
                    <h4 className="mb-3 text-xs font-mono font-semibold uppercase tracking-wider text-sky-300">
                      Class Confusion Matrix Summary
                    </h4>
                    <div className="overflow-x-auto rounded-xl border border-sky-950 bg-[#081a38]/90 shadow-sm">
                      <table className="w-full text-left text-xs">
                        <thead className="border-b border-sky-950 bg-[#06152d] text-slate-400 font-mono">
                          <tr>
                            <th className="px-4 py-3 font-medium">True \ Pred</th>
                            {metrics.class_labels.map((label) => (
                              <th
                                key={label}
                                className="px-4 py-3 font-semibold text-slate-200"
                              >
                                {formatTumorClass(label)}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-sky-950/80 font-mono">
                          {metrics.confusion_matrix.map((row, rowIdx) => {
                            const rowLabel = metrics.class_labels![rowIdx];
                            return (
                              <tr
                                key={rowLabel}
                                className="hover:bg-sky-950/40 transition"
                              >
                                <td className="px-4 py-3 font-sans font-medium text-slate-200">
                                  {formatTumorClass(rowLabel)}
                                </td>
                                {row.map((val, colIdx) => (
                                  <td
                                    key={colIdx}
                                    className={`px-4 py-3 ${
                                      rowIdx === colIdx
                                        ? "font-bold text-yellow-300 bg-yellow-950/40"
                                        : val > 0
                                        ? "text-sky-300"
                                        : "text-slate-500"
                                    }`}
                                  >
                                    {val}
                                  </td>
                                ))}
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === "roc_curve" && plots.roc_curve && (
              <div className="flex flex-col items-center">
                <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-sky-400/30 bg-black/80 shadow-md p-2">
                  <img
                    src={getPlotUrl(plots.roc_curve)}
                    alt="ROC Curve"
                    className="w-full object-contain rounded-xl"
                  />
                </div>

                {metrics?.roc_curve && (
                  <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 w-full max-w-2xl">
                    {Object.entries(metrics.roc_curve).map(([cls, curve]) => (
                      <div
                        key={cls}
                        className="rounded-xl border border-sky-950 bg-[#081a38]/90 p-3.5 text-center shadow-xs"
                      >
                        <span className="text-xs text-slate-300 block font-medium">
                          {formatTumorClass(cls)}
                        </span>
                        <p className="mt-1 font-mono text-sm font-bold text-yellow-300">
                          AUC {curve.auc.toFixed(3)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "precision_recall" && plots.precision_recall_curve && (
              <div className="flex flex-col items-center">
                <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-sky-400/30 bg-black/80 shadow-md p-2">
                  <img
                    src={getPlotUrl(plots.precision_recall_curve)}
                    alt="Precision Recall Curve"
                    className="w-full object-contain rounded-xl"
                  />
                </div>

                {metrics?.precision_recall_curve && (
                  <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 w-full max-w-2xl">
                    {Object.entries(metrics.precision_recall_curve).map(
                      ([cls, curve]) => (
                        <div
                          key={cls}
                          className="rounded-xl border border-sky-950 bg-[#081a38]/90 p-3.5 text-center shadow-xs"
                        >
                          <span className="text-xs text-slate-300 block font-medium">
                            {formatTumorClass(cls)}
                          </span>
                          <p className="mt-1 font-mono text-sm font-bold text-yellow-300">
                            AP {curve.average_precision.toFixed(3)}
                          </p>
                        </div>
                      ),
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
