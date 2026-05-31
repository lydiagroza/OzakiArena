import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "w-full rounded-tile border border-concrete-600 bg-concrete-950 px-4 py-3 font-sans text-concrete-100 outline-none transition placeholder:text-concrete-400 focus:border-toxic-500 focus:shadow-glow-sm",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
