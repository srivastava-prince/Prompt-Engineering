export function ChapterIcon({ id = "01", size = 22, className = "" }) {
  const key = String(id).padStart(2, "0");
  const props = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": true,
  };

  switch (key) {
    case "01":
      // Prompt Lab Flask
      return (
        <svg {...props}>
          <path d="M9 3h6" />
          <path d="M10 3v5.1L4.6 17.6A2.5 2.5 0 0 0 6.8 21h10.4a2.5 2.5 0 0 0 2.2-3.4L14 8.1V3" />
          <path d="M9.6 14.3l2 1.9-2 1.9" />
          <path d="M13 18.1h2" />
          <circle cx="12" cy="10.8" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case "02":
      // Layered Anatomy
      return (
        <svg {...props}>
          <path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z" />
          <path d="M3 12l9 4.5 9-4.5" />
          <path d="M3 16.5L12 21l9-4.5" />
        </svg>
      );
    case "03":
      // Branching Techniques
      return (
        <svg {...props}>
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="12" cy="18" r="2.5" />
          <path d="M8.5 6h7" />
          <path d="M7.4 8.1L10.8 15.8" />
          <path d="M16.6 8.1L13.2 15.8" />
        </svg>
      );
    case "04":
      // Shield Check / Avoiding Mistakes
      return (
        <svg {...props}>
          <path d="M12 3l7.5 3.2v5.4c0 4.6-3.2 8.2-7.5 9.4-4.3-1.2-7.5-4.8-7.5-9.4V6.2L12 3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "05":
      // Prompt Chaining / Workflow Nodes
      return (
        <svg {...props}>
          <rect x="3" y="4" width="7" height="6" rx="1.8" />
          <rect x="14" y="4" width="7" height="6" rx="1.8" />
          <rect x="8.5" y="14" width="7" height="6" rx="1.8" />
          <path d="M10 7h4" />
          <path d="M17.5 10v1.5a2 2 0 0 1-2 2h-1" />
          <path d="M6.5 10v1.5a2 2 0 0 0 2 2h1" />
        </svg>
      );
    case "06":
    default:
      // Evaluation Gauge / Testing
      return (
        <svg {...props}>
          <path d="M4.5 16.5a8.5 8.5 0 1 1 15 0" />
          <path d="M12 13l4-4" />
          <circle cx="12" cy="13.5" r="1.5" fill="currentColor" stroke="none" />
          <path d="M6 19.5h12" />
        </svg>
      );
  }
}

export function MedalIcon({ place = 1, size = 16, className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {place === 1 ? (
        <>
          <path d="M8 21h8" />
          <path d="M12 17v4" />
          <path d="M7 4h10v4a5 5 0 0 1-10 0V4z" />
          <path d="M7 6H4v1a3 3 0 0 0 3 3" />
          <path d="M17 6h3v1a3 3 0 0 1-3 3" />
        </>
      ) : (
        <>
          <circle cx="12" cy="14" r="6" />
          <path d="M9 3l3 5 3-5" />
          <path d="M12 12v4" />
        </>
      )}
    </svg>
  );
}

export function PromptPipelineGraphic() {
  return (
    <div className="pipeline-graphic" aria-hidden="true">
      <svg viewBox="0 0 920 156" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pipeGrad" x1="0" y1="0" x2="920" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="50%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
          <linearGradient id="nodeFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F5F7FF" />
          </linearGradient>
        </defs>

        {/* Connecting beam */}
        <path
          d="M110 78 H810"
          stroke="url(#pipeGrad)"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          opacity="0.65"
        />

        {/* Step 1: Role */}
        <g transform="translate(26, 26)">
          <rect width="152" height="104" rx="18" fill="url(#nodeFill)" stroke="#C7D2FE" strokeWidth="1.5" />
          <rect x="16" y="16" width="54" height="22" rx="11" fill="#EEF2FF" />
          <text x="43" y="31" textAnchor="middle" fill="#4F46E5" fontSize="10" fontWeight="700" fontFamily="monospace">ROLE</text>
          <text x="16" y="64" fill="#0F172A" fontSize="14" fontWeight="700" fontFamily="sans-serif">Persona</text>
          <text x="16" y="84" fill="#64748B" fontSize="11" fontFamily="sans-serif">Set expertise</text>
        </g>

        {/* Step 2: Context */}
        <g transform="translate(206, 26)">
          <rect width="152" height="104" rx="18" fill="url(#nodeFill)" stroke="#DDD6FE" strokeWidth="1.5" />
          <rect x="16" y="16" width="68" height="22" rx="11" fill="#F5F3FF" />
          <text x="50" y="31" textAnchor="middle" fill="#7C3AED" fontSize="10" fontWeight="700" fontFamily="monospace">CONTEXT</text>
          <text x="16" y="64" fill="#0F172A" fontSize="14" fontWeight="700" fontFamily="sans-serif">Audience</text>
          <text x="16" y="84" fill="#64748B" fontSize="11" fontFamily="sans-serif">Supply background</text>
        </g>

        {/* Step 3: Task */}
        <g transform="translate(386, 26)">
          <rect width="152" height="104" rx="18" fill="#0B1020" stroke="#4F46E5" strokeWidth="1.8" />
          <rect x="16" y="16" width="54" height="22" rx="11" fill="rgba(99,102,241,0.22)" />
          <text x="43" y="31" textAnchor="middle" fill="#A5B4FC" fontSize="10" fontWeight="700" fontFamily="monospace">TASK</text>
          <text x="16" y="64" fill="#F8FAFC" fontSize="14" fontWeight="700" fontFamily="sans-serif">Objective</text>
          <text x="16" y="84" fill="#94A3B8" fontSize="11" fontFamily="sans-serif">Exact instruction</text>
        </g>

        {/* Step 4: Format */}
        <g transform="translate(566, 26)">
          <rect width="152" height="104" rx="18" fill="url(#nodeFill)" stroke="#A5F3FC" strokeWidth="1.5" />
          <rect x="16" y="16" width="64" height="22" rx="11" fill="#ECFEFF" />
          <text x="48" y="31" textAnchor="middle" fill="#0891B2" fontSize="10" fontWeight="700" fontFamily="monospace">FORMAT</text>
          <text x="16" y="64" fill="#0F172A" fontSize="14" fontWeight="700" fontFamily="sans-serif">Structure</text>
          <text x="16" y="84" fill="#64748B" fontSize="11" fontFamily="sans-serif">Rules &amp; output</text>
        </g>

        {/* Step 5: Evaluate */}
        <g transform="translate(746, 26)">
          <rect width="148" height="104" rx="18" fill="url(#nodeFill)" stroke="#A7F3D0" strokeWidth="1.5" />
          <rect x="16" y="16" width="58" height="22" rx="11" fill="#ECFDF5" />
          <text x="45" y="31" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="700" fontFamily="monospace">GRADE</text>
          <text x="16" y="64" fill="#0F172A" fontSize="14" fontWeight="700" fontFamily="sans-serif">Evaluate</text>
          <text x="16" y="84" fill="#64748B" fontSize="11" fontFamily="sans-serif">AI score &amp; iterate</text>
        </g>

        {/* Flow chevrons */}
        <circle cx="192" cy="78" r="10" fill="#FFFFFF" stroke="#C7D2FE" strokeWidth="1.5" />
        <path d="M190 74l4 4-4 4" stroke="#4F46E5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

        <circle cx="372" cy="78" r="10" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="1.5" />
        <path d="M370 74l4 4-4 4" stroke="#7C3AED" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

        <circle cx="552" cy="78" r="10" fill="#FFFFFF" stroke="#A5F3FC" strokeWidth="1.5" />
        <path d="M550 74l4 4-4 4" stroke="#0891B2" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

        <circle cx="732" cy="78" r="10" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="1.5" />
        <path d="M730 74l4 4-4 4" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
