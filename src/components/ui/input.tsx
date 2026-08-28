import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

function Input({ className, type = "text", ...props }: ComponentProps<"input">) {
  return (
    <input
      type={type}
      suppressHydrationWarning
      className={cn(
        "h-11 w-full rounded-md bg-bg px-3 text-sm text-fg shadow-border outline-none transition-[box-shadow,background-color] duration-quick ease-out placeholder:text-subtle focus:shadow-[0_0_0_1px_var(--color-primary),0_0_0_4px_color-mix(in_oklab,var(--color-primary)_28%,transparent)] disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
