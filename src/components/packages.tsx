import { Check } from "lucide-react";
import { PACKAGES, type PackageId } from "@/lib/copy";
import { goToBooking } from "@/lib/booking-store";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { cn } from "@/lib/utils";

export function Packages() {
  return (
    <section id="paket" className="scroll-mt-14 border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <Reveal>
          <SectionHead
            kicker="Harga"
            title="Paket"
            body="Pilih sesuai kondisi. Kalau ragu, ambil Clean + Repasta."
          />
        </Reveal>

        <ul className="grid gap-3 lg:grid-cols-3 lg:gap-4">
          {PACKAGES.map((pkg, i) => {
            const featured = pkg.id === "combo";
            return (
              <li key={pkg.id}>
                <Reveal delay={i * 80} className="h-full">
                  <article
                    className={cn(
                      "surface-card flex h-full flex-col rounded-2xl p-5",
                      featured
                        ? "bg-elevated lg:-translate-y-1"
                        : "hover:-translate-y-1",
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base font-medium text-fg">
                        {pkg.name}
                      </h3>
                      {pkg.tag ? (
                        <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-fg">
                          {pkg.tag}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-4 font-display text-5xl leading-none text-fg">
                      <span className="mr-1 align-top text-base text-muted">
                        Rp
                      </span>
                      {pkg.priceLabel}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {pkg.blurb}
                    </p>
                    <ul className="mt-5 flex flex-1 flex-col gap-2">
                      {pkg.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-fg"
                        >
                          <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                            <Check className="size-2.5" strokeWidth={3} />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => goToBooking(pkg.id as PackageId)}
                      className={cn(
                        "mt-6 inline-flex h-11 items-center justify-center rounded-md text-sm font-medium transition-[opacity,background-color,transform] duration-quick ease-out active:scale-[0.96]",
                        featured
                          ? "bg-primary text-primary-fg hover:opacity-90"
                          : "text-fg shadow-border hover:bg-elevated",
                      )}
                    >
                      Booking paket ini
                    </button>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 text-xs text-subtle">
          Semua harga dalam Rupiah. Tidak ada garansi.
        </p>
      </div>
    </section>
  );
}
