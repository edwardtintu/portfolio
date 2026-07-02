const patents = [
  {
    number: "01",
    badge: "🇮🇳 Patent #1 — Published May 2026",
    appNo: "202641056093",
    ipr: "IPR0003751P",
    filed: "02 May 2026",
    published: "15 May 2026",
    applicant: "Vellore Institute of Technology",
    field: "Electronics",
    icon: "🔐",
    status: "Published",
    accentColor: "cyan",
    title: "Secure Toll Management System With Cryptographic Authentication And Transaction Sequencing",
    highlight: "Cryptographic Authentication",
    description:
      "A novel approach to secure toll management combining cryptographic authentication to prevent unauthorized device spoofing and structured transaction sequencing to eliminate replay attacks and double-spend transactions at toll plazas.",
  },
  {
    number: "02",
    badge: "🇮🇳 Patent #2 — Published Jun 2026",
    appNo: "202641076173",
    ipr: "IPR0003829P",
    filed: "19 Jun 2026",
    published: "26 Jun 2026",
    rqExam: "21 Jun 2026",
    applicant: "Vellore Institute of Technology",
    field: "Computer Science",
    icon: "🤖",
    status: "Published",
    accentColor: "violet",
    title: "System and Method for Explainable Candidate Evaluation and Ranking in Recruitment Platforms",
    highlight: "Explainable Candidate Evaluation",
    description:
      "An AI-powered explainable recruitment system providing transparent, bias-reduced candidate ranking. Combines multi-factor scoring with interpretable ML outputs to ensure fair, auditable hiring decisions on digital recruitment platforms.",
  },
];



export default function Accomplishments() {
  return (
    <section id="accomplishments" className="max-w-6xl mx-auto px-6 py-24 text-white">

      {/* Section header */}
      <div className="mb-12 text-center md:text-left">
        <h2 className="text-4xl font-bold">Achievements &amp; Patents</h2>
        <p className="text-gray-400 mt-3 text-lg">
          Indian Patent Office &mdash; 2 Patents Published &amp; on record
        </p>
      </div>

      {/* Patent cards — horizontal stacked */}
      <div className="flex flex-col gap-6">
        {patents.map((p) => {
          const isCyan = p.accentColor === "cyan";
          return (
            <div
              key={p.appNo}
              className={`relative overflow-hidden rounded-3xl border p-8
                ${isCyan
                  ? "border-cyan-500/25 bg-gradient-to-r from-cyan-500/8 via-violet-500/5 to-transparent"
                  : "border-violet-500/25 bg-gradient-to-r from-violet-500/8 via-indigo-500/5 to-transparent"
                }`}
            >
              {/* Ambient glow blobs */}
              <div className={`absolute -right-20 -top-20 w-56 h-56 rounded-full blur-3xl pointer-events-none opacity-25
                ${isCyan ? "bg-violet-500" : "bg-indigo-500"}`} />
              <div className={`absolute -left-10 -bottom-10 w-40 h-40 rounded-full blur-3xl pointer-events-none opacity-20
                ${isCyan ? "bg-cyan-500" : "bg-violet-500"}`} />

              <div className="relative flex flex-col md:flex-row gap-8 justify-between items-start">

                {/* ── Left: content ───────────────────────────── */}
                <div className="space-y-4 flex-1">

                  {/* Badge + App No row */}
                  <div className="flex flex-wrap gap-3 items-center">
                    <span className={`text-xs px-3 py-1 rounded-full font-semibold uppercase tracking-wider border
                      ${isCyan
                        ? "bg-cyan-500/15 text-cyan-300 border-cyan-500/30"
                        : "bg-violet-500/15 text-violet-300 border-violet-500/30"
                      }`}>
                      {p.badge}
                    </span>
                    <span className="text-gray-500 text-sm">App No. {p.appNo}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl font-bold tracking-tight leading-snug">
                    <span className="gradient-text">{p.highlight}</span>{" "}
                    <span>
                      {p.title.replace(p.highlight, "").trim()}
                    </span>
                  </h3>

                  {/* Description */}
                  <p className="text-gray-300 leading-relaxed max-w-2xl">{p.description}</p>

                  {/* Meta chips */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {[
                      { label: "📋 " + p.appNo },
                      { label: "🔖 " + p.ipr },
                      { label: "📅 Filed: " + p.filed },
                      { label: "📢 Published: " + p.published },
                      { label: "🏛 " + p.applicant },
                      { label: "⚙️ " + p.field },
                    ].map((chip) => (
                      <span
                        key={chip.label}
                        className="text-xs text-gray-400 bg-white/5 border border-white/[0.07] rounded-lg px-3 py-1.5"
                      >
                        {chip.label}
                      </span>
                    ))}
                  </div>


                </div>

                {/* ── Right: badge card ────────────────────────── */}
                <div className="shrink-0 bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-2xl p-6 text-center w-full md:w-48">
                  <span className="text-5xl">{p.icon}</span>
                  <p className="text-sm font-bold mt-4 text-white">Indian Patent</p>
                  <p className="text-xs text-gray-400 mt-1">Patent Office</p>
                  <div className="mt-4 space-y-2">
                    <span className="block text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-1 rounded-full font-semibold">
                      ✓ Published
                    </span>
                    <span className={`block text-xs px-2 py-1 rounded-full font-medium border
                      ${isCyan
                        ? "text-cyan-400 bg-cyan-500/10 border-cyan-500/20"
                        : "text-violet-400 bg-violet-500/10 border-violet-500/20"
                      }`}>
                      Patent #{p.number}
                    </span>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
