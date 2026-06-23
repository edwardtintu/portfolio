import Image from "next/image";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Accomplishments from "@/components/Accomplishments";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import TypeWriter from "@/components/TypeWriter";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen">

      <Navbar />

      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="min-h-screen text-white flex items-center justify-center px-6">

        <div className="text-center max-w-4xl">

          {/* ── Profile Photo ───────────────────────────────── */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              {/* Gradient ring */}
              <div className="w-[200px] h-[200px] rounded-full p-[3px] bg-gradient-to-br from-cyan-500 via-indigo-500 to-violet-500 shadow-[0_0_60px_rgba(6,182,212,0.35)]">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#0a0a0a]">
                  <Image
                    src="/images/edward-photo.png"
                    alt="Edward C — Software Engineer"
                    width={200}
                    height={200}
                    className="object-cover w-full h-full"
                    priority
                  />
                </div>
              </div>
              {/* Available status dot */}
              <span className="absolute bottom-2 right-2 w-5 h-5 bg-emerald-500 rounded-full border-2 border-[#0a0a0a] shadow-[0_0_10px_rgba(16,185,129,0.9)]" title="Open to opportunities" />
            </div>
          </div>

          <p className="text-gray-400 mb-4 text-lg tracking-wide">
            Hello, I&apos;m
          </p>

          <h1 className="text-6xl md:text-8xl font-bold mb-6 gradient-text">
            Edward C
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-300 mb-6 min-h-[2.5rem]">
            <TypeWriter />
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Focused on Backend Engineering, Information Security,
            Cloud Systems, and Scalable API Architectures.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">

            <a
              href="/resume/edward-c-resume.pdf"
              target="_blank"
              className="btn-gradient text-white px-7 py-3.5 rounded-xl font-semibold transition-all duration-300"
            >
              View Resume
            </a>

            <a
              href="https://github.com/edwardtintu"
              target="_blank"
              className="border border-white/20 text-gray-300 px-7 py-3.5 rounded-xl font-semibold hover:bg-white/5 hover:border-white/40 hover:text-white transition-all duration-300"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/edward-c-188a6831a/"
              target="_blank"
              className="border border-white/20 text-gray-300 px-7 py-3.5 rounded-xl font-semibold hover:bg-white/5 hover:border-white/40 hover:text-white transition-all duration-300"
            >
              LinkedIn
            </a>

          </div>

        </div>

      </section>

      {/* ── Sections with scroll reveal ─────────────────────── */}
      <ScrollReveal><About /></ScrollReveal>

      <ScrollReveal delay={50}><Experience /></ScrollReveal>

      <ScrollReveal delay={50}><Skills /></ScrollReveal>

      <ScrollReveal delay={50}><Projects /></ScrollReveal>

      <ScrollReveal delay={50}><Accomplishments /></ScrollReveal>

      <ScrollReveal delay={50}><Certifications /></ScrollReveal>

      <ScrollReveal delay={50}><Contact /></ScrollReveal>

    </main>
  );
}
