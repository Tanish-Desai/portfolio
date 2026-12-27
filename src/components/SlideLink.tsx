"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useLayoutEffect, useRef, type ComponentProps, type ReactNode } from "react";

export const pages = [
  ["Projects", "/projects"],
  ["Home", "/"],
  ["Arcade", "/arcade"],
] as const;

function direction(from: string, to: string) {
  const position = (url: string) => pages.findIndex(([, path]) => url === path);
  return Math.sign(position(to) - position(from));
}

const Navigation = createContext<(() => void) | null>(null);

export function PageTransitions({ children }: { children: ReactNode }) {
  const path = usePathname();
  const previous = useRef(path);
  const outgoing = useRef<HTMLElement | null>(null);

  function capture() {
    const main = document.getElementById("main");
    if (!main || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Only the departing image is inert. Keep the header and incoming page live.
    const bounds = main.getBoundingClientRect();
    const copy = main.cloneNode(true) as HTMLElement;
    copy.removeAttribute("id");
    copy.querySelectorAll("[id]").forEach(el => el.removeAttribute("id"));
    copy.inert = true;
    copy.classList.add("outgoing");
    Object.assign(copy.style, {
      left: bounds.left + "px", top: bounds.top + "px", width: bounds.width + "px",
    });
    outgoing.current = copy;
  }

  useLayoutEffect(() => {
    const sign = direction(previous.current, path);
    previous.current = path;
    const copy = outgoing.current;
    outgoing.current = null;
    const main = document.getElementById("main");
    if (!sign || !main || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timing = { duration: 400, easing: "cubic-bezier(.25,.8,.24,1)" };
    let exit: Animation | undefined;
    if (copy) {
      document.body.append(copy);
      exit = copy.animate([
        { transform: "none" },
        { transform: `translateX(${-sign * 100}vw)`, opacity: 0 },
      ], timing);
      exit.onfinish = () => copy.remove();
    }
    const enter = main.animate([
      { transform: `translateX(${sign * 100}vw)` },
      { transform: "none" },
    ], timing);
    return () => {
      enter.cancel();
      exit?.cancel();
      copy?.remove();
    };
  }, [path]);

  return <Navigation.Provider value={capture}>{children}</Navigation.Provider>;
}

export function SlideLink(props: ComponentProps<typeof Link>) {
  const capture = useContext(Navigation);
  const path = usePathname();
  return <Link {...props} onNavigate={() => {
    if (path !== props.href) capture?.();
  }} />;
}
