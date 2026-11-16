export default function Features() {
  const features = [
    {
      title: "Fast Prediction",
      description:
        "Classify brain MRI scans within milliseconds using an optimized ResNet-50 deep learning model.",
      icon: (
        <svg
          className="h-6 w-6 text-yellow-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
    },
    {
      title: "Explainable AI",
      description:
        "Grad-CAM heatmaps highlight the specific anatomical regions of the MRI that informed each prediction.",
      icon: (
        <svg
          className="h-6 w-6 text-sky-300"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
    },
    {
      title: "Confidence Analysis",
      description:
        "Full softmax probability breakdown across glioma, meningioma, pituitary, and no-tumor classifications.",
      icon: (
        <svg
          className="h-6 w-6 text-yellow-300"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      ),
    },
  ];

  return (
    <section id="features" className="w-full py-16">
      <div className="mb-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0B1B3D]">
          Features &amp; Capabilities
        </h2>
        <p className="mt-3 text-lg sm:text-xl text-[#0B1B3D]/70 max-w-3xl mx-auto leading-relaxed font-medium">
          Accurate MRI classification paired with transparent model interpretability.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1920px] w-full mx-auto mt-10 px-6 sm:px-12 lg:px-16">
        {features.map((feature, idx) => {
          const iconColors = [
            "bg-[#0B1B3D] text-[#FFE600] border-2 border-[#0B1B3D]",
            "bg-[#0B1B3D] text-[#5B9BE6] border-2 border-[#0B1B3D]",
            "bg-[#0B1B3D] text-[#FFE600] border-2 border-[#0B1B3D]",
          ];
          return (
            <div
              key={feature.title}
              className="p-8 sm:p-10 rounded-3xl bg-white border-2 border-sky-100 shadow-xl shadow-sky-950/5 text-[#0B1B3D]"
            >
              <div className={`mb-6 inline-flex p-4 rounded-2xl ${iconColors[idx] || iconColors[0]} shadow-md`}>
                {feature.icon}
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-[#0B1B3D] tracking-tight">
                {feature.title}
              </h3>

              <p className="mt-4 text-base sm:text-lg text-[#0B1B3D]/80 leading-relaxed font-medium">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
