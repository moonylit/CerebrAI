export default function Footer() {
  return (
    <footer className="w-full py-16 bg-[#F4F9FF] border-t-2 border-sky-100 mt-20 flex flex-col items-center justify-center px-6 text-center text-[#0B1B3D]">
      <p className="text-[#0B1B3D]/80 text-base max-w-5xl leading-relaxed flex items-center justify-center gap-3">
        <svg
          className="w-5 h-5 text-[#0B1B3D] inline-block flex-shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
        <span>
          <strong className="text-[#0B1B3D] font-black">Disclaimer:</strong> CerebrAI is an experimental AI decision-support system. Always consult a qualified healthcare provider for medical advice, diagnosis, or treatment.
        </span>
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4 mt-8 text-sm font-mono text-[#0B1B3D]/80 font-bold">
        <span className="font-black text-[#0B1B3D]">© 2026 CerebrAI Suite</span>
        <span className="text-[#0284C7]">•</span>
        <span className="text-[#0B1B3D]">B.Tech IT Project-Based Learning Submission</span>
        <span className="text-[#0284C7]">•</span>
        <span className="text-[#0B1B3D] font-black">Manipal University Jaipur</span>
      </div>

      <p className="text-xs sm:text-sm text-[#0B1B3D]/60 font-mono mt-4 font-semibold">
        Built with Next.js • FastAPI • TensorFlow • ResNet-50 &amp; Grad-CAM • SerpApi
      </p>
    </footer>
  );
}
