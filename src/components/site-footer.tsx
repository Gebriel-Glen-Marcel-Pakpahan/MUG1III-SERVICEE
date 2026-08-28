import { BRAND, DISCLAIMER, WHATSAPP_DISPLAY } from "@/lib/copy";
import { Mark } from "@/components/mark";

export function SiteFooter() {
  return (
    <footer className="bg-surface pb-24 md:pb-0">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <Mark className="size-6 text-primary" />
              <span className="font-display text-2xl leading-none tracking-wide">
                {BRAND}
              </span>
            </div>
            <p className="mt-3 text-sm text-muted">
              WhatsApp {WHATSAPP_DISPLAY}
            </p>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            {DISCLAIMER}
          </p>
        </div>
        <div className="flex flex-col gap-2 border-t border-border pt-5 text-xs text-subtle sm:flex-row sm:justify-between">
          <p>Cleaning + repasta laptop</p>
          <p>Deep clean 75k · Combo 130k · Gaming 150k</p>
        </div>
      </div>
    </footer>
  );
}
