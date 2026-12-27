export const github = "https://github.com/Tanish-Desai";

export const projects = {
  pakshi: {
    name: "Pakshi",
    category: "Developer tools",
    repo: "pakshi",
    tech: "Python · Manim · FFmpeg",
    description: "I give Pakshi a Markdown note on quicksort and get a narrated animation of the pivots falling into place. It renders the scene with Manim and writes matching subtitles.",
  },
  esp32: {
    name: "ESP32 Load Balancer",
    category: "Embedded systems",
    repo: "Esp32LoadBal",
    tech: "ESP32 · C++ · Python",
    description: "I compared three ways to route requests on an ESP32. With evenly matched servers, round-robin kept up. When one server responded eight times more slowly, Q-learning pulled ahead.",
  },
  rag: {
    name: "Secure RAG Harness",
    category: "AI research",
    repo: "secure-rag-harness",
    tech: "Python · PostgreSQL · pgvector",
    description: "How much do retrieved documents influence a language model’s answer? I built a harness to test that question repeatedly across different retrieval settings.",
  },
  fan: {
    name: "Omen Fan Control",
    category: "Linux utilities",
    repo: "Omen-XD-Fan-Control",
    tech: "Python · Qt 6 · KDE Plasma",
    description: "My laptop’s stock fan curve bothered me. I built a KDE tray app to adjust the curve, monitor temperatures and take manual control when I need to.",
  },
  socket: {
    name: "AutoSocket",
    category: "Computer vision",
    repo: "Auto-Socket",
    tech: "OpenCV · MediaPipe · ESP32",
    description: "I connected a webcam to a power socket. MediaPipe tracks my hand, and an ESP32 switches the socket when it recognises a gesture.",
  },
  ascii: {
    name: "ASCII Cam",
    category: "Creative coding",
    repo: "ascii-cam",
    tech: "Python · OpenCV",
    description: "I turned my terminal into a viewfinder. Each webcam frame becomes a grid of characters, with pixel brightness deciding which character gets printed.",
  },
  compiler: {
    name: "Better Compiler",
    category: "Compilers",
    repo: "better-compiler",
    tech: "LLVM · Python",
    description: "I wanted to understand what happens inside a compiler. This project explores automatic program repair using the intermediate representation in LLVM’s optimisation pipeline.",
  },
};

export type ProjectId = keyof typeof projects;

export const featured = [
  {
    id: "esp32",
    caption: "Traffic routing on a $4 board",
    blurb: "I tested three routing strategies on a $4 board. Q-learning pulled ahead when one server lagged.",
  },
  {
    id: "pakshi",
    caption: "Study notes to narrated video",
    blurb: "I wanted to watch an algorithm run as I revised. Pakshi turns Markdown notes into narrated animations.",
  },
  {
    id: "fan",
    caption: "Custom fan curves for Linux",
    blurb: "My laptop’s fan curve bothered me, so I wrote a KDE tray app that lets me draw my own.",
  },
] as const satisfies readonly { id: ProjectId; caption: string; blurb: string }[];

export const otherProjects = [
  ["Load Balancer Simulator", "Load-Balancer-Algorithm-Simulator"],
  ["SQL Report Generator", "autoass"],
  ["Ride Optimiser", "uber-ride-optimiser"],
  ["Battery Notifier", "battery-notifier"],
  ["Portfolio", "portfolio"],
];
