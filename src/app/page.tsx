"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Award,
  Send,
  ChevronRight,
  Github,
  Linkedin,
} from "lucide-react";
import { AmbientBackground } from "@/components/AmbientBackground";
import { CursorGlow } from "@/components/CursorGlow";
import { GlassCard } from "@/components/GlassCard";
import { TiltCard } from "@/components/TiltCard";
import { StaggerContainer, StaggerItem } from "@/components/StaggerReveal";

/* ─── Data ──────────────────────────────────────────── */

const techStack = {
  primary: [
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
    { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
    { name: "C", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg" },
    { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
    { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
  ],
  tools: [
    { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
    { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
    { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
    { name: "Linux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg" },
    { name: "Arduino", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/arduino/arduino-original.svg" },
    { name: "OpenCV", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg" },
  ],
  other: ["SQL", "pgvector", "Ollama", "MediaPipe", "PlatformIO", "Make", "Bash"],
};

const featuredProjects = [
  {
    title: "Secure RAG Evaluation Harness",
    desc: "Dockerized microservices architecture evaluating RAG system security with adversarial attacks & hybrid retrieval via pgvector.",
    tech: ["Python", "FastAPI", "Docker", "pgvector"],
    url: "https://github.com/Tanish-Desai/secure-rag-harness",
    bg: "/projects/bg-security.png",
    accentColor: "rgba(99, 102, 241, 0.4)",
  },
  {
    title: "ESP32 Load Balancer",
    desc: "Microcontroller reverse-proxy with Q-learning routing algorithm, reducing backend latency by ~22%.",
    tech: ["C++", "Python", "TCP/IP", "ESP32"],
    url: "https://github.com/Tanish-Desai/Esp32LoadBal",
    bg: "/projects/bg-systems.png",
    accentColor: "rgba(6, 182, 212, 0.4)",
  },
  {
    title: "AutoSocket",
    desc: "30+ FPS real-time hand gesture recognition for contactless home automation with ESP32.",
    tech: ["Python", "OpenCV", "MediaPipe", "ESP32"],
    url: "https://github.com/Tanish-Desai/Auto-Socket",
    bg: "/projects/bg-vision.png",
    accentColor: "rgba(16, 185, 129, 0.4)",
  },
];

/* ─── Page ──────────────────────────────────────────── */

export default function Home() {
  return (
    <>
      <AmbientBackground />
      <CursorGlow />
      <main className="relative min-h-screen p-4 sm:p-6 md:p-10 flex items-start justify-center pt-8 md:pt-16">
        <StaggerContainer className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 auto-rows-auto">

          {/* ═══ Hero (Transparent/Uncarded with Fading Right Photo Bleed) ═══ */}
          <StaggerItem className="md:col-span-4">
            <div className="relative overflow-hidden py-10 md:py-16 px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-10">
              {/* Large Photo on the left, fading ONLY from right edge with rounded corners */}
              <div className="relative flex-shrink-0 w-72 h-72 sm:w-96 sm:h-96 md:w-[28rem] md:h-[28rem]">
                <div className="absolute inset-0 rounded-3xl bg-indigo-500/15 blur-3xl -z-10" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/tanish.jpg"
                  alt="Tanish Desai"
                  className="w-full h-full object-cover rounded-3xl"
                  style={{
                    maskImage: "linear-gradient(to left, transparent 0%, black 35%, black 100%)",
                    WebkitMaskImage: "linear-gradient(to left, transparent 0%, black 35%, black 100%)",
                  }}
                />
              </div>

              {/* Text content on the right */}
              <div className="relative z-10 flex-1 max-w-4xl">
                <div className="flex items-center gap-2.5 text-sm sm:text-base text-neutral-300 font-code mb-5">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Available for research &amp; engineering roles</span>
                </div>

                <h1 className="text-6xl sm:text-8xl lg:text-9xl font-black tracking-tight text-white font-display leading-none mb-4">
                  Tanish Desai
                </h1>

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-indigo-400 font-code typing-cursor mb-6">
                  CS Undergrad · AI Security Researcher
                </h2>

                <p className="text-neutral-200 text-lg sm:text-xl md:text-2xl leading-relaxed max-w-3xl mb-8">
                  CS student at VIT Chennai focusing on LLM &amp; RAG security, vector databases, embedded reverse proxies, and quantum-chaotic steganography.
                </p>

                <div className="flex flex-wrap gap-3">
                  {["LLM & RAG Security", "PostgreSQL & pgvector", "Embedded Systems", "FastAPI & Docker"].map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 rounded-full bg-white/[0.08] border border-white/[0.15] text-sm sm:text-base text-neutral-100 font-code font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </StaggerItem>

          {/* ═══ Tech Stack ═══ */}
          <StaggerItem className="md:col-span-4">
            <GlassCard className="h-full p-8 md:p-12" glowColor="rgba(6, 182, 212, 0.15)">
              <p className="text-base sm:text-lg md:text-xl font-bold text-neutral-300 uppercase tracking-widest font-code mb-6">
                {"//"} languages &amp; stack
              </p>

              <div className="space-y-8">
                {/* Languages & frameworks - Plain enlarged icons */}
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-6 sm:gap-8">
                  {techStack.primary.map((t) => (
                    <TechPill key={t.name} name={t.name} icon={t.icon} />
                  ))}
                </div>

                <div className="h-px bg-white/[0.12]" />

                {/* Tools & infra */}
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-6 sm:gap-8">
                  {techStack.tools.map((t) => (
                    <TechPill key={t.name} name={t.name} icon={t.icon} />
                  ))}
                </div>

                <div className="h-px bg-white/[0.12]" />

                {/* Text-only pills */}
                <div className="flex flex-wrap gap-2.5">
                  {techStack.other.map((name) => (
                    <span
                      key={name}
                      className="px-4 py-2 rounded-xl bg-white/[0.06] border border-white/[0.12] text-sm md:text-base text-neutral-200 font-code font-medium uppercase tracking-wider hover:bg-white/[0.12] hover:text-white transition-colors"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          </StaggerItem>

          {/* ═══ Featured Projects ═══ */}
          <StaggerItem className="md:col-span-4">
            <div className="flex items-center justify-between mb-5 px-1">
              <p className="text-base sm:text-lg md:text-xl font-bold text-neutral-300 uppercase tracking-widest font-code">
                {"//"} featured projects
              </p>
              <Link
                href="/projects"
                className="flex items-center gap-2 text-base md:text-lg text-indigo-400 hover:text-indigo-300 font-semibold transition-colors font-code"
              >
                view all <ChevronRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredProjects.map((p) => (
                <TiltCard key={p.title}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group h-full"
                  >
                    <div className="relative rounded-3xl overflow-hidden border border-white/[0.1] hover:border-white/[0.25] transition-all duration-300 h-full flex flex-col">
                      {/* Decorative image header */}
                      <div className="h-44 sm:h-52 relative overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.bg}
                          alt=""
                          className="w-full h-full object-cover opacity-50 group-hover:opacity-75 group-hover:scale-105 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a15] via-[#0a0a15]/40 to-transparent" />
                        {/* Accent orb */}
                        <div
                          className="absolute -top-6 -right-6 w-32 h-32 rounded-full blur-[40px] opacity-40 group-hover:opacity-70 transition-opacity duration-500"
                          style={{ background: p.accentColor }}
                        />
                      </div>

                      {/* Content */}
                      <div className="p-6 md:p-8 -mt-6 relative z-10 flex-1 flex flex-col bg-gradient-to-t from-[#0a0a15]/95 via-[#0a0a15]/85 to-transparent backdrop-blur-sm">
                        <div className="flex items-start justify-between">
                          <h3 className="text-xl sm:text-2xl font-bold text-white font-display group-hover:text-indigo-400 transition-colors leading-snug">
                            {p.title}
                          </h3>
                          <ArrowUpRight className="w-6 h-6 text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 ml-2 mt-0.5" />
                        </div>
                        <p className="text-sm sm:text-base text-neutral-300 mt-3 leading-relaxed flex-1">
                          {p.desc}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-5">
                          {p.tech.map((t) => (
                            <span
                              key={t}
                              className="px-3 py-1 rounded-full bg-white/[0.08] text-xs sm:text-sm text-neutral-300 font-code font-medium"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </a>
                </TiltCard>
              ))}
            </div>
          </StaggerItem>

          {/* ═══ Publications ═══ */}
          <StaggerItem className="md:col-span-2">
            <GlassCard className="p-8 md:p-10 h-full" glowColor="rgba(139, 92, 246, 0.15)">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                  <BookOpen className="w-6 h-6 text-violet-400" />
                  <span className="text-base sm:text-lg font-bold text-neutral-200 uppercase tracking-wider font-code">
                    Publications
                  </span>
                </div>
                <span className="text-xs sm:text-sm font-semibold px-3 py-1 rounded-full bg-violet-500/[0.15] border border-violet-500/[0.3] text-violet-300 font-code">
                  Under Review
                </span>
              </div>

              <div className="space-y-5">
                <PubCard
                  title="Secure RAG Engineering in Production: Threats, Defenses & SLA Evaluation"
                  venue="Computers & Security (Elsevier)"
                  year="2026"
                  desc="Stage-wise adversary taxonomy, SLA-aware defense matrix & Unified Robustness Score."
                />
                <PubCard
                  title="Adaptive Quantum-Chaotic Steganography"
                  venue=""
                  year="2026"
                  desc="Unified framework integrating BB84 QKD, Transformer QBER intrusion detection, RL chaotic diffusion & LLM cover-text generation."
                />
              </div>
            </GlassCard>
          </StaggerItem>

          {/* ═══ Education & Achievements ═══ */}
          <StaggerItem className="md:col-span-2">
            <GlassCard className="p-8 md:p-10 h-full flex flex-col justify-between" glowColor="rgba(16, 185, 129, 0.15)">
              <div className="flex items-center justify-between mb-6">
                <p className="text-base sm:text-lg font-bold text-neutral-200 uppercase tracking-wider font-code">
                  {"//"} education
                </p>
                <span className="text-xs sm:text-sm font-semibold px-3 py-1 rounded-full bg-emerald-500/[0.15] border border-emerald-500/[0.3] text-emerald-300 font-code">
                  VIT Chennai
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 flex-1">
                {/* Degree */}
                <div className="rounded-2xl bg-white/[0.04] border border-white/[0.08] p-6 flex flex-col justify-between h-full hover:border-white/[0.18] transition-colors">
                  <div>
                    <p className="text-lg sm:text-xl font-bold text-white font-display">
                      Vellore Institute of Technology
                    </p>
                    <p className="text-sm sm:text-base text-indigo-400 font-medium mt-1.5">
                      B.Tech in Computer Science &amp; Engineering
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/[0.08]">
                    <div>
                      <span className="text-xs uppercase tracking-wider text-neutral-400 block font-code">
                        CGPA
                      </span>
                      <span className="text-2xl sm:text-3xl font-bold text-white font-display">
                        8.82
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs uppercase tracking-wider text-neutral-400 block font-code">
                        Expected
                      </span>
                      <span className="text-2xl sm:text-3xl font-bold text-white font-display">
                        2028
                      </span>
                    </div>
                  </div>
                </div>

                {/* Achievement */}
                <div className="rounded-2xl bg-white/[0.04] border border-white/[0.08] p-6 flex flex-col justify-between h-full hover:border-white/[0.18] transition-colors">
                  <div>
                    <div className="flex items-center gap-2 text-amber-400 mb-2">
                      <Award className="w-5 h-5 flex-shrink-0" />
                      <span className="text-lg sm:text-xl font-bold text-white font-display">
                        National Space Challenge
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-neutral-200 font-semibold">
                      Stratosphere Telemetry Micro-Payload
                    </p>
                    <p className="text-sm text-neutral-300 mt-2 leading-relaxed">
                      Designed &amp; engineered a 3×3×3 cm Arduino Nano micro-payload for real-time high-altitude telemetry.
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/[0.08]">
                    <div>
                      <span className="text-xs uppercase tracking-wider text-neutral-400 block font-code">
                        Role
                      </span>
                      <span className="text-base sm:text-lg font-bold text-amber-300 font-display">
                        Team Lead
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs uppercase tracking-wider text-neutral-400 block font-code">
                        Standing
                      </span>
                      <span className="text-base sm:text-lg font-bold text-amber-300 font-display">
                        Top 12 National
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </StaggerItem>

          {/* ═══ Social / Links Bar ═══ */}
          <StaggerItem className="md:col-span-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-5">
              {/* LeetCode */}
              <a
                href="https://leetcode.com/u/Tanish_Desai/"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-amber-500/[0.2] bg-amber-500/[0.06] backdrop-blur-xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/[0.5] hover:glow-amber"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-base font-bold text-amber-300 font-display">LeetCode</p>
                    <p className="text-sm text-amber-200/80 font-code font-medium">1500+</p>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/icons/leetcode.svg" alt="LeetCode" className="h-8 w-8 object-contain" />
                </div>
              </a>

              {/* CodeChef */}
              <a
                href="https://www.codechef.com/users/viridiana78"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-orange-500/[0.2] bg-orange-500/[0.06] backdrop-blur-xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-400/[0.5] hover:glow-orange"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-base font-bold text-orange-300 font-display">CodeChef</p>
                    <p className="text-sm text-orange-200/80 font-code font-medium">1400+</p>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/icons/codechef.svg" alt="CodeChef" className="h-8 w-8 object-contain" />
                </div>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/Tanish-Desai"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-white/[0.12] bg-white/[0.06] backdrop-blur-xl p-5 flex items-center justify-between transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.3] hover:glow-indigo"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-base text-white font-display">GitHub</span>
                </div>
                <ArrowUpRight className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/tanish-desai-400199326/"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-blue-500/[0.2] bg-blue-500/[0.08] backdrop-blur-xl p-5 flex items-center justify-between transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/[0.5] hover:glow-blue"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="w-6 h-6 text-blue-400 group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-base text-white font-display">LinkedIn</span>
                </div>
                <ArrowUpRight className="w-5 h-5 text-neutral-400 group-hover:text-blue-400 transition-colors" />
              </a>

              {/* Resume */}
              <a
                href="https://drive.google.com/file/d/1iUFcaR-bbqRK7D9abHG3q49dvbkFov-c/view?pli=1"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-emerald-500/[0.2] bg-emerald-500/[0.06] backdrop-blur-xl p-5 flex items-center justify-between transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/[0.5] hover:glow-emerald"
              >
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                  <span className="font-bold text-base text-white font-display">Resume</span>
                </div>
                <ArrowUpRight className="w-5 h-5 text-neutral-400 group-hover:text-emerald-400 transition-colors" />
              </a>

              {/* All Projects */}
              <Link
                href="/projects"
                className="group rounded-2xl border border-white/[0.1] bg-white/[0.04] backdrop-blur-xl p-5 flex items-center justify-between transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/[0.4] hover:glow-indigo"
              >
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-neutral-400 group-hover:text-indigo-400 group-hover:scale-110 transition-all" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                  </svg>
                  <span className="font-bold text-base text-white font-display">Projects</span>
                </div>
                <ArrowUpRight className="w-5 h-5 text-neutral-400 group-hover:text-indigo-400 transition-colors" />
              </Link>
            </div>
          </StaggerItem>

          {/* ═══ Contact ═══ */}
          <StaggerItem className="md:col-span-4">
            <GlassCard className="relative overflow-hidden p-8 md:p-12" glowColor="rgba(99, 102, 241, 0.15)">
              <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="text-sm sm:text-base text-neutral-400 font-code mb-2">
                    {"//"} let&apos;s build something together
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white font-display mb-3">
                    Interested in collaborating?
                  </h2>
                  <p className="text-neutral-200 text-base sm:text-lg mb-6 leading-relaxed">
                    Security research, distributed systems, or backend engineering — reach out at{" "}
                    <span className="font-bold text-indigo-300 font-code underline decoration-indigo-500/50">
                      tanish72005@gmail.com
                    </span>
                  </p>
                  <a
                    href="mailto:tanish72005@gmail.com"
                    className="inline-flex items-center gap-3 rounded-full px-7 py-3 text-base font-semibold text-white border border-indigo-500/50 bg-indigo-500/20 hover:bg-indigo-500/30 hover:border-indigo-400 transition-all duration-300 group shadow-lg shadow-indigo-500/10"
                  >
                    <Send className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    Send an Email
                  </a>
                </div>
              </div>
            </GlassCard>
          </StaggerItem>
        </StaggerContainer>
      </main>
    </>
  );
}

/* ─── Sub-components ────────────────────────────────── */

function TechPill({ name, icon }: { name: string; icon: string }) {
  return (
    <div className="flex flex-col items-center gap-3 group py-2 px-1 transition-all duration-200">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={icon}
        alt={name}
        className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 object-contain opacity-85 group-hover:opacity-100 group-hover:scale-115 transition-all duration-300 filter drop-shadow-lg"
      />
      <span className="text-xs sm:text-sm font-semibold text-neutral-300 group-hover:text-white transition-colors font-code truncate w-full text-center leading-none">
        {name}
      </span>
    </div>
  );
}

function PubCard({
  title,
  venue,
  year,
  desc,
}: {
  title: string;
  venue: string;
  year: string;
  desc: string;
}) {
  return (
    <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/[0.08] hover:border-violet-500/[0.35] transition-colors">
      <div className="flex items-start justify-between gap-4">
        <p className="text-base sm:text-lg font-bold text-white leading-snug font-display">
          {title}
        </p>
        <span className="text-xs sm:text-sm text-neutral-400 shrink-0 font-code font-semibold">
          {year}
        </span>
      </div>
      <p className="text-sm sm:text-base text-neutral-300 mt-2.5 leading-relaxed">
        {venue && (
          <>
            Submitted to <i>{venue}</i>.{" "}
          </>
        )}
        {desc}
      </p>
    </div>
  );
}
