import * as React from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/utils/cn";

function Select({ className, children, ...props }: React.ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        data-slot="select"
        className={cn(
          "h-11 w-full appearance-none rounded-md border-2 border-border bg-card pl-3 pr-9 text-sm font-bold text-foreground shadow-brutal-sm outline-none transition-all focus-visible:-translate-x-0.5 focus-visible:-translate-y-0.5 focus-visible:shadow-brutal disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-foreground" />
    </div>
  );
}

export { Select };
