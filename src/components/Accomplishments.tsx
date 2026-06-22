export default function Accomplishments() {
  return (
    <section id="accomplishments" className="max-w-6xl mx-auto px-6 py-24 text-white">
      <h2 className="text-4xl font-bold mb-12 text-center md:text-left">Achievements &amp; Patents</h2>

      <div className="relative overflow-hidden rounded-3xl border border-cyan-500/20 p-8 bg-gradient-to-r from-cyan-500/8 via-violet-500/5 to-transparent">
        {/* Ambient glow blobs */}
        <div className="absolute -right-20 -top-20 w-56 h-56 bg-violet-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative flex flex-col md:flex-row gap-8 justify-between items-start">
          <div className="space-y-4 max-w-3xl">
            <div className="flex flex-wrap gap-3 items-center">
              <span className="bg-gradient-to-r from-cyan-500/20 to-violet-500/20 text-cyan-300 border border-cyan-500/30 text-xs px-3 py-1 rounded-full font-semibold uppercase tracking-wider">
                🇮🇳 Patent Published — 2026
              </span>
              <span className="text-gray-400 text-sm">
                Indian Patent App No. 202641056093
              </span>
            </div>

            <h3 className="text-2xl md:text-3xl font-bold tracking-tight leading-snug">
              Secure Toll Management System With{' '}
              <span className="gradient-text">
                Cryptographic Authentication
              </span>{' '}
              And Transaction Sequencing
            </h3>

            <p className="text-gray-300 leading-relaxed">
              Developed and patented a novel approach to secure toll management systems. The architecture
              focuses on cryptographic authentication to prevent unauthorized device spoofing and
              structured transaction sequencing to eliminate replay attacks and double-spend transactions
              at toll plazas.
            </p>
          </div>

          <div className="shrink-0 bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-2xl p-6 text-center w-full md:w-44">
            <span className="text-4xl">⚡</span>
            <p className="text-sm font-bold mt-3 text-white">Indian Patent</p>
            <p className="text-xs text-gray-400 mt-1">Office</p>
            <span className="mt-3 inline-block text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full font-medium">
              Published
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
