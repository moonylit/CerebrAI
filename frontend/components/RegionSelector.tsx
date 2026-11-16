"use client";

import React, { useState } from "react";
import { MapPin, Crosshair, Loader2, Sparkles } from "lucide-react";

interface RegionSelectorProps {
  value: string;
  onChange: (region: string) => void;
  disabled?: boolean;
}

const PRESET_REGIONS = [
  "Jaipur",
  "Delhi",
  "Mumbai",
  "Bangalore",
  "New York",
  "London",
  "Boston",
];

export default function RegionSelector({
  value,
  onChange,
  disabled = false,
}: RegionSelectorProps) {
  const [isDetecting, setIsDetecting] = useState(false);
  const [detectError, setDetectError] = useState<string | null>(null);

  const handleAutoDetect = () => {
    if (!navigator.geolocation) {
      setDetectError("Geolocation is not supported by your browser.");
      return;
    }

    setIsDetecting(true);
    setDetectError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
            {
              headers: {
                "Accept-Language": "en",
              },
            }
          );
          if (!res.ok) {
            throw new Error("Geocoding service unavailable");
          }
          const data = await res.json();
          const address = data.address || {};
          const detectedCity =
            address.city ||
            address.town ||
            address.state_district ||
            address.state ||
            "Jaipur";

          onChange(detectedCity);
        } catch {
          setDetectError("Unable to resolve city name. Falling back to default.");
        } finally {
          setIsDetecting(false);
        }
      },
      (err) => {
        setIsDetecting(false);
        if (err.code === err.PERMISSION_DENIED) {
          setDetectError("Location access denied by user.");
        } else {
          setDetectError("Location signal timed out.");
        }
      },
      { timeout: 8000 }
    );
  };

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between text-sm">
        <label
          htmlFor="region-input"
          className="flex items-center gap-2 font-bold text-white"
        >
          <MapPin className="h-4 w-4 text-yellow-400" />
          <span>Patient Region &amp; Referral Routing</span>
        </label>
        <button
          type="button"
          onClick={handleAutoDetect}
          disabled={disabled || isDetecting}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold text-yellow-300 hover:text-slate-950 bg-yellow-950/60 hover:bg-yellow-400 border border-yellow-400/40 transition disabled:opacity-50 shadow-xs cursor-pointer"
          title="Auto-detect current location via browser geolocation"
        >
          {isDetecting ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin text-yellow-400" />
              <span>Detecting...</span>
            </>
          ) : (
            <>
              <Crosshair className="h-3.5 w-3.5 text-yellow-400" />
              <span>Auto-detect</span>
            </>
          )}
        </button>
      </div>

      <div className="relative">
        <input
          id="region-input"
          type="text"
          value={value}
          onChange={(e) => {
            setDetectError(null);
            onChange(e.target.value);
          }}
          disabled={disabled}
          placeholder="e.g., Jaipur, New Delhi, London, Boston"
          className="w-full px-6 py-4 text-lg bg-[#06152d]/90 border-2 border-sky-400/30 rounded-2xl focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400 transition-all text-white placeholder-slate-500 font-bold disabled:opacity-50 shadow-inner"
        />
        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
          <Sparkles className="h-6 w-6 text-yellow-400" />
        </div>
      </div>

      {detectError && (
        <p className="text-sm font-medium text-yellow-300 pl-1">{detectError}</p>
      )}

      {/* Preset Hubs */}
      <div className="flex flex-wrap gap-3 mt-4 items-center">
        <span className="text-sm sm:text-base font-bold text-slate-300 mr-1">Quick Hubs:</span>
        {PRESET_REGIONS.map((preset) => (
          <button
            key={preset}
            type="button"
            disabled={disabled}
            onClick={() => {
              setDetectError(null);
              onChange(preset);
            }}
            className={`px-4 py-2 text-sm font-bold rounded-xl transition cursor-pointer ${
              value.trim().toLowerCase() === preset.toLowerCase()
                ? "bg-yellow-400 text-slate-950 border-2 border-yellow-400 font-black shadow-md"
                : "bg-[#071224] hover:bg-slate-800 text-slate-300 border-2 border-slate-700 hover:text-white"
            }`}
          >
            {preset}
          </button>
        ))}
      </div>
    </div>
  );
}
