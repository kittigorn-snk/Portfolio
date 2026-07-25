/**
 * Color tokens — single source of truth for semantic color roles.
 * CSS custom properties in globals.css mirror these values for Tailwind.
 */
export const colorTokens = {
  light: {
    background: "#FFFFFF",
    foreground: "#121212",
    muted: "#6A6A6A",
    mutedForeground: "#8A8A8A",
    surface: "#F4F4F2",
    surfaceElevated: "#FFFFFF",
    border: "#E4E4E1",
    borderStrong: "#C8C8C4",
    accent: "#1A4D3E",
    accentForeground: "#F7F7F5",
    accentMuted: "#E8F0ED",
    ring: "#1A4D3E",
    destructive: "#B42318",
    destructiveForeground: "#FFFFFF",
  },
  dark: {
    background: "#0E0E0E",
    foreground: "#F2F2F0",
    muted: "#9A9A96",
    mutedForeground: "#7A7A76",
    surface: "#1A1A1A",
    surfaceElevated: "#222222",
    border: "#2E2E2E",
    borderStrong: "#454545",
    accent: "#8FBFAB",
    accentForeground: "#0E0E0E",
    accentMuted: "#1A2E27",
    ring: "#8FBFAB",
    destructive: "#F04438",
    destructiveForeground: "#FFFFFF",
  },
} as const;

export type ColorRole = keyof typeof colorTokens.light;
