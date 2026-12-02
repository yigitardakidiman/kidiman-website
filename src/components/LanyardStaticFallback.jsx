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

      {/* Light ID badge with sticker-cut portrait (mirrors the 3D Lanyard front face) */}
      <div className="relative -mt-1.5 w-[220px] sm:w-[248px] aspect-[1024/1440] rounded-2xl overflow-hidden bg-gradient-to-b from-[#f2f2f0] to-[#e4e4e1] shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
        {/* Punch Slot */}
        <div className="absolute top-[4.5%] left-1/2 -translate-x-1/2 w-12 h-2 rounded-full bg-[#0a0a0c]" />

        <span className="absolute top-[5%] left-[6%] text-[34px] sm:text-[38px] font-black leading-none tracking-tight text-black/[0.08]">
          YK.
        </span>
        <span className="absolute top-[8.5%] right-[6%] font-mono text-[9px] sm:text-[10px] font-semibold text-black/50">
          kidiman.com
        </span>

        <img
          src="/img/lanyard-photo.webp"
          alt=""
          width="1100"
          height="1237"
          decoding="async"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[102%] max-w-none h-auto [filter:drop-shadow(0_0_3px_#fff)_drop-shadow(0_0_2px_#fff)_drop-shadow(0_4px_10px_rgba(0,0,0,0.2))]"
        />
      </div>
    </div>
  );
}
