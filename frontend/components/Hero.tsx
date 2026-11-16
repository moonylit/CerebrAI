"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full bg-[#5B9BD5] bg-gradient-to-b from-[#5B9BD5] via-[#5595D3] to-[#4A8DCC] overflow-hidden pt-8 sm:pt-14 pb-0 text-left">
      {/* Upper Content Grid: Left Typography & Action Controls + Right Pop-out Visual */}
      <div className="max-w-[1920px] w-full mx-auto px-6 sm:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Headline, Description & Dual Buttons */}
        <div className="lg:col-span-7 flex flex-col items-start pt-4 lg:pt-8">
          {/* Proposition Pill with Entrance Animation */}
          <div className="animate-hero-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/30 text-[#0B1B3D] font-bold text-xs sm:text-sm tracking-wide mb-6">
            <span className="w-2 h-2 rounded-full bg-[#FFE600]" />
            <span>Autonomous Classification &amp; Grad-CAM Segmentation</span>
          </div>

          {/* Main Headline ("Detect. Route.") with Pure CSS Typewriter Animation */}
          <div className="w-full max-w-full overflow-hidden mb-8 select-none">
            <div className="inline-flex items-baseline overflow-hidden whitespace-nowrap animate-typewriter max-w-full pr-3 py-1">
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black text-[#0B1B3D] tracking-tighter leading-none inline-flex items-baseline">
                <span>Detect. Route</span>
                <span 
                  className="inline-block w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-8 lg:h-8 rounded-full bg-[#FFE600] ml-2 sm:ml-3.5 mb-1 sm:mb-2 align-baseline shrink-0 drop-shadow-[0_0_12px_rgba(253,224,71,0.85)] shadow-[0_0_14px_rgba(255,230,0,0.8)]" 
                  aria-hidden="true"
                />
              </h1>
            </div>
          </div>

          {/* Typewriter / Reveal Animated Description Paragraph with Softer Slate Tone */}
          <p className="animate-hero-description text-lg sm:text-xl md:text-2xl font-medium text-slate-800/90 max-w-2xl leading-relaxed mb-10">
            Guided deep learning for axial brain MRI. Automated tumor classification, Grad-CAM interpretability, and hospital routing.
          </p>

          {/* Action Controls: Staggered Fade-in */}
          <div className="animate-hero-cta flex flex-wrap items-center gap-6 sm:gap-8">
            <a
              href="#upload"
              className="inline-flex items-center gap-3 px-9 py-4 sm:px-10 sm:py-5 bg-[#FFE600] hover:bg-[#F5DC00] text-[#0B1B3D] text-lg sm:text-xl font-black rounded-full shadow-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <span>Analyze MRI Scan</span>
              <ArrowRight className="w-6 h-6 stroke-[3] text-[#0B1B3D]" />
            </a>

            <a
              href="#features"
              className="text-lg sm:text-xl font-bold text-[#0B1B3D] underline underline-offset-8 decoration-2 decoration-[#0B1B3D]/40 hover:decoration-[#0B1B3D] transition-colors cursor-pointer"
            >
              See routing &amp; pipeline
            </a>
          </div>
        </div>

        {/* Right Column: Perfect Yellow Sun Circle + Dynamic 3D Pop-Out Brain Artwork */}
        <div className="animate-hero-image lg:col-span-5 flex items-center justify-center relative mt-8 lg:mt-0">
          {/* Large, Perfect Yellow Circle in Background */}
          <div className="relative w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] lg:w-[480px] lg:h-[480px] rounded-full bg-[#FFE600] flex items-center justify-center shadow-[0_20px_60px_rgba(255,230,0,0.35)]">
            
            {/* Seamless Radial Mask & Blend Mode Container */}
            <div 
              className="absolute -top-12 -right-8 sm:-top-16 sm:-right-12 lg:-top-20 lg:-right-16 w-[400px] sm:w-[540px] lg:w-[620px] max-w-none z-20 pointer-events-none transform hover:scale-105 transition-transform duration-500"
              style={{
                WebkitMaskImage: "radial-gradient(ellipse at center, black 80%, transparent 100%)",
                maskImage: "radial-gradient(ellipse at center, black 80%, transparent 100%)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero-brain-3d.png"
                alt="3D Neural Medical AI Reconstruction"
                className="w-full h-auto drop-shadow-[0_25px_45px_rgba(11,27,61,0.35)] mix-blend-multiply"
                style={{
                  WebkitMaskImage: "radial-gradient(ellipse at center, black 80%, transparent 100%)",
                  maskImage: "radial-gradient(ellipse at center, black 80%, transparent 100%)",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Organic Shapes: Deep Smooth Wavy Transition from Sky-Blue to Pure White */}
      <div className="relative w-full mt-16 sm:mt-20 pointer-events-none">
        <svg 
          className="w-full h-36 sm:h-52 md:h-64 lg:h-72 text-white block" 
          viewBox="0 0 1440 280" 
          fill="none" 
          preserveAspectRatio="none"
        >
          {/* Subtle translucent soft under-wave layer */}
          <path 
            d="M0,80 C360,180 720,20 1080,140 C1260,200 1380,120 1440,80 L1440,280 L0,280 Z" 
            fill="rgba(255, 255, 255, 0.4)" 
          />
          {/* Pure white foreground wave */}
          <path 
            d="M0,140 C380,240 760,70 1120,180 C1280,230 1380,170 1440,140 L1440,280 L0,280 Z" 
            fill="#FFFFFF" 
          />
        </svg>
      </div>
    </section>
  );
}
