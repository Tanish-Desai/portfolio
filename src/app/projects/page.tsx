"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Shield,
  Server,
  Wifi,
  Cpu,
  Database,
  Eye,
  Keyboard,
  Globe,
  Zap,
  Gamepad2,
  Joystick,
  Sword,
  Flame,
  Battery,
  Home,
} from "lucide-react";
import { AmbientBackground } from "@/components/AmbientBackground";
import { CursorGlow } from "@/components/CursorGlow";
import { TiltCard } from "@/components/TiltCard";

/* ─── Types & Data ──────────────────────────────────── */

interface Project {
  title: string;
  shortDesc: string;
  description: string;
  tech: string[];
  url: string;
  icon: React.ElementType;
  category: string;
  span?: string;
  featured?: boolean;
}

const categories = [
  { id: "all", name: "All" },
  { id: "security", name: "Security & AI" },
  { id: "systems", name: "Systems & IoT" },
  { id: "games", name: "Games" },
  { id: "tools", name: "Tools & Utilities" },
];

const categoryStyles: Record<string, { gradient: string; glow: string; border: string }> = {
  security: {
    gradient: "linear-gradient(135deg, rgba(99, 102, 241, 0.18), rgba(139, 92, 246, 0.1))",
    glow: "rgba(99, 102, 241, 0.2)",
    border: "rgba(99, 102, 241, 0.25)",
  },
  systems: {
    gradient: "linear-gradient(135deg, rgba(6, 182, 212, 0.18), rgba(16, 185, 129, 0.1))",
    glow: "rgba(6, 182, 212, 0.2)",
    border: "rgba(6, 182, 212, 0.25)",
  },
  games: {
    gradient: "linear-gradient(135deg, rgba(244, 63, 94, 0.15), rgba(249, 115, 22, 0.1))",
    glow: "rgba(244, 63, 94, 0.2)",
    border: "rgba(244, 63, 94, 0.25)",
  },
  tools: {
    gradient: "linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(6, 182, 212, 0.1))",
    glow: "rgba(16, 185, 129, 0.2)",
    border: "rgba(16, 185, 129, 0.25)",
  },
};

