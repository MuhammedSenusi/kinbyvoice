/** Decorative animated voice waveform. Heights are deterministic so server and client render the same. */
export function Waveform({
  bars = 32,
  className = "h-20",
  color = "bg-gold",
}: {
  bars?: number;
  className?: string;
  color?: string;
}) {
  return (
    <div className={`flex items-center gap-[3px] ${className}`} aria-hidden="true">
      {Array.from({ length: bars }, (_, i) => {
        const h = 25 + Math.round(Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.45)) * 75);
        return (
          <span
            key={i}
            className={`w-[3px] shrink-0 origin-center animate-wave rounded-full md:w-1 ${color}`}
            style={{
              height: `${h}%`,
              animationDelay: `${((i * 37) % 13) * -0.13}s`,
              animationDuration: `${1.1 + ((i * 53) % 7) * 0.12}s`,
            }}
          />
        );
      })}
    </div>
  );
}
