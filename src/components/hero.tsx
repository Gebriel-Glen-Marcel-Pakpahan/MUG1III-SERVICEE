import { ArrowDownRight } from "lucide-react";
import { BRAND, PACKAGES } from "@/lib/copy";
import { TempPanel } from "@/components/temp-panel";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 hero-wash" />
      <div className="pointer-events-none absolute inset-0 fin-grid opacity-70" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12 lg:py-16">
        <div className="flex flex-col gap-5">
          <p className="stagger-in kicker sm:whitespace-nowrap">
            Jasa cleaning + repasta laptop
          </p>
          <div className="stagger-in">
            <h1 className="font-display text-6xl leading-display text-fg sm:text-7xl lg:text-8xl">
              {BRAND}
            </h1>
            <p className="mt-3 max-w-xl font-display text-3xl leading-none text-fg sm:text-4xl lg:text-5xl">
              Laptop panas bukan nasib.
            </p>
          </div>
          <p className="stagger-in max-w-lg text-sm leading-relaxed text-muted sm:text-base">
            Interior dibongkar, debu fan dan heatsink dibersihkan, thermal
            paste diganti. Harga jelas. Tanpa garansi.
          </p>
          <div className="stagger-in flex flex-col gap-2.5 sm:flex-row">
            <a
              href="#booking"
              className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-fg transition-[opacity,transform] duration-quick ease-out hover:opacity-90 active:scale-[0.96]"
            >
              Booking via WhatsApp
            </a>
            <a
              href="#paket"
              className="inline-flex h-12 items-center justify-center gap-1.5 rounded-md px-5 text-sm font-medium text-fg shadow-border transition-[background-color,transform] duration-quick ease-out hover:bg-elevated active:scale-[0.96]"
            >
              Lihat paket
              <ArrowDownRight className="size-4" strokeWidth={1.75} />
            </a>
          </div>
          <ul className="stagger-in flex flex-wrap gap-2">
            {PACKAGES.map((pkg) => (
              <li
                key={pkg.id}
                className="rounded-full bg-elevated px-3 py-1 text-xs tabular-nums text-muted shadow-border"
              >
                {pkg.name}
                <span className="ml-1.5 text-fg">{pkg.priceLabel}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="stagger-in">
          <TempPanel />
        </div>
      </div>
    </section>
  );
}
