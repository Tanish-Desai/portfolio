"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import "./stack-reels.css";

const reels = [
  {
    label: "Languages",
    icons: [
      ["python", "Python"], ["typescript", "TypeScript"], ["c", "C"], ["java", "Java"],
      ["javascript", "JavaScript"], ["csharp", "C#"], ["html5", "HTML"], ["cplusplus", "C++"],
    ],
  },
  {
    label: "Tools and platforms",
    icons: [
      ["docker", "Docker"], ["git", "Git"], ["godot", "Godot"], ["bash", "Bash"],
      ["arduino", "Arduino"], ["unity", "Unity"], ["npm", "npm"], ["linux", "Linux"],
    ],
  },
  {
    label: "Libraries, frameworks and databases",
    icons: [
      ["react", "React"], ["postgresql", "PostgreSQL"], ["fastapi", "FastAPI"], ["pandas", "pandas"],
      ["qt", "Qt"], ["nextjs", "Next.js"], ["tailwindcss", "Tailwind CSS"], ["opencv", "OpenCV"],
    ],
  },
];

function Reel({ reel, direction }: { reel: typeof reels[number]; direction: number }) {
  const container = useRef<HTMLDivElement>(null);
  const rotor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = container.current!;
    const wheel = rotor.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const step = 360 / reel.icons.length;
    let position = 0;
    let target = 0;
    let frame = 0;
    let previous = 0;
    let hovered = false;
    let visible = false;
    let focused = false;
    let pointer: number | null = null;
    let lastY = 0;
    let resumeTimer: number | undefined;

    function paint() {
      wheel.style.setProperty("--angle", (position * step) % 360 + "deg");
    }

    function automatic() {
      return !reduced.matches && !hovered && !focused && pointer === null && !resumeTimer;
    }

    function tick(time: number) {
      const dt = Math.min(time - previous, 60);
      previous = time;
      if (target !== position) {
        // Accumulate wheel deltas and ease toward them at any refresh rate.
        position += (target - position) * (1 - Math.exp(-dt / 88));
        if (Math.abs(target - position) < .001) position = target;
      } else if (automatic()) {
        position += direction * dt / 2350;
        target = position;
      }
      paint();
      frame = automatic() || target !== position ? requestAnimationFrame(tick) : 0;
    }

    function sync() {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = performance.now();
      if (reduced.matches) {
        position = target;
        paint();
      } else if (visible && (automatic() || target !== position)) {
        frame = requestAnimationFrame(tick);
      }
    }

    function enter(event: PointerEvent) {
      if (event.pointerType !== "touch") hovered = true;
      sync();
    }

    function leave() {
      hovered = false;
      sync();
    }

    function focus() {
      focused = element.matches(":focus-visible");
      sync();
    }

    function blur() {
      focused = false;
      sync();
    }

    function scroll(event: WheelEvent) {
      if (event.ctrlKey || !event.deltaY) return;
      event.preventDefault();
      const pixels = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1;
      target += event.deltaY * pixels / element.clientHeight * 2;
      if (!frame) sync();
    }

    function down(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0) return;
      element.setPointerCapture(event.pointerId);
      pointer = event.pointerId;
      target = position;
      lastY = event.clientY;
      sync();
    }

    function move(event: PointerEvent) {
      if (event.pointerId !== pointer) return;
      position += (lastY - event.clientY) * 3 / element.clientHeight;
      target = position;
      lastY = event.clientY;
      paint();
    }

    function release(event: PointerEvent) {
      if (pointer !== event.pointerId) return;
      pointer = null;
      if (event.pointerType === "touch") {
        window.clearTimeout(resumeTimer);
        resumeTimer = window.setTimeout(() => {
          resumeTimer = undefined;
          sync();
        }, 1500);
      }
      sync();
    }

    function key(event: KeyboardEvent) {
      if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
      event.preventDefault();
      focused = true;
      target = Math.round(target) + (event.key === "ArrowUp" ? 1 : -1);
      sync();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const controller = new AbortController();
    const options = { signal: controller.signal };
    observer.observe(element);
    reduced.addEventListener("change", sync, options);
    element.addEventListener("wheel", scroll, { ...options, passive: false });
    element.addEventListener("pointerenter", enter, options);
    element.addEventListener("pointerleave", leave, options);
    element.addEventListener("pointerdown", down, options);
    element.addEventListener("pointermove", move, options);
    element.addEventListener("lostpointercapture", release, options);
    element.addEventListener("keydown", key, options);
    element.addEventListener("focus", focus, options);
    element.addEventListener("blur", blur, options);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(resumeTimer);
      observer.disconnect();
      controller.abort();
    };
  }, [direction, reel]);

  return (
    <div className="reel" ref={container} tabIndex={0} role="group"
      aria-label={reel.label + ". Scroll or use the up and down arrow keys."}>
      <div className="rotor" ref={rotor}>
        {reel.icons.map(([file, name], index) => (
          <div key={file} className="slot" style={{ "--face": index * 360 / reel.icons.length + "deg" } as CSSProperties}>
            <Image src={"/stack/" + file + ".svg"} alt={name} title={name} width={40} height={40}
              unoptimized draggable={false} loading="eager" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function StackReels() {
  return (
    <aside className="stack-window" aria-label="My tech stack">
      {reels.map((reel, i) => <Reel key={reel.label} reel={reel} direction={i % 2 ? -1 : 1} />)}
    </aside>
  );
}
