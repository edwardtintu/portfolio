export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-24 text-white">
      <div className="grid md:grid-cols-3 gap-12 items-start">

        {/* Title */}
        <div className="md:col-span-1">
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-violet-500 rounded-full" />
        </div>

        {/* Content */}
        <div className="md:col-span-2 space-y-6">
          <p className="text-gray-300 leading-relaxed text-lg font-light">
            I am an{' '}
            <strong className="text-white font-semibold">Integrated M.Tech Software Engineering</strong>{' '}
            student at{' '}
            <strong className="text-cyan-400 font-semibold">VIT Vellore</strong>{' '}
            with hands-on experience in backend development, cloud computing, and AI-powered applications.
          </p>

          <p className="text-gray-400 leading-relaxed text-lg">
            As a published{' '}
            <span className="text-violet-400 font-medium">2× Indian patent holder</span>, I specialize in
            building secure, high-throughput backend services, designing robust REST APIs, and applying
            cybersecurity practices. I focus on scalable architectures with modern stacks including
            Python, FastAPI and AWS.
          </p>

          <p className="text-gray-400 leading-relaxed text-lg">
            With a solid foundation in Data Structures &amp; Algorithms, DBMS, Operating Systems, and
            Computer Networks, I seek to solve complex system-level problems and build
            developer-centric platforms.
          </p>

          {/* Quick stats */}
          <div className="grid grid-cols-2 gap-6 pt-4 border-t border-white/[0.07]">
            <div>
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Institution</h4>
              <p className="text-gray-200 font-medium">VIT Vellore (2022 — 2027)</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Focus</h4>
              <p className="text-gray-200 font-medium">Backend &amp; Cloud Systems</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">CGPA</h4>
              <p className="text-gray-200 font-medium">8.56 / 10</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Status</h4>
              <p className="text-cyan-400 font-medium">Open to Opportunities</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
