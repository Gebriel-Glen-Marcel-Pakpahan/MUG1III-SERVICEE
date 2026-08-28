const HEIGHTS = Array.from({ length: 64 }, (_, i) => {
  const wave = 38 + Math.sin(i * 0.38) * 30 + Math.sin(i * 1.15) * 14;
  return Math.round(wave);
});

export function FinStrip() {
  return (
    <div
      className="h-10 overflow-hidden border-b border-border bg-bg"
      aria-hidden="true"
    >
      <div className="flex h-full items-end gap-px px-px">
        {HEIGHTS.map((h, i) => (
          <div
            key={i}
            className="fin-bar min-w-0 flex-1 rounded-t-sm bg-primary/45"
            style={{
              height: `${h}%`,
              animationDelay: `${(i % 16) * 80}ms`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
