export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-24 text-white">
      <h2 className="text-4xl font-bold mb-3">Projects</h2>
      <p className="text-gray-400 text-lg mb-12">
        A selection of backend systems, cloud services, and security-focused architectures.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Project Card 1: AI Candidate Evaluation System */}
        <div className="group border border-white/10 rounded-3xl p-8 bg-white/[0.02] backdrop-blur-md hover:border-indigo-500/50 hover:shadow-[0_0_30px_rgba(99,102,241,0.1)] transition-all duration-300 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start gap-4 mb-4">
              <h3 className="text-2xl font-bold group-hover:text-indigo-400 transition-colors">
                AI Candidate Evaluation System
              </h3>
            </div>

            <ul className="list-disc list-outside text-gray-300 mb-6 pl-4 space-y-2">
              <li>
                Designed a hybrid AI-based candidate evaluation system combining machine learning similarity, knowledge graph reasoning, and rule-based decision fusion.
              </li>
              <li>
                Built a multi-stage evaluation pipeline for resume parsing, skill extraction, and candidate ranking using FastAPI.
              </li>
              <li>
                Achieved improved ranking performance (~20% increase in precision) through a hybrid scoring architecture.
              </li>
            </ul>
          </div>

          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {['Python', 'FastAPI', 'TF-IDF', 'Cosine Similarity', 'Knowledge Graphs', 'PostgreSQL'].map((tag) => (
                <span key={tag} className="bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-3 py-1 rounded-full text-xs font-medium">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <a
                href="https://github.com/edwardtintu/-Hybrid-Knowledge-Driven-Candidate-Evaluation-System"
                target="_blank"
                className="bg-white text-black px-4 py-2 rounded-xl font-medium hover:opacity-90 transition w-full md:w-auto text-center"
              >
                GitHub Codebase
              </a>
            </div>
          </div>
        </div>

        {/* Project Card 2: HTMS (Hybrid Toll Management System) */}
        <div className="group border border-white/10 rounded-3xl p-8 bg-white/[0.02] backdrop-blur-md hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.1)] transition-all duration-300 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start gap-4 mb-4">
              <h3 className="text-2xl font-bold group-hover:text-purple-400 transition-colors">
                HTMS (Hybrid Toll Management System)
              </h3>
            </div>

            <ul className="list-disc list-outside text-gray-300 mb-6 pl-4 space-y-2">
              <li>
                Built a high-throughput FastAPI backend handling 1000+ simulated RFID transactions with secure cryptographic validation.
              </li>
              <li>
                Implemented HMAC-based authentication and replay attack prevention algorithms for transaction integrity.
              </li>
              <li>
                Designed PostgreSQL schema and a decision pipeline optimized for low-latency processing and full audit tracking.
              </li>
              <li>
                Containerized microservices using Docker and structured logging for enhanced observability and reliability.
              </li>
            </ul>
          </div>

          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {['Python', 'FastAPI', 'Solidity', 'PostgreSQL', 'Docker', 'RFID (MFRC522)'].map((tag) => (
                <span key={tag} className="bg-purple-500/10 text-purple-300 border border-purple-500/20 px-3 py-1 rounded-full text-xs font-medium">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <a
                href="https://github.com/edwardtintu/rfid-iot-toll-automation-system2"
                target="_blank"
                className="bg-white text-black px-4 py-2 rounded-xl font-medium hover:opacity-90 transition w-full md:w-auto text-center"
              >
                GitHub Codebase
              </a>
            </div>
          </div>
        </div>

        {/* Project Card 3: AI-Enabled Serverless API Rate Limiting System */}
        <div className="group border border-white/10 rounded-3xl p-8 bg-white/[0.02] backdrop-blur-md hover:border-sky-500/50 hover:shadow-[0_0_30px_rgba(14,165,233,0.1)] transition-all duration-300 flex flex-col justify-between md:col-span-2">
          <div>
            <div className="flex justify-between items-start gap-4 mb-4">
              <h3 className="text-2xl font-bold group-hover:text-sky-400 transition-colors">
                AI-Enabled Serverless API Rate Limiting System
              </h3>
            </div>

            <ul className="list-disc list-outside text-gray-300 mb-6 pl-4 space-y-2">
              <li>
                Developed a serverless API security system using AWS API Gateway, Lambda, and DynamoDB for real-time request processing and traffic control.
              </li>
              <li>
                Implemented behavior-based rate limiting using dynamic risk scoring to detect abnormal API usage patterns and classify client requests.
              </li>
              <li>
                Designed a cooldown-based blocking mechanism with CloudWatch monitoring to enforce temporary restrictions while maintaining low-latency performance (~100–200 ms).
              </li>
            </ul>
          </div>

          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {['AWS Lambda', 'API Gateway', 'DynamoDB', 'CloudWatch', 'Node.js', 'REST APIs'].map((tag) => (
                <span key={tag} className="bg-sky-500/10 text-sky-300 border border-sky-500/20 px-3 py-1 rounded-full text-xs font-medium">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <a
                href="https://github.com/edwardtintu"
                target="_blank"
                className="bg-white text-black px-4 py-2 rounded-xl font-medium hover:opacity-90 transition w-full md:w-auto text-center"
              >
                GitHub Profile
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
