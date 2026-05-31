import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap font-cond font-bold uppercase tracking-widest text-sm transition-all disabled:pointer-events-none disabled:opacity-40 btn-toxic",
  {
    variants: {
      variant: {
        primary:
          "rounded-full bg-toxic-500 text-concrete-950 shadow-glow hover:bg-toxic-400 px-6 py-3",
        secondary:
          "rounded-full border-2 border-concrete-500 text-concrete-100 hover:border-toxic-500 hover:text-toxic-400 px-6 py-3",
        ghost:
          "rounded-full text-toxic-400 hover:text-toxic-300 px-5 py-3",
        outline:
          "rounded-tile border border-concrete-600 text-concrete-100 hover:border-toxic-500 hover:text-toxic-400 px-4 py-2",
        lime:
          "rounded-tile bg-toxic-500 text-concrete-950 hover:bg-toxic-400 px-4 py-2",
      },
      size: {
        default: "text-sm",
        sm: "text-xs px-4 py-2",
        lg: "text-base px-8 py-4",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? React.Fragment : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
