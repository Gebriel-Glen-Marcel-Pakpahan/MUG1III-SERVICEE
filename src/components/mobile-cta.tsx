import { useEffect, useState } from "react";
import { PACKAGES } from "@/lib/copy";
import { useBookingStore } from "@/lib/booking-store";
import { cn } from "@/lib/utils";

export function MobileCta() {
  const packageId = useBookingStore((s) => s.packageId);
  const pkg = PACKAGES.find((p) => p.id === packageId) ?? PACKAGES[1];
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const node = document.getElementById("booking");
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { threshold: 0.18 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg/92 px-4 py-3 pr-20 backdrop-blur-md transition-transform duration-fast ease-smooth-out md:hidden pb-[max(0.75rem,env(safe-area-inset-bottom))]",
        hidden ? "translate-y-full" : "translate-y-0",
      )}
    >
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs text-muted">{pkg.name}</p>
          <p className="tabular-nums text-sm font-medium text-fg">
            Rp {pkg.priceLabel}
          </p>
        </div>
        <a
          href="#booking"
          className="inline-flex h-11 shrink-0 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-fg transition-[opacity,transform] duration-quick ease-out hover:opacity-90 active:scale-[0.96]"
        >
          Booking WA
        </a>
      </div>
    </div>
  );
}
