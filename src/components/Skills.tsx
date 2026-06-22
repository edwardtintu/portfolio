const skillGroups = [
  {
    category: 'Backend & APIs',
    from: 'from-cyan-500/20',
    to: 'to-teal-500/20',
    border: 'border-cyan-500/30',
    dot: 'bg-cyan-400',
    tagBg: 'bg-cyan-500/10',
    tagText: 'text-cyan-300',
    tagBorder: 'border-cyan-500/20',
    skills: ['FastAPI', 'REST APIs', 'Node.js', 'Express', 'WebSockets'],
  },
  {
    category: 'Databases',
    from: 'from-emerald-500/20',
    to: 'to-green-500/20',
    border: 'border-emerald-500/30',
    dot: 'bg-emerald-400',
    tagBg: 'bg-emerald-500/10',
    tagText: 'text-emerald-300',
    tagBorder: 'border-emerald-500/20',
    skills: ['PostgreSQL', 'MySQL', 'Redis'],
  },
  {
    category: 'Cloud & DevOps',
    from: 'from-orange-500/20',
    to: 'to-amber-500/20',
    border: 'border-orange-500/30',
    dot: 'bg-orange-400',
    tagBg: 'bg-orange-500/10',
    tagText: 'text-orange-300',
    tagBorder: 'border-orange-500/20',
    skills: ['AWS EC2', 'S3', 'IAM', 'Lambda', 'API Gateway', 'DynamoDB', 'CloudWatch', 'Docker'],
  },
  {
    category: 'AI & Developer Tools',
    from: 'from-violet-500/20',
    to: 'to-purple-500/20',
    border: 'border-violet-500/30',
    dot: 'bg-violet-400',
    tagBg: 'bg-violet-500/10',
    tagText: 'text-violet-300',
    tagBorder: 'border-violet-500/20',
    skills: ['ChatGPT', 'Claude', 'Gemini', 'GitHub Copilot', 'Cursor', 'Antigravity'],
  },
  {
    category: 'Tools & Platforms',
    from: 'from-blue-500/20',
    to: 'to-indigo-500/20',
    border: 'border-blue-500/30',
    dot: 'bg-blue-400',
    tagBg: 'bg-blue-500/10',
    tagText: 'text-blue-300',
    tagBorder: 'border-blue-500/20',
    skills: ['Git', 'GitHub', 'Linux', 'Postman'],
  },
  {
    category: 'Core Concepts',
    from: 'from-rose-500/20',
    to: 'to-pink-500/20',
    border: 'border-rose-500/30',
    dot: 'bg-rose-400',
    tagBg: 'bg-rose-500/10',
    tagText: 'text-rose-300',
    tagBorder: 'border-rose-500/20',
    skills: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-24 text-white">
      <h2 className="text-4xl font-bold mb-3">Technical Skills</h2>
      <p className="text-gray-400 text-lg mb-12">
        My technical stack, developer tooling, and computer science foundations.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className={`bg-gradient-to-br ${group.from} ${group.to} border ${group.border} rounded-2xl p-6 hover:scale-[1.02] hover:shadow-lg transition-all duration-300`}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className={`w-2.5 h-2.5 rounded-full ${group.dot} shrink-0`} />
              <h3 className="font-semibold text-lg text-white">{group.category}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className={`${group.tagBg} ${group.tagText} border ${group.tagBorder} text-sm px-3 py-1.5 rounded-lg hover:opacity-90 transition`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
