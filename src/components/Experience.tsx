export default function Experience() {
  return (
    <section id="experience" className="max-w-6xl mx-auto px-6 py-24 text-white">
      <h2 className="text-4xl font-bold mb-12">Education & Experience</h2>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Left Side: Education */}
        <div>
          <h3 className="text-2xl font-bold mb-8 text-indigo-400 flex items-center gap-2">
            <span>🎓</span> Education
          </h3>

          <div className="space-y-8 relative before:absolute before:inset-0 before:right-auto before:left-[11px] before:w-[2px] before:bg-white/10">
            {/* VIT */}
            <div className="relative pl-8">
              <span className="absolute left-0 top-[6px] w-[24px] h-[24px] rounded-full bg-black border-2 border-indigo-500 flex items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
              </span>
              <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
                <h4 className="text-xl font-semibold">Vellore Institute of Technology, Vellore</h4>
                <span className="bg-indigo-500/10 text-indigo-400 text-sm px-2.5 py-0.5 rounded-full border border-indigo-500/20 font-medium">
                  2022 — 2027
                </span>
              </div>
              <p className="text-gray-300 font-medium">Integrated M.Tech Software Engineering</p>
              <p className="text-gray-400 mt-1">CGPA: 8.56 / 10</p>
            </div>

            {/* 12th */}
            <div className="relative pl-8">
              <span className="absolute left-0 top-[6px] w-[24px] h-[24px] rounded-full bg-black border-2 border-gray-600 flex items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-gray-600" />
              </span>
              <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
                <h4 className="text-xl font-semibold">Sri Vidya Vihar Matric H.S. School</h4>
                <span className="bg-white/5 text-gray-400 text-sm px-2.5 py-0.5 rounded-full border border-white/10 font-medium">
                  HSC (12th Grade)
                </span>
              </div>
              <p className="text-gray-300">Ambur, Tamil Nadu</p>
              <p className="text-gray-400 mt-1">Percentage: 85.33%</p>
            </div>

            {/* 10th */}
            <div className="relative pl-8">
              <span className="absolute left-0 top-[6px] w-[24px] h-[24px] rounded-full bg-black border-2 border-gray-600 flex items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-gray-600" />
              </span>
              <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
                <h4 className="text-xl font-semibold">Sri Vidya Vihar Matric H.S. School</h4>
                <span className="bg-white/5 text-gray-400 text-sm px-2.5 py-0.5 rounded-full border border-white/10 font-medium">
                  SSLC (10th Grade)
                </span>
              </div>
              <p className="text-gray-300">Ambur, Tamil Nadu</p>
              <p className="text-gray-400 mt-1">Percentage: 99.20%</p>
            </div>
          </div>
        </div>

        {/* Right Side: Internship Experience */}
        <div>
          <h3 className="text-2xl font-bold mb-8 text-sky-400 flex items-center gap-2">
            <span>💼</span> Work Experience
          </h3>

          <div className="space-y-10 relative before:absolute before:inset-0 before:right-auto before:left-[11px] before:w-[2px] before:bg-white/10">

            {/* ShadowFox — most recent */}
            <div className="relative pl-8">
              <span className="absolute left-0 top-[6px] w-[24px] h-[24px] rounded-full bg-black border-2 border-orange-500 flex items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
              </span>
              <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
                <h4 className="text-xl font-semibold">Java Development Intern</h4>
                <span className="bg-orange-500/10 text-orange-400 text-sm px-2.5 py-0.5 rounded-full border border-orange-500/20 font-medium">
                  Mar 2026 · 1 month
                </span>
              </div>
              <p className="text-gray-300 font-medium">ShadowFox (Remote)</p>
              <ul className="list-disc list-outside text-gray-400 mt-3 pl-4 space-y-2">
                <li>
                  Worked on Java-based application development tasks including console apps, GUI systems, and backend services.
                </li>
                <li>
                  Applied core Java concepts and object-oriented programming (OOP) principles to implement real-world projects.
                </li>
              </ul>
              <div className="flex flex-wrap gap-2 mt-4">
                {['Java', 'OOP', 'GUI Systems', 'Backend Services'].map((s) => (
                  <span key={s} className="bg-orange-500/10 text-orange-300 border border-orange-500/20 text-xs px-2.5 py-1 rounded-full">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Retech */}
            <div className="relative pl-8">
              <span className="absolute left-0 top-[6px] w-[24px] h-[24px] rounded-full bg-black border-2 border-sky-500 flex items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
              </span>
              <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
                <h4 className="text-xl font-semibold">Cybersecurity Intern</h4>
                <span className="bg-sky-500/10 text-sky-400 text-sm px-2.5 py-0.5 rounded-full border border-sky-500/20 font-medium">
                  May — Jun 2025 · 2 months
                </span>
              </div>
              <p className="text-gray-300 font-medium">RETECH Solutions Pvt. Ltd. (Remote)</p>
              <ul className="list-disc list-outside text-gray-400 mt-3 pl-4 space-y-2">
                <li>
                  Completed a cybersecurity internship focused on network security and web application vulnerabilities.
                </li>
                <li>
                  Performed basic network scanning and reconnaissance using tools like Nmap to identify exposed services and security weaknesses.
                </li>
                <li>
                  Identified SQL Injection and XSS vulnerabilities through structured penetration testing and documented findings with mitigation recommendations.
                </li>
              </ul>
              <div className="flex flex-wrap gap-2 mt-4">
                {['Cybersecurity', 'Network Security', 'Nmap', 'SQL Injection', 'XSS'].map((s) => (
                  <span key={s} className="bg-sky-500/10 text-sky-300 border border-sky-500/20 text-xs px-2.5 py-1 rounded-full">
                    {s}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
