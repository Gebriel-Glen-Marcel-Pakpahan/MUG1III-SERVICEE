import { cn } from "@/lib/utils";

export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn(className)}
      aria-hidden="true"
      fill="currentColor"
    >
      <rect className="mark-fin" x="3" y="12" width="5" height="16" rx="0.6" />
      <rect
        className="mark-fin"
        x="10"
        y="4"
        width="5"
        height="24"
        rx="0.6"
        opacity="0.72"
        style={{ animationDelay: "180ms" }}
      />
      <rect
        className="mark-fin"
        x="17"
        y="8"
        width="5"
        height="20"
        rx="0.6"
        style={{ animationDelay: "360ms" }}
      />
      <rect
        className="mark-fin"
        x="24"
        y="14"
        width="5"
        height="14"
        rx="0.6"
        opacity="0.42"
        style={{ animationDelay: "540ms" }}
      />
    </svg>
  );
}
