import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export function ExternalLink({ href, children, className, label }: {
  href: string;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <a href={href} className={className} aria-label={label} target="_blank" rel="noopener noreferrer">
      {children} <ArrowUpRight aria-hidden />
    </a>
  );
}

export function StepButtons({ item, onStep }: { item: string; onStep: (offset: number) => void }) {
  return (
    <div className="steps">
      <button aria-label={"Previous " + item} onClick={() => onStep(-1)}><ArrowLeft aria-hidden /></button>
      <button aria-label={"Next " + item} onClick={() => onStep(1)}><ArrowRight aria-hidden /></button>
    </div>
  );
}

export function countLabel(i: number, total: number) {
  return String(i + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0");
}