const projects: Project[] = [
  {
    title: "Secure RAG Evaluation Harness",
    shortDesc: "Microservices architecture evaluating RAG system security",
    description:
      "Built a Dockerized microservices architecture to execute and evaluate adversarial attacks (prompt injection, data poisoning) against RAG systems. Integrated a hybrid retrieval engine combining dense embeddings (Sentence Transformers) and sparse ranking (BM25) via Reciprocal Rank Fusion, backed by PostgreSQL and pgvector. Automated the experimental pipeline via asynchronous FastAPI endpoints.",
    tech: ["Python", "FastAPI", "Docker", "pgvector", "PostgreSQL", "LLMs"],
    url: "https://github.com/Tanish-Desai/secure-rag-harness",
    icon: Shield,
    category: "security",
    span: "md:col-span-2",
    featured: true,
  },
  {
    title: "ESP32 Load Balancer & Reverse Proxy",
    shortDesc: "Microcontroller reverse-proxy with RL routing",
    description:
      "Implemented a Wi-Fi reverse proxy on an ESP32 to load-balance TCP traffic across backend servers, utilizing a strict 1KB stream buffer to maintain stable I/O within microcontroller memory constraints. Integrated a Q-learning routing algorithm to replace static Round-Robin, dynamically distributing traffic based on real-time server load to reduce backend latency by ~22%.",
    tech: ["C++", "Python", "TCP/IP", "Reinforcement Learning", "ESP32"],
    url: "https://github.com/Tanish-Desai/Esp32LoadBal",
    icon: Server,
    category: "systems",
    span: "md:col-span-2",
    featured: true,
  },
  {
    title: "AutoSocket — Gesture Automation",
    shortDesc: "30+ FPS vision-based contactless home automation",
    description:
      "Built a contactless home automation system performing real-time hand gesture recognition using OpenCV and MediaPipe at 30+ FPS. Engineered a low-latency serial control pipeline from Python vision algorithms to an ESP32 microcontroller to toggle electrical sockets on detected gesture events.",
    tech: ["Python", "OpenCV", "MediaPipe", "C++", "ESP32"],
    url: "https://github.com/Tanish-Desai/Auto-Socket",
    icon: Wifi,
    category: "systems",
    span: "md:col-span-2",
    featured: true,
  },
  {
    title: "Load Balancer Simulator",
    shortDesc: "Q-learning based load balancing simulator",
    description:
      "A Python simulator implementing and visualizing a Q-learning based load-balancing algorithm across multiple servers. Compares classical strategies with learned policies under varying load patterns.",
    tech: ["Python", "Q-Learning", "Simulation"],
    url: "https://github.com/Tanish-Desai/Load-Balancer-Algorithm-Simulator",
    icon: Cpu,
    category: "security",
  },
  {
    title: "autoass",
    shortDesc: "SQL assignment report generator",
    description:
      "Connects to an Oracle database, executes configurable SQL queries, captures outputs, and emits cleanly formatted Markdown assignment reports with terminal-style images. Built for reproducible DBMS lab reports.",
    tech: ["Python", "oracledb", "pandas", "Pillow"],
    url: "https://github.com/Tanish-Desai/autoass",
    icon: Database,
    category: "tools",
  },
  {
    title: "VibeType",
    shortDesc: "Browser typing-race game",
    description:
      "A lightweight browser typing-race game where words scroll toward a deadline and the player must type them before they cross it. Demonstrates frontend game loops, input handling, and simple UX.",
    tech: ["JavaScript", "Vite"],
    url: "https://github.com/Tanish-Desai/VibeType",
    icon: Keyboard,
    category: "tools",
  },
  {
    title: "ascii-cam",
    shortDesc: "Real-time ASCII webcam art",
    description:
      "Captures a live webcam feed, converts frames to grayscale, maps pixel brightness to ASCII characters, and streams real-time ASCII-art video in the terminal. A compact OpenCV demonstration.",
    tech: ["Python", "OpenCV"],
    url: "https://github.com/Tanish-Desai/ascii-cam",
    icon: Eye,
    category: "tools",
  },
  {
    title: "uber-ride-optimiser",
    shortDesc: "Ride & route optimization experiments",
    description:
      "Scripts and experiments related to optimizing multi-stop rides or pooling scenarios, exploring algorithms, heuristics, and dataset experiments for route optimization.",
    tech: ["Python"],
    url: "https://github.com/Tanish-Desai/uber-ride-optimiser",
    icon: Globe,
    category: "tools",
  },
  {
    title: "Mutager",
    shortDesc: "Godot mutation game mechanic",
    description:
      "A Godot project implementing a mutation mechanic that applies temporary effects to a player — altered movement, visuals, or stat modifiers. Showcases modular gameplay effect design.",
    tech: ["Godot", "GDScript"],
    url: "https://github.com/Tanish-Desai/Mutager",
    icon: Zap,
    category: "games",
  },
  {
    title: "flapper",
    shortDesc: "Flappy Bird clone in Godot",
    description:
      "A concise 2D Flappy Bird clone demonstrating level design, player input mechanics, collision detection, and score tracking — game development fundamentals in Godot.",
    tech: ["Godot", "GDScript"],
    url: "https://github.com/Tanish-Desai/flapper",
    icon: Gamepad2,
    category: "games",
  },
  {
    title: "Flapper-Unity",
    shortDesc: "Flappy Bird in Unity",
    description:
      "A Unity reimplementation of Flappy Bird demonstrating the same mechanics with C# scripting and Unity engine components. Useful to compare Godot and Unity workflows.",
    tech: ["Unity", "C#"],
    url: "https://github.com/Tanish-Desai/Flapper-Unity",
    icon: Joystick,
    category: "games",
  },
  {
    title: "Dot-Knight",
    shortDesc: "Metroidvania platformer prototype",
    description:
      "A Godot-based metroidvania prototype featuring a knight character, exploring platforming, enemy and level design, and modular scene organization for action-platformer games.",
    tech: ["Godot", "GDScript"],
    url: "https://github.com/Tanish-Desai/Dot-Knight",
    icon: Sword,
    category: "games",
  },
  {
    title: "Meteor-Shower-mini",
    shortDesc: "Minimal survival meteor game",
    description:
      "A compact survival-style game where the player tries to survive as long as possible against meteor showers. Showcases spawn patterns and difficulty scaling.",
    tech: ["Godot", "GDScript"],
    url: "https://github.com/Tanish-Desai/Meteor-Shower-mini",
    icon: Flame,
    category: "games",
  },
  {
    title: "battery-notifier",
    shortDesc: "Battery threshold alert utility",
    description:
      "A tiny Python executable that monitors your laptop battery and sends an alert when it crosses a configured threshold. A small automation utility for battery management.",
    tech: ["Python"],
    url: "https://github.com/Tanish-Desai/battery-notifier",
    icon: Battery,
    category: "tools",
  },
  {
    title: "portfolio",
    shortDesc: "Personal developer portfolio site",
    description:
      "The source for my public-facing portfolio site — showcasing projects, links, and short case-studies. Built as a modern component-driven web app.",
    tech: ["TypeScript", "Next.js"],
    url: "https://github.com/Tanish-Desai/portfolio",
    icon: Home,
    category: "tools",
  },
];

