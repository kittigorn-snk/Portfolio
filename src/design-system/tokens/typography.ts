/**
 * Typography scale — used by the Typography component variants.
 * Pairing: Instrument Serif (display) + Instrument Sans (UI/body).
 */
export const typographyTokens = {
  fontFamily: {
    sans: "var(--font-instrument-sans), ui-sans-serif, sans-serif",
    serif: "var(--font-instrument-serif), ui-serif, Georgia, serif",
    mono: "var(--font-geist-mono), ui-monospace, monospace",
  },
  fontSize: {
    xs: ["0.75rem", { lineHeight: "1.25rem", letterSpacing: "0.02em" }],
    sm: ["0.875rem", { lineHeight: "1.375rem", letterSpacing: "0.01em" }],
    base: ["1rem", { lineHeight: "1.625rem", letterSpacing: "0" }],
    lg: ["1.125rem", { lineHeight: "1.75rem", letterSpacing: "-0.01em" }],
    xl: ["1.25rem", { lineHeight: "1.875rem", letterSpacing: "-0.015em" }],
    "2xl": ["1.5rem", { lineHeight: "2rem", letterSpacing: "-0.02em" }],
    "3xl": ["1.875rem", { lineHeight: "2.375rem", letterSpacing: "-0.025em" }],
    "4xl": ["2.25rem", { lineHeight: "2.75rem", letterSpacing: "-0.03em" }],
    "5xl": ["3rem", { lineHeight: "3.25rem", letterSpacing: "-0.035em" }],
    "6xl": ["3.75rem", { lineHeight: "1.1", letterSpacing: "-0.04em" }],
  },
  fontWeight: {
    regular: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },
} as const;

export type TypographySize = keyof typeof typographyTokens.fontSize;
