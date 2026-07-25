import { colorTokens } from "./colors";
import { typographyTokens } from "./typography";
import { spacingTokens } from "./spacing";

export { colorTokens, type ColorRole } from "./colors";
export { typographyTokens, type TypographySize } from "./typography";
export { spacingTokens } from "./spacing";

export const designTokens = {
  color: colorTokens,
  typography: typographyTokens,
  spacing: spacingTokens,
} as const;
