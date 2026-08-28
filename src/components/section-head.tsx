import { cn } from "@/lib/utils";

export function SectionHead({
  kicker,
  title,
  body,
  className,
}: {
  kicker: string;
  title: string;
  body: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div>
        <p className="kicker">{kicker}</p>
        <h2 className="mt-2 font-display text-4xl leading-none text-fg sm:text-5xl">
          {title}
        </h2>
      </div>
      <p className="max-w-md text-sm leading-relaxed text-muted">{body}</p>
    </div>
  );
}
