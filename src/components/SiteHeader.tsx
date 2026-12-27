"use client";

import { useEffect, useState } from "react";
import { pages, SlideLink as Link } from "./SlideLink";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
});

function ChennaiTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(clock.format(new Date()));
    update();
    const timer = setInterval(update, 10000);
    return () => clearInterval(timer);
  }, []);
  return <span className="mono">Chennai, IN <span>{time && " · " + time}</span></span>;
}

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="bar">
      <Link href="/" aria-label="Tanish Desai home" className="city">
        <svg viewBox="0 0 40 40" aria-hidden>
          <path fill="currentColor" d="M4 15h25v8a12 12 0 0 1-12 12h-1A12 12 0 0 1 4 23z"/>
          <g fill="none" strokeWidth="2.5" strokeLinecap="round">
            <path d="M28 18q9-2 8 4t-10 6M4 36h27" stroke="currentColor"/>
            <path d="M13 11c4-3-4-4 0-8m7 8c4-3-4-4 0-8" stroke="var(--accent)"/>
          </g>
        </svg>
        <ChennaiTime />
      </Link>
      <nav aria-label="Main">
        {pages.map(([title, href]) => (
          <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
            {href === "/arcade" && (
              <svg className="gamepad" viewBox="0 0 20 16" fill="currentColor" aria-hidden>
                <path fillRule="evenodd" d="M3 2h14v2h2v4h1v6h-4v-2h-2v-2H6v2H4v2H0V8h1V4h2zM5 4v2H3v1.5h2v2h1.5v-2h2V6h-2V4zM14 4v2h2V4zm-2 3v2h2V7z"/>
              </svg>
            )}
            {title}
            {pathname === href && <span className="location" aria-hidden />}
          </Link>
        ))}
      </nav>
      <a className="contact" href="mailto:tanish72005@gmail.com">Email me <ArrowUpRight aria-hidden /></a>
    </header>
  );
}
