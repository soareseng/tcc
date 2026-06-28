import * as React from "react";

import { cn } from "@/utils/cn";

function Badge({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex w-fit items-center gap-1.5 rounded-md border-2 border-border bg-secondary px-3 py-1 text-sm font-bold text-secondary-foreground shadow-brutal-sm [&_svg]:size-4",
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
