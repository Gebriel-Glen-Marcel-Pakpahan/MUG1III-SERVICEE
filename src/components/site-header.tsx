import { useEffect, useState } from "react";
import { BRAND } from "@/lib/copy";
import { Mark } from "@/components/mark";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#paket", id: "paket", label: "Paket" },
  { href: "#manfaat", id: "manfaat", label: "Manfaat" },
  { href: "#booking", id: "booking", label: "Booking" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["top", "paket", "manfaat", "booking"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0.1, 0.3, 0.6] },
    );
    for (const id of ids) {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-bg/80 backdrop-blur-md transition-[border-color,background-color] duration-fast ease-out",
        scrolled ? "border-border" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-4 px-5 sm:h-14 sm:px-8">
        <a href="#top" className="flex items-center gap-2 text-fg">
          <Mark className="size-6 text-primary sm:size-7" />
          <span className="font-display text-xl leading-none tracking-wide sm:text-2xl">
            {BRAND}
          </span>
        </a>
        <nav className="hidden items-center gap-1 text-sm md:flex">
          {LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-3 py-2 transition-colors duration-quick ease-out",
                  isActive ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute inset-x-3 -bottom-0.5 h-px origin-left bg-primary transition-transform duration-fast ease-smooth-out",
                    isActive ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </a>
            );
          })}
        </nav>
        <a
          href="#booking"
          className="inline-flex h-9 items-center rounded-sm bg-primary px-3.5 text-xs font-medium text-primary-fg transition-[opacity,transform] duration-quick ease-out hover:opacity-90 active:scale-[0.96] sm:text-sm"
        >
          Booking WA
        </a>
      </div>
    </header>
  );
}
