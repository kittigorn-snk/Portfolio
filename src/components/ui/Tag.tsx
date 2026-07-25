import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const tagVariants = cva(
  "inline-flex items-center font-sans text-xs font-medium tracking-wide",
  {
    variants: {
      variant: {
        default: "text-muted",
        accent: "text-accent",
        solid: "bg-accent-muted text-accent px-2 py-0.5 rounded-sm",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface TagProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof tagVariants> {}

const Tag = React.forwardRef<HTMLSpanElement, TagProps>(
  ({ className, variant, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(tagVariants({ variant, className }))}
        {...props}
      />
    );
  },
);
Tag.displayName = "Tag";

export { Tag, tagVariants };
