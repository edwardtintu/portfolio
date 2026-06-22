const certifications = [
  {
    title: "AWS Certified Solutions Architect - Associate",
    issuer: "Amazon Web Services",
    link: "https://drive.google.com/file/d/1U5r6e5C7ZUScvuaHziHCJAupScEYxfnf/view?usp=sharing",
    color: 'hover:border-orange-500/40 hover:shadow-[0_0_28px_rgba(249,115,22,0.10)] group-hover:text-orange-400',
    badge: 'text-orange-300 bg-orange-500/10 border-orange-500/20',
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    link: "https://drive.google.com/file/d/1hLj69wliWbnLE-28uiWNCXrdasEExy1V/view?usp=sharing",
    color: 'hover:border-orange-500/40 hover:shadow-[0_0_28px_rgba(249,115,22,0.10)] group-hover:text-orange-400',
    badge: 'text-orange-300 bg-orange-500/10 border-orange-500/20',
  },
  {
    title: "IBM Data Science 101",
    issuer: "IBM SkillBuild",
    link: "https://drive.google.com/file/d/1HQogcQ7P7FMpTH-_MJSKfNnTt9AAdvz2/view?usp=sharing",
    color: 'hover:border-blue-500/40 hover:shadow-[0_0_28px_rgba(59,130,246,0.10)] group-hover:text-blue-400',
    badge: 'text-blue-300 bg-blue-500/10 border-blue-500/20',
  },
  {
    title: "SQL Fundamentals",
    issuer: "IBM SkillBuild",
    link: "https://drive.google.com/file/d/1pzo3bIjwt9cUr6nwqp5N1sMYiMT5qg2y/view?usp=sharing",
    color: 'hover:border-blue-500/40 hover:shadow-[0_0_28px_rgba(59,130,246,0.10)] group-hover:text-blue-400',
    badge: 'text-blue-300 bg-blue-500/10 border-blue-500/20',
  },
  {
    title: "Python Essentials",
    issuer: "Cisco Networking Academy",
    link: "https://drive.google.com/file/d/1z7IdU8WSJY7fQi9m92K4mpk2WXkMwJPk/view?usp=sharing",
    color: 'hover:border-emerald-500/40 hover:shadow-[0_0_28px_rgba(16,185,129,0.10)] group-hover:text-emerald-400',
    badge: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/20',
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    link: "https://drive.google.com/file/d/15o_tX5vFTkeypJ_5CcpBm4IuR6SwIIEM/view?usp=sharing",
    color: 'hover:border-emerald-500/40 hover:shadow-[0_0_28px_rgba(16,185,129,0.10)] group-hover:text-emerald-400',
    badge: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/20',
  },
  {
    title: "Introduction to Java",
    issuer: "Programming Certification",
    link: "https://drive.google.com/file/d/1rR4undDVPLftTk5CSRDuHlncOruOzVpd/view?usp=sharing",
    color: 'hover:border-rose-500/40 hover:shadow-[0_0_28px_rgba(244,63,94,0.10)] group-hover:text-rose-400',
    badge: 'text-rose-300 bg-rose-500/10 border-rose-500/20',
  },
  {
    title: "200 Days of GenAI Mastery",
    issuer: "Udemy",
    link: "https://drive.google.com/file/d/115QLlFUvCvHJzZhXL-TXJtj-XxolubKc/view?usp=sharing",
    color: 'hover:border-violet-500/40 hover:shadow-[0_0_28px_rgba(139,92,246,0.10)] group-hover:text-violet-400',
    badge: 'text-violet-300 bg-violet-500/10 border-violet-500/20',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="max-w-6xl mx-auto px-6 py-24 text-white">
      <h2 className="text-4xl font-bold mb-3">Certifications</h2>
      <p className="text-gray-400 text-lg mb-12">
        My professional credentials and learning achievements.
      </p>

      <div className="grid sm:grid-cols-2 gap-6">
        {certifications.map((cert, index) => (
          <div
            key={index}
            className={`group border border-white/10 rounded-2xl p-6 bg-white/[0.02] backdrop-blur-md transition-all duration-300 flex flex-col justify-between ${cert.color}`}
          >
            <div>
              <h3 className={`text-xl font-bold mb-2 transition-colors ${cert.color.split(' ').find(c => c.startsWith('group-hover:'))}`}>
                {cert.title}
              </h3>
              <div className="flex items-center gap-2 mb-6">
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${cert.badge}`}>
                  {cert.issuer}
                </span>
              </div>
            </div>

            <a
              href={cert.link}
              target="_blank"
              className="inline-block bg-white/10 hover:bg-white/20 border border-white/10 text-white px-4 py-2 rounded-xl font-semibold transition text-sm w-fit"
            >
              View Certificate →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
