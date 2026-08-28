import { useEffect, useState } from "react";
import { Fan } from "lucide-react";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";

const FINS = [42, 68, 54, 88, 60, 78, 48, 94, 64, 76, 52, 84, 46, 72, 58, 90];

function useCount(target: number, active: boolean, duration = 900, delay = 0) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setValue(target);
      return;
    }

    let raf = 0;
    let start = 0;
    const wait = window.setTimeout(() => {
      start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - (1 - p) ** 3;
        setValue(Math.round(target * eased));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(wait);
      cancelAnimationFrame(raf);
    };
  }, [active, target, duration, delay]);

  return value;
}

export function TempPanel() {
  const { ref, inView } = useInView({ threshold: 0.35, rootMargin: "0px" });
  const before = useCount(94, inView, 700, 80);
  const after = useCount(61, inView, 1100, 280);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-2xl bg-surface p-5 shadow-border sm:p-6"
    >
      <div className="pointer-events-none absolute inset-0 fin-grid opacity-40" />
      <div className="relative flex items-center justify-between gap-3">
        <p className="kicker">Diagnostik suhu</p>
        <span className="inline-flex size-8 items-center justify-center rounded-md bg-elevated text-primary">
          <Fan className="size-4 animate-spin-slow" strokeWidth={1.75} />
        </span>
      </div>

      <div className="relative mt-5 grid grid-cols-2 gap-4">
        <TempStat
          label="Sebelum"
          value={before}
          fill={94}
          tone="hot"
          active={inView}
        />
        <TempStat
          label="Sesudah"
          value={after}
          fill={61}
          tone="cool"
          active={inView}
        />
      </div>

      <div
        className="relative mt-6 flex h-24 items-end gap-1 sm:h-28"
        aria-hidden="true"
      >
        {FINS.map((h, i) => (
          <div
            key={i}
            className="fin-bar flex-1 rounded-sm bg-primary/70"
            style={{
              height: `${h}%`,
              animationDelay: `${i * 90}ms`,
              opacity: 0.35 + (h / 100) * 0.65,
            }}
          />
        ))}
      </div>

      <p className="relative mt-4 text-xs leading-relaxed text-muted">
        Debu dan pasta kering menahan panas. Setelah clean + repasta, suhu
        turun dan fan tidak perlu kerja keras.
      </p>
    </div>
  );
}

function TempStat({
  label,
  value,
  fill,
  tone,
  active,
}: {
  label: string;
  value: number;
  fill: number;
  tone: "hot" | "cool";
  active: boolean;
}) {
  return (
    <div>
      <p className="text-xs font-medium text-subtle">{label}</p>
      <p
        className={cn(
          "mt-1 font-display text-4xl leading-none tabular-nums sm:text-5xl",
          tone === "hot" ? "text-warn" : "text-primary",
        )}
      >
        {value}
        <span className="ml-0.5 text-lg text-muted">°C</span>
      </p>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-elevated">
        <div
          className={cn(
            "temp-fill h-full rounded-full",
            tone === "hot" ? "bg-warn" : "bg-primary",
            active && "is-in",
          )}
          style={{ width: `${fill}%` }}
        />
      </div>
    </div>
  );
}
