export function BackgroundOrbs() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Fuchsia orb — top-left */}
      <div className="absolute -top-40 -left-40 h-[480px] w-[480px] rounded-full bg-fuchsia-500/25 blur-[120px]" />

      {/* Blue orb — right side, middle */}
      <div className="absolute top-1/4 -right-40 h-[520px] w-[520px] rounded-full bg-blue-500/20 blur-[140px]" />

      {/* Purple orb — bottom-center */}
      <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-purple-500/15 blur-[120px]" />

      {/* Faint dot grid texture */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* Vertical fade so orbs blend into the page bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background" />
    </div>
  );
}
