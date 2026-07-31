"use client";

export function AmbientBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Deep dark base */}
      <div className="absolute inset-0 bg-[#050510]" />

      {/* Mesh gradient layer */}
      <div
        className="absolute inset-0 opacity-80"
        style={{
          background: [
            "radial-gradient(ellipse 80% 50% at 20% 40%, rgba(25, 0, 60, 0.7) 0%, transparent 50%)",
            "radial-gradient(ellipse 60% 80% at 80% 20%, rgba(0, 20, 70, 0.5) 0%, transparent 50%)",
            "radial-gradient(ellipse 70% 60% at 60% 80%, rgba(0, 50, 50, 0.4) 0%, transparent 50%)",
          ].join(", "),
        }}
      />

      {/* Floating orbs */}
      <div className="absolute top-[20%] left-[15%] w-[500px] h-[500px] rounded-full bg-indigo-600/[0.07] blur-[120px] animate-float-1" />
      <div className="absolute top-[60%] right-[10%] w-[400px] h-[400px] rounded-full bg-violet-500/[0.05] blur-[100px] animate-float-2" />
      <div className="absolute top-[40%] left-[50%] w-[350px] h-[350px] rounded-full bg-cyan-500/[0.04] blur-[90px] animate-float-3" />

      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
        }}
      />
    </div>
  );
}
