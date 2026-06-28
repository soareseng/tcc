import { Zap } from "lucide-react";

import { cn } from "@/utils/cn";

function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span className="flex size-9 items-center justify-center rounded-md border-2 border-border bg-brand-violet text-white shadow-brutal-sm">
        <Zap className="size-5" fill="currentColor" />
      </span>
      <span className="font-heading text-xl font-bold tracking-tight">
        Lexi<span className="text-brand-violet">Flow</span>
      </span>
    </div>
  );
}

export { Logo };
