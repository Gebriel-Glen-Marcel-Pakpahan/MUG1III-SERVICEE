import { Fan, Gauge, Shield, Thermometer } from "lucide-react";
import { BENEFITS, STEPS } from "@/lib/copy";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";

const ICONS = [Thermometer, Fan, Gauge, Shield] as const;

export function Benefits() {
  const { ref: railRef, shown: railIn } = useInView({ threshold: 0.25 });

  return (
    <section id="manfaat" className="scroll-mt-14 border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <Reveal>
          <SectionHead
            kicker="Repasta"
            title="Kenapa perlu ganti pasta"
            body="Pasta menghantar panas ke heatsink. Lama-lama mengering, panas tertahan, fan kerja keras."
          />
        </Reveal>

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((item, i) => {
            const Icon = ICONS[i] ?? Thermometer;
            const spin = i === 1;
            return (
              <li key={item.title}>
                <Reveal delay={i * 70} className="h-full">
                  <article className="surface-card h-full rounded-xl p-4 hover:-translate-y-1">
                    <span className="grid size-9 place-items-center rounded-md bg-elevated text-primary">
                      <Icon
                        className={cn("size-4", spin && "animate-spin-slow")}
                        strokeWidth={1.75}
                      />
                    </span>
                    <h3 className="mt-4 text-sm font-medium text-fg">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <div ref={railRef} className="relative mt-12">
          <div
            className={cn(
              "rail-line pointer-events-none absolute top-4 right-6 left-6 hidden h-px bg-border lg:block",
              railIn && "is-in",
            )}
            aria-hidden="true"
          />
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((step, i) => (
              <li key={step.n}>
                <Reveal delay={120 + i * 90}>
                  <p className="relative z-10 w-fit bg-bg pe-3 font-display text-3xl leading-none text-primary">
                    {step.n}
                  </p>
                  <h3 className="mt-3 text-sm font-medium text-fg">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {step.body}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
