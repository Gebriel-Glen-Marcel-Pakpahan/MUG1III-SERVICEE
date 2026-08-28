import { createFileRoute } from "@tanstack/react-router";
import { Benefits } from "@/components/benefits";
import { Booking } from "@/components/booking";
import { FinStrip } from "@/components/fin-strip";
import { Hero } from "@/components/hero";
import { MobileCta } from "@/components/mobile-cta";
import { Packages } from "@/components/packages";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div className="relative min-h-dvh bg-bg text-fg">
      <div className="page-grain" aria-hidden="true" />
      <SiteHeader />
      <main>
        <Hero />
        <FinStrip />
        <Packages />
        <Benefits />
        <Booking />
      </main>
      <SiteFooter />
      <MobileCta />
    </div>
  );
}
