import { cn } from "@/lib/utils";
import { type ReactNode, type CSSProperties } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  /** CSS color value for the hover glow shadow */
  glowColor?: string;
}

export function GlassCard({ children, className, glowColor }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass-card rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl p-6",
        "hover:border-white/[0.15] hover:bg-white/[0.05]",
        className
      )}
      style={
        glowColor
          ? ({ "--card-glow": glowColor } as CSSProperties)
          : undefined
      }
    >
      {children}
    </div>
  );
}
