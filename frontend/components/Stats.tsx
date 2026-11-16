"use client";

import { useEffect, useState, useCallback } from "react";
import {
  StatisticsResponse,
  getStatistics,
  formatTumorClass,
  formatApiError,
} from "@/lib/api";

type Props = {
  refreshTrigger?: number;
};

export default function Stats({ refreshTrigger }: Props) {
  const [stats, setStats] = useState<StatisticsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getStatistics();
      setStats(data);
    } catch (err) {
      console.error("Failed to load statistics:", err);
      setError(formatApiError(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats, refreshTrigger]);

  function formatConfidence(avgConfidence: number): string {
    if (avgConfidence === undefined || avgConfidence === null) return "0.0%";
    const val = avgConfidence <= 1 ? avgConfidence * 100 : avgConfidence;
    return `${val.toFixed(1)}%`;
  }

  function formatTime(ms: number): string {
    if (!ms) return "0 ms";
    if (ms >= 1000) {
      return `${(ms / 1000).toFixed(2)}s`;
    }
    return `${ms.toFixed(0)} ms`;
  }

  const primaryCards = [
    {
      value: stats ? stats.total_predictions.toLocaleString() : "-",
      label: "Total Predictions",
      color: "text-[#0284C7] font-black",
      bg: "border-2 border-sky-100 bg-white shadow-xl shadow-sky-950/5",
      labelColor: "text-[#0284C7]",
    },
    {
      value: stats ? formatConfidence(stats.average_confidence) : "-",
      label: "Average Confidence",
      color: "text-[#FFE600] font-black",
      bg: "border-2 border-[#FFE600] bg-[#0B1B3D] shadow-xl text-white",
      labelColor: "text-[#FFE600]",
    },
    {
      value: stats ? formatTime(stats.average_processing_time_ms) : "-",
      label: "Average Inference",
      color: "text-[#0B1B3D] font-black",
      bg: "border-2 border-sky-100 bg-white shadow-xl shadow-sky-950/5",
      labelColor: "text-[#0B1B3D]",
    },
    {
      value: stats?.most_common_prediction
        ? formatTumorClass(stats.most_common_prediction)
        : "N/A",
      label: "Most Common Class",
      color: "text-[#0B1B3D] font-black",
      bg: "border-2 border-[#0B1B3D]/20 bg-[#FFE600] shadow-xl text-[#0B1B3D]",
      labelColor: "text-[#0B1B3D]",
    },
  ];

  const allClasses = ["glioma", "meningioma", "pituitary", "notumor"];

  return (
    <section id="stats" className="mx-auto max-w-[1920px] w-full px-6 sm:px-12 lg:px-16 py-16 text-[#0B1B3D]">
      <div className="mb-12 text-center">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#0B1B3D]">
          Prediction Statistics &amp; Analytics
        </h2>
        <p className="mt-4 text-xl sm:text-2xl text-[#0B1B3D]/70 max-w-4xl mx-auto leading-relaxed font-medium">
          Aggregated analytics computed in real-time from inference history.
        </p>
      </div>

      {/* Loading Skeleton */}
      {loading && !stats && (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="animate-pulse rounded-3xl border-2 border-sky-950 bg-[#081a38]/85 p-12 text-center"
            >
              <div className="mx-auto h-16 w-32 rounded bg-[#06152d]" />
              <div className="mx-auto mt-6 h-6 w-40 rounded bg-[#06152d]" />
            </div>
          ))}
        </div>
      )}

      {/* Error Banner */}
      {error && !stats && (
        <div className="rounded-3xl border-2 border-rose-500/40 bg-rose-950/60 p-12 text-center shadow-lg">
          <p className="font-bold text-xl text-rose-200">
            Failed to load statistics from backend
          </p>
          <p className="mt-2 text-base text-rose-300">{error}</p>
          <button
            onClick={fetchStats}
            className="mt-6 rounded-2xl border border-rose-500/60 bg-rose-900/60 px-8 py-4 text-base font-black text-rose-100 hover:bg-rose-800 shadow-md cursor-pointer"
          >
            Retry Connection
          </button>
        </div>
      )}

      {/* Stats Display */}
      {stats && (
        <>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {primaryCards.map((stat) =>
              stat.label === "Most Common Class" ? (
                <div
                  key={stat.label}
                  className="w-full min-w-fit px-8 py-6 flex flex-col items-center justify-center bg-[#081a38]/85 rounded-3xl border-2 border-yellow-400/40 shadow-xl"
                >
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight break-keep whitespace-nowrap text-center w-full">
                    {stat.value}
                  </h3>
                  <p className="text-sm sm:text-base font-bold text-yellow-400 tracking-widest uppercase mt-4 whitespace-nowrap">
                    {stat.label}
                  </p>
                </div>
              ) : (
                <div
                  key={stat.label}
                  className={`rounded-3xl p-8 sm:p-12 text-center shadow-xl ${stat.bg}`}
                >
                  <h3
                    className={`text-6xl sm:text-7xl lg:text-8xl font-black font-mono tracking-tight ${stat.color}`}
                  >
                    {stat.value}
                  </h3>
                  <p
                    className={`mt-4 text-sm sm:text-base font-mono font-bold uppercase tracking-wider ${stat.labelColor}`}
                  >
                    {stat.label}
                  </p>
                </div>
              )
            )}
          </div>

          {/* Class Distribution Breakdown */}
          {stats.total_predictions > 0 && (
            <div className="mt-14 rounded-3xl border-2 border-sky-100 bg-white p-8 sm:p-12 shadow-xl shadow-sky-950/5">
              <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sky-100 pb-6">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#0B1B3D]">
                  Class Distribution &amp; Percentages
                </h3>
                <span className="font-mono text-sm sm:text-base font-bold text-[#0B1B3D] bg-[#FFE600] border border-[#0B1B3D]/10 px-4 py-1.5 rounded-full shadow-xs">
                  Based on {stats.total_predictions} historical records
                </span>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {allClasses.map((cls) => {
                  const count = stats.class_distribution?.[cls] || 0;
                  const percentage = stats.class_percentages?.[cls] || 0;
                  const formattedClass = formatTumorClass(cls);

                  return (
                    <div
                      key={cls}
                      className="rounded-2xl border-2 border-sky-100 bg-[#F4F9FF] p-7 shadow-sm text-[#0B1B3D]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-black text-lg text-[#0B1B3D]">
                          {formattedClass}
                        </span>
                        <span className="font-mono text-xs sm:text-sm font-bold text-[#0284C7] bg-white px-3 py-1 rounded-lg border border-sky-200">
                          {count} {count === 1 ? "scan" : "scans"}
                        </span>
                      </div>

                      <div className="mt-5 flex items-center justify-between font-mono text-[#0B1B3D]/60 font-bold">
                        <span className="text-xs sm:text-sm">Cohort Share</span>
                        <span className="font-black text-[#0B1B3D] text-xl sm:text-2xl">
                          {percentage.toFixed(1)}%
                        </span>
                      </div>

                      {/* Extra Large Progress Bar */}
                      <div className="mt-3 h-7 sm:h-8 overflow-hidden rounded-2xl bg-sky-100 border-2 border-sky-300">
                        <div
                          className="h-full rounded-2xl bg-[#FFE600] transition-all duration-300"
                          style={{
                            width: `${Math.min(Math.max(percentage, 0), 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
