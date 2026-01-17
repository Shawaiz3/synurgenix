/**
 * Theme Utilities - Central Export
 * 
 * Provides easy access to all design tokens and utilities.
 * 
 * Usage:
 * import { COLORS, TYPOGRAPHY, updateCSSVariable } from '@/utils/theme'
 */

export {
  COLORS,
  TYPOGRAPHY,
  SPACING,
  SHADOWS,
  BORDER_RADIUS,
  TRANSITIONS,
  BREAKPOINTS,
  Z_INDEX,
  COMPONENT_TOKENS,
} from "./tokens";

export {
  generateCSSVariables,
  getCSSVariable,
  updateCSSVariable,
  updateCSSVariables,
  getCSSVariableValue,
  THEME_PRESETS,
  applyThemePreset,
  ColorUtils,
} from "./cssVariables";
