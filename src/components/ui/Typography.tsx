import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const typographyVariants = cva("text-foreground", {
  variants: {
    variant: {
      display:
        "font-serif text-5xl md:text-6xl font-normal tracking-tight leading-[1.1]",
      h1: "font-serif text-4xl md:text-5xl font-normal tracking-tight leading-tight",
      h2: "font-serif text-3xl md:text-4xl font-normal tracking-tight leading-tight",
      h3: "font-sans text-2xl font-semibold tracking-tight leading-snug",
      h4: "font-sans text-xl font-semibold tracking-tight leading-snug",
      h5: "font-sans text-lg font-medium tracking-tight leading-snug",
      body: "font-sans text-base font-normal leading-relaxed",
      "body-lg": "font-sans text-lg font-normal leading-relaxed",
      lead: "font-sans text-lg md:text-xl font-normal text-muted leading-relaxed",
      caption: "font-sans text-sm font-normal text-muted leading-normal",
      label:
        "font-sans text-xs font-medium uppercase tracking-[0.08em] text-muted",
      mono: "font-mono text-sm font-normal leading-normal",
    },
    align: {
      left: "text-left",
      center: "text-center",
      right: "text-right",
    },
  },
  defaultVariants: {
    variant: "body",
    align: "left",
  },
});

type TypographyElement =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "p"
  | "span"
  | "div"
  | "label";

const defaultElementMap: Record<
  NonNullable<VariantProps<typeof typographyVariants>["variant"]>,
  TypographyElement
> = {
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  body: "p",
  "body-lg": "p",
  lead: "p",
  caption: "p",
  label: "span",
  mono: "span",
};

export interface TypographyProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof typographyVariants> {
  as?: TypographyElement;
}

const Typography = React.forwardRef<HTMLElement, TypographyProps>(
  ({ className, variant = "body", align, as, ...props }, ref) => {
    const Comp = as ?? defaultElementMap[variant ?? "body"];

    return React.createElement(Comp, {
      className: cn(typographyVariants({ variant, align, className })),
      ref,
      ...props,
    });
  },
);
Typography.displayName = "Typography";

export { Typography, typographyVariants };
