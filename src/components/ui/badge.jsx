import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full font-mono text-xs uppercase tracking-wider px-3 py-1",
  {
    variants: {
      variant: {
        live:    "bg-toxic-500/15 text-toxic-400 gap-1.5",
        outline: "border border-concrete-600 text-concrete-300",
        vip:     "bg-olive/20 text-olive",
        tile:    "rounded-tile bg-toxic-500 text-concrete-950 font-bold px-2.5 py-1",
        featured:"rounded-full bg-concrete-950/20 text-concrete-950 font-bold",
      },
    },
    defaultVariants: {
      variant: "outline",
    },
  }
);

function Badge({ className, variant, live, children, ...props }) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {variant === "live" && (
        <span className="h-1.5 w-1.5 rounded-full bg-toxic-400 shadow-glow-sm" />
      )}
      {children}
    </span>
  );
}

export { Badge, badgeVariants };
