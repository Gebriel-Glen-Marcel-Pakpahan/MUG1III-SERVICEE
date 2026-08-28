import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, shown } = useInView();
  const style = delay
    ? ({ transitionDelay: `${delay}ms` } as CSSProperties)
    : undefined;

  return (
    <div
      ref={ref}
      className={cn("reveal", shown && "is-in", className)}
      style={style}
    >
      {children}
    </div>
  );
}