/* ─── Page ──────────────────────────────────────────── */

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <AmbientBackground />
      <CursorGlow />
      <main className="relative min-h-screen p-6 md:p-12">
        {/* Header */}
        <div className="max-w-7xl mx-auto mb-10">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-6 group">
            <div className="p-3 rounded-2xl border border-white/[0.1] bg-white/[0.04] backdrop-blur-xl group-hover:border-white/[0.25] transition-colors">
              <ArrowLeft className="w-5 h-5 text-neutral-300" />
            </div>
            <span className="text-base text-neutral-300 group-hover:text-white font-semibold transition-colors font-code">
              cd ~
            </span>
          </Link>

          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white font-display">
            Projects
          </h1>
          <p className="text-lg text-neutral-300 mt-2 font-code">
            {"//"} a collection of things I&apos;ve built and experimented with
          </p>
        </div>

        {/* Category Filters */}
        <div className="max-w-7xl mx-auto mb-10 flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm sm:text-base font-code font-semibold transition-all duration-300 border cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-indigo-500/20 border-indigo-500/50 text-indigo-300 shadow-lg shadow-indigo-500/10"
                  : "bg-white/[0.04] border-white/[0.1] text-neutral-300 hover:border-white/[0.2] hover:text-white"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="max-w-7xl mx-auto">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] as const }}
                  className={project.span || "md:col-span-1"}
                >
                  <TiltCard className="h-full">
                    <ProjectCard project={project} />
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>
    </>
  );
}

/* ─── Project Card ──────────────────────────────────── */

function ProjectCard({ project }: { project: Project }) {
  const Icon = project.icon;
  const style = categoryStyles[project.category] || categoryStyles.tools;

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block group h-full"
    >
      <div
        className="glass-card h-full rounded-3xl border border-white/[0.1] bg-white/[0.03] backdrop-blur-xl overflow-hidden transition-all duration-300 hover:border-white/[0.25] hover:-translate-y-1 flex flex-col"
        style={{ "--card-glow": style.glow } as React.CSSProperties}
      >
        {/* Decorative gradient header */}
        <div className="h-28 relative overflow-hidden" style={{ background: style.gradient }}>
          <div className="absolute inset-0 dot-grid" />
          <Icon className="absolute bottom-3 right-4 w-14 h-14 text-white/[0.08]" />
          {/* Accent orb */}
          <div
            className="absolute -top-4 -left-4 w-28 h-28 rounded-full blur-[30px] opacity-50"
            style={{ background: style.glow }}
          />
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 flex-1 flex flex-col">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center border transition-colors shrink-0"
                style={{
                  borderColor: style.border,
                  background: `${style.glow}`,
                }}
              >
                <Icon className="w-5 h-5 text-white/90" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-white font-display group-hover:text-indigo-400 transition-colors leading-snug">
                {project.title}
              </h3>
            </div>
            <ArrowUpRight className="w-5 h-5 text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 ml-2 mt-1" />
          </div>

          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed flex-1 mt-2">
            {project.featured ? project.description : project.shortDesc}
          </p>

          <div className="flex flex-wrap gap-2 mt-5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-full bg-white/[0.08] border border-white/[0.1] text-xs sm:text-sm text-neutral-300 font-code font-medium group-hover:border-white/[0.2] transition-colors"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </a>
  );
}
