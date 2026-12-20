"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import {
  HistoryItem,
  HistoryQueryParams,
  getHistory,
  getHeatmapUrl,
  formatTumorClass,
  formatApiError,
} from "@/lib/api";

type Props = {
  initialHistory?: HistoryItem[];
  refreshTrigger?: number;
};

const VALID_CLASSES = [
  { label: "All Classes", value: "" },
  { label: "Glioma", value: "glioma" },
  { label: "Meningioma", value: "meningioma" },
  { label: "Pituitary", value: "pituitary" },
  { label: "No Tumor", value: "notumor" },
];

export default function HistoryCard({
  initialHistory,
  refreshTrigger,
}: Props) {
  const [history, setHistory] = useState<HistoryItem[]>(initialHistory || []);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter and pagination state
  const [selectedClass, setSelectedClass] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<"desc" | "asc">("desc");
  const [limit, setLimit] = useState<number | undefined>(10);
  const [selectedHeatmap, setSelectedHeatmap] = useState<string | null>(null);

  const request = useRef(0);
  const fetchHistoryData = useCallback(() => {
    const id = ++request.current;
    const params: HistoryQueryParams = { sort: sortOrder };
    if (selectedClass) params.prediction = selectedClass;
    if (limit && limit > 0) params.limit = limit;
    return getHistory(params)
      .then((data) => {
        if (id !== request.current) return;
        setError(null);
        setHistory(data);
      })
      .catch((err) => {
        if (id !== request.current) return;
        setError(formatApiError(err));
      })
      .finally(() => {
        if (id !== request.current) return;
        setLoading(false);
      });
  }, [selectedClass, sortOrder, limit]);

  useEffect(() => {
    fetchHistoryData();
  }, [fetchHistoryData, refreshTrigger]);

  function getBadgeColor(prediction: string) {
    switch (prediction.toLowerCase()) {
      case "glioma":
        return "bg-yellow-950/70 text-yellow-300 border-yellow-500/50";
      case "meningioma":
        return "bg-sky-950/70 text-sky-300 border-sky-400/50";
      case "pituitary":
        return "bg-[#091f42] text-sky-200 border-sky-400/40";
      case "notumor":
      case "no tumor":
      case "no_tumor":
        return "bg-emerald-950/60 text-emerald-300 border-emerald-500/40";
      default:
        return "bg-slate-900 text-slate-300 border-slate-700";
    }
  }

  return (
    <div
      id="history"
      className="mt-8 rounded-2xl border border-sky-500/20 bg-[#0a1830] p-6 sm:p-8 text-slate-100 shadow-sm"
    >
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center border-b border-slate-800 pb-5">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Prediction History
          </h2>
          <p className="mt-1.5 text-base text-slate-300">
            Log of past MRI scans and model predictions.
          </p>
        </div>

        <button
          onClick={() => { setLoading(true); void fetchHistoryData(); }}
          disabled={loading}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-sky-400/40 bg-sky-950/70 px-5 py-2.5 text-sm font-bold text-sky-200 hover:bg-yellow-400 hover:text-slate-950 hover:border-yellow-400 shadow-sm transition disabled:opacity-50 cursor-pointer"
        >
          {loading ? (
            <>
              <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-yellow-400 border-r-transparent" />
              <span>Refreshing...</span>
            </>
          ) : (
            <>
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 4 23 10 17 10" />
                <polyline points="1 20 1 14 7 14" />
                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
              </svg>
              <span>Refresh</span>
            </>
          )}
        </button>
      </div>

      {/* Query Controls */}
      <div className="mb-8 grid grid-cols-1 gap-5 rounded-2xl border border-sky-400/25 bg-[#06152d]/80 p-6 sm:grid-cols-3 shadow-lg">
        {/* Class Filter */}
        <div>
          <label className="mb-2 block text-xs font-mono font-bold uppercase tracking-wider text-sky-300">
            Filter by Class
          </label>
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="w-full rounded-xl border border-sky-400/30 bg-[#06152d] px-4 py-3 text-sm font-semibold text-slate-200 focus:border-yellow-400 focus:outline-none shadow-xs transition cursor-pointer"
          >
            {VALID_CLASSES.map((cls) => (
              <option key={cls.value} value={cls.value}>
                {cls.label}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Order */}
        <div>
          <label className="mb-2 block text-xs font-mono font-bold uppercase tracking-wider text-sky-300">
            Sort Order
          </label>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as "desc" | "asc")}
            className="w-full rounded-xl border border-sky-400/30 bg-[#06152d] px-4 py-3 text-sm font-semibold text-slate-200 focus:border-yellow-400 focus:outline-none shadow-xs transition cursor-pointer"
          >
            <option value="desc">Newest First (Desc)</option>
            <option value="asc">Oldest First (Asc)</option>
          </select>
        </div>

        {/* Limit */}
        <div>
          <label className="mb-2 block text-xs font-mono font-bold uppercase tracking-wider text-sky-300">
            Display Limit
          </label>
          <select
            value={limit || ""}
            onChange={(e) =>
              setLimit(e.target.value ? Number(e.target.value) : undefined)
            }
            className="w-full rounded-xl border border-sky-400/30 bg-[#06152d] px-4 py-3 text-sm font-semibold text-slate-200 focus:border-yellow-400 focus:outline-none shadow-xs transition cursor-pointer"
          >
            <option value="5">5 records</option>
            <option value="10">10 records</option>
            <option value="25">25 records</option>
            <option value="">All records</option>
          </select>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="mb-6 rounded-xl border border-rose-500/40 bg-rose-950/60 p-4 text-sm text-rose-200 shadow-md">
          <p className="font-semibold text-rose-100">
            Error loading prediction history
          </p>
          <p className="mt-1 text-rose-200">{error}</p>
          <button
            onClick={() => { setLoading(true); void fetchHistoryData(); }}
            className="mt-3 rounded-lg border border-rose-500/50 bg-rose-900/60 px-3.5 py-1.5 text-xs font-medium text-rose-100 hover:bg-rose-800 shadow-xs cursor-pointer"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="py-12 text-center text-slate-400">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-2 border-yellow-400 border-r-transparent" />
          <p className="mt-4 text-xs font-mono">Fetching prediction telemetry...</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && history.length === 0 && (
        <div className="rounded-xl border border-dashed border-sky-400/25 p-12 text-center text-slate-400 bg-[#06152d]/60">
          <p className="text-base font-semibold text-slate-300">
            No prediction history found
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {selectedClass
              ? `No records found for class "${formatTumorClass(selectedClass)}". Try adjusting your filters.`
              : "Upload an MRI scan to generate your first prediction."}
          </p>
        </div>
      )}

      {/* History List */}
      {!loading && !error && history.length > 0 && (
        <div className="space-y-3">
          {history.map((item, index) => {
            const heatmapUrl = item.heatmap_filename
              ? getHeatmapUrl(item.heatmap_filename)
              : null;
            const formattedPrediction = formatTumorClass(item.prediction);

            return (
              <div
                key={`${item.timestamp}-${index}`}
                className="flex flex-col gap-5 rounded-2xl border border-sky-950 bg-[#06152d]/70 p-6 transition hover:border-sky-400/40 sm:flex-row sm:items-center sm:justify-between shadow-md"
              >
                <div className="flex items-start sm:items-center gap-5 flex-1 min-w-0">
                  {/* Grad-CAM Thumbnail */}
                  {heatmapUrl ? (
                    <div
                      className="group relative h-20 w-20 sm:h-24 sm:w-24 flex-shrink-0 cursor-pointer overflow-hidden rounded-xl border border-sky-400/30 bg-black/60 shadow-xs"
                      onClick={() => setSelectedHeatmap(heatmapUrl)}
                      title="Click to view full heatmap"
                    >
                      <img
                        src={heatmapUrl}
                        alt={`Heatmap for ${item.filename}`}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = "none";
                        }}
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                        <svg className="h-5 w-5 text-yellow-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="11" cy="11" r="8" />
                          <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                      </div>
                    </div>
                  ) : (
                    <div className="flex h-20 w-20 sm:h-24 sm:w-24 flex-shrink-0 items-center justify-center rounded-xl border border-sky-950 bg-[#06152d] text-sm font-mono text-slate-500">
                      No map
                    </div>
                  )}

                  {/* Metadata and Details */}
                  <div className="flex flex-col min-w-0 flex-1">
                    <span className="text-xl font-bold text-white tracking-wide truncate">
                      {item.filename}
                    </span>

                    <span className="text-base text-gray-400 mt-1 font-mono">
                      {new Date(item.timestamp).toLocaleString(undefined, {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>

                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <span
                        className={`inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-semibold sm:text-base ${getBadgeColor(
                          item.prediction,
                        )}`}
                      >
                        {formattedPrediction}
                      </span>

                      <span className="font-mono text-sm font-semibold sm:text-base text-yellow-300 bg-yellow-950/60 px-4 py-1.5 rounded-lg border border-yellow-400/40">
                        {(item.confidence * 100).toFixed(2)}%
                      </span>

                      <span className="font-mono text-sm font-semibold sm:text-base text-slate-300 bg-[#06152d] px-4 py-1.5 rounded-lg border border-sky-950">
                        {item.processing_time_ms.toFixed(2)} ms
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Full Heatmap Modal Dialog */}
      {selectedHeatmap && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedHeatmap(null)}
        >
          <div
            className="relative max-w-2xl rounded-2xl glass-panel bg-[#081a38]/95 p-6 sm:p-8 shadow-2xl border border-sky-400/40 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-sky-400/20 pb-4">
              <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                Grad-CAM Explainability Heatmap
              </h3>
              <button
                onClick={() => setSelectedHeatmap(null)}
                aria-label="Close modal"
                className="rounded-xl p-1.5 text-slate-400 hover:bg-sky-950 hover:text-white transition cursor-pointer"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <div className="overflow-hidden rounded-xl bg-black p-2 border border-sky-400/30">
              <img
                src={selectedHeatmap}
                alt="Full Grad-CAM Heatmap"
                className="max-h-[70vh] w-auto rounded-lg object-contain mx-auto"
              />
            </div>
            <div className="mt-5 flex justify-end">
              <a
                href={selectedHeatmap}
                target="_blank"
                rel="noreferrer"
                className="btn-primary rounded-lg px-4 py-2 text-xs sm:text-sm font-bold text-slate-950 cursor-pointer"
              >
                Open in New Tab
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
