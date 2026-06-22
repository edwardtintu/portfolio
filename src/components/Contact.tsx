export default function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-24 text-white">
      <h2 className="text-4xl font-bold mb-3">Contact</h2>
      <p className="text-gray-400 text-lg mb-12">
        Let&apos;s connect! I am open to internships and full-time software engineering roles.
      </p>

      <div className="grid md:grid-cols-3 gap-8">

        {/* Info cards */}
        <div className="md:col-span-1 space-y-6">
          <div className="border border-cyan-500/20 rounded-2xl p-6 bg-cyan-500/[0.04] hover:border-cyan-500/40 transition-all duration-300">
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Email</h4>
            <a href="mailto:edwardtintu@gmail.com" className="text-white font-medium hover:text-cyan-400 transition-colors">
              edwardtintu@gmail.com
            </a>
          </div>

          <div className="border border-violet-500/20 rounded-2xl p-6 bg-violet-500/[0.04] hover:border-violet-500/40 transition-all duration-300">
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Phone</h4>
            <a href="tel:+916379244381" className="text-white font-medium hover:text-violet-400 transition-colors">
              +91 6379244381
            </a>
          </div>

          <div className="border border-white/10 rounded-2xl p-6 bg-white/[0.02] hover:border-white/20 transition-all duration-300">
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Location</h4>
            <p className="text-white font-medium">Vellore, India</p>
          </div>
        </div>

        {/* Social panel */}
        <div className="md:col-span-2 border border-white/[0.08] rounded-3xl p-8 bg-white/[0.02] backdrop-blur-md flex flex-col justify-between">
          <div className="space-y-3">
            <h3 className="text-2xl font-bold">Connect Online</h3>
            <p className="text-gray-400 leading-relaxed">
              Feel free to check out my open-source code on GitHub or connect professionally on
              LinkedIn. Always happy to discuss backend architectures, security protocols, and
              cloud computing solutions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mt-8">
            <a
              href="https://github.com/edwardtintu"
              target="_blank"
              className="border border-white/10 rounded-2xl p-6 text-center hover:border-cyan-500/40 hover:bg-cyan-500/5 hover:shadow-[0_0_20px_rgba(6,182,212,0.08)] transition-all duration-300 block"
            >
              <span className="text-2xl mb-2 block">🐙</span>
              <h4 className="font-bold text-lg mb-1 group-hover:text-cyan-400">GitHub</h4>
              <p className="text-sm text-gray-400">@edwardtintu</p>
            </a>

            <a
              href="https://www.linkedin.com/in/edward-c-188a6831a/"
              target="_blank"
              className="border border-white/10 rounded-2xl p-6 text-center hover:border-violet-500/40 hover:bg-violet-500/5 hover:shadow-[0_0_20px_rgba(139,92,246,0.08)] transition-all duration-300 block"
            >
              <span className="text-2xl mb-2 block">💼</span>
              <h4 className="font-bold text-lg mb-1">LinkedIn</h4>
              <p className="text-sm text-gray-400">Edward C</p>
            </a>
          </div>
        </div>

      </div>

      {/* Footer */}
      <div className="mt-24 pt-8 border-t border-white/[0.06] text-center">
        <p className="text-gray-500 text-sm">
          Designed &amp; built by{' '}
          <span className="gradient-text font-semibold">Edward C</span>
          {' '}· VIT Vellore · 2026
        </p>
      </div>
    </section>
  );
}
