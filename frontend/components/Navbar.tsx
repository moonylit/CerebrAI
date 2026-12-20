"use client";

import { useEffect, useState } from "react";
import { checkBackendHealth } from "@/lib/api";

export default function Navbar() {
  const [isBackendOnline, setIsBackendOnline] = useState<boolean | null>(null);

  const [missingModel, setMissingModel] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function checkHealth() {
      try {
        const res = await checkBackendHealth();
        if (isMounted) {
          setMissingModel(res?.status === "model_unavailable");
          setIsBackendOnline(res?.status === "healthy" || res?.status === "model_unavailable");
        }
      } catch {
        if (isMounted) {
          setIsBackendOnline(false);
        }
      }
    }

    checkHealth();
    const interval = setInterval(checkHealth, 30000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const navLinks = [
    { href: "#upload", label: "Upload" },
    { href: "#evaluation", label: "Evaluation" },
    { href: "#statistics", label: "Statistics" },
    { href: "#history", label: "History" },
    { href: "#features", label: "Features" },
  ];

  return (
    <header className="w-full bg-[#5B9BD5] sticky top-0 z-50">
      <div className="flex flex-wrap justify-between items-center max-w-[1920px] w-full mx-auto px-6 sm:px-12 lg:px-16 py-6 gap-4">
        {/* Brand Logo & Title: Pure Bold Typography Logo on Far Left */}
        <a 
          href="#upload" 
          className="flex items-center group cursor-pointer select-none no-underline"
        >
          <span className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0B1B3D] group-hover:text-black transition-colors flex items-baseline">
            <span>CerebrAI</span>
            <span className="text-[#FFE600] font-black ml-0.5">.</span>
          </span>
        </a>

        {/* Center: Ultra-Minimal Plain Text Navigation Links with Wide Gaps */}
        <nav className="hidden md:flex items-center justify-center gap-10 lg:gap-12">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xl lg:text-2xl font-bold text-[#0B1B3D] hover:text-yellow-300 transition-colors duration-200 cursor-pointer tracking-tight"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Far Right: Status Pill & Dark Pill-Shaped Primary Button */}
        <div className="flex items-center gap-4">
          {isBackendOnline !== false ? (
            <span className="px-4 py-1.5 bg-white/95 border border-emerald-500/20 text-emerald-800 text-xs sm:text-sm font-bold rounded-full flex items-center gap-2 font-mono shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{missingModel ? "Model unavailable" : "API Online"}</span>
            </span>
          ) : (
            <span className="px-4 py-1.5 bg-white/95 border border-rose-500/20 text-rose-800 text-xs sm:text-sm font-bold rounded-full flex items-center gap-2 font-mono shadow-sm">
              <span className="h-2 w-2 rounded-full bg-rose-500" />
              <span>API Offline</span>
            </span>
          )}

          <a
            href="#upload"
            className="inline-flex items-center justify-center px-8 py-3 bg-[#0B1B3D] hover:bg-black text-white text-sm sm:text-base font-black rounded-full shadow-md transition-all hover:scale-105 active:scale-95 cursor-pointer tracking-tight"
          >
            Dashboard
          </a>
        </div>
      </div>
    </header>
  );
}
