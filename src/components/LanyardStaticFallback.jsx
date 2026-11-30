export default function LanyardStaticFallback() {
  return (
    <div
      className="w-full flex flex-col items-center justify-center select-none pointer-events-none py-4"
      aria-hidden="true"
    >
      {/* Lanyard Strap & Metal Clamp */}
      <div className="flex flex-col items-center">
        <div className="w-5 h-10 bg-gradient-to-b from-transparent via-zinc-800/90 to-zinc-900 border-x border-white/10" />
        <div className="w-7 h-2.5 rounded-sm bg-gradient-to-b from-zinc-300 to-zinc-500 shadow-md" />
        <div className="w-3.5 h-3.5 -mt-0.5 rounded-full border-2 border-zinc-300 bg-primary shadow-inner" />
      </div>

      {/* Monochrome Developer ID Card (mirrors 3D Lanyard badge design) */}
      <div className="relative -mt-1.5 w-[220px] sm:w-[248px] rounded-2xl bg-gradient-to-b from-[#09090c] via-[#0d0d12] to-[#070709] border border-white/15 p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.75),0_0_30px_rgba(37,99,235,0.08)]">
        {/* Punch Slot */}
        <div className="mx-auto mb-2.5 w-10 h-1.5 rounded-full bg-black border border-white/15" />

        {/* Inner Frame */}
        <div className="rounded-xl border border-white/10 p-3 space-y-3">
          {/* Header Row */}
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
            <span className="font-mono text-[9px] font-bold tracking-wider text-zinc-400">
              KIDIMAN.COM
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/15 font-mono text-[8px] font-bold text-zinc-200">
              <span className="w-1 h-1 rounded-full bg-white" />
              DEV // 2026
            </span>
          </div>

          {/* Center Monogram Box */}
          <div className="mx-auto w-20 h-20 rounded-xl bg-[#0e0e13] border border-white/20 flex flex-col items-center justify-center shadow-inner">
            <span className="text-2xl font-black tracking-tight text-white leading-none">
              YK.
            </span>
            <span className="mt-1 font-mono text-[8px] font-bold tracking-widest text-zinc-500">
              JUSTKIDI
            </span>
          </div>

          {/* Identity */}
          <div className="text-center space-y-0.5">
            <div className="text-xs font-black tracking-tight text-white">
              YİĞİT ARDA KIDIMAN
            </div>
            <div className="font-mono text-[8.5px] font-semibold text-zinc-400 tracking-wide">
              SOFTWARE &amp; EMBEDDED
            </div>
          </div>

          {/* Mini Tech Stack */}
          <div className="flex flex-wrap justify-center gap-1">
            {['C/C++', 'EMBEDDED', 'REACT', 'PYTHON'].map((tag) => (
              <span
                key={tag}
                className="px-1.5 py-0.5 rounded bg-white/[0.04] border border-white/15 font-mono text-[7.5px] font-bold text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Footer ID */}
          <div className="pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[8px] font-bold text-zinc-500">
            <span>ID // 001-YK</span>
            <span className="text-zinc-400">ANKARA, TR</span>
          </div>
        </div>
      </div>
    </div>
  );
}
