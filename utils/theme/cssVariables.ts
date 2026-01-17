/**
 * CSS Custom Properties Configuration
 * Automatically generated from tokens for use in CSS and Tailwind
 * 
 * Usage:
 * - In CSS: var(--color-primary-dark)
 * - In Tailwind: via tailwind.config.ts extension
 * - Dynamically updateable through JavaScript
 */

import { COLORS, TYPOGRAPHY, SPACING, SHADOWS, BORDER_RADIUS, TRANSITIONS, Z_INDEX } from "./tokens";

/**
 * Generate CSS custom properties string from tokens
 * Useful for injecting into document root or creating global styles
 */
export const generateCSSVariables = (): string => {
  const variables: Record<string, string> = {};

  // Colors
  Object.entries(COLORS).forEach(([category, values]) => {
    if (typeof values === "object") {
      Object.entries(values).forEach(([key, value]) => {
        variables[`--color-${category}-${key}`] = value;
      });
    }
  });

  // Typography
  variables["--font-display"] = TYPOGRAPHY.fonts.display;
  variables["--font-body"] = TYPOGRAPHY.fonts.body;
  variables["--font-code"] = TYPOGRAPHY.fonts.code;

  // Spacing
  Object.entries(SPACING).forEach(([key, value]) => {
    variables[`--spacing-${key}`] = value;
  });

  // Shadows
  Object.entries(SHADOWS).forEach(([key, value]) => {
    variables[`--shadow-${key}`] = value;
  });

  // Border Radius
  Object.entries(BORDER_RADIUS).forEach(([key, value]) => {
    variables[`--radius-${key}`] = value;
  });

  // Transitions
  variables["--transition-fast"] = TRANSITIONS.duration.fast;
  variables["--transition-base"] = TRANSITIONS.duration.base;
  variables["--transition-normal"] = TRANSITIONS.duration.normal;
  variables["--transition-slow"] = TRANSITIONS.duration.slow;

  // Convert to CSS string
  return Object.entries(variables)
    .map(([key, value]) => `${key}: ${value};`)
    .join("\n  ");
};

/**
 * Get a CSS custom property value
 * @param propertyName - The name of the CSS variable (without --)
 * @returns The CSS custom property string
 * @example getCSSVariable('color-primary-dark') returns 'var(--color-primary-dark)'
 */
export const getCSSVariable = (propertyName: string): string => {
  return `var(--${propertyName})`;
};

/**
 * Update CSS custom property at runtime
 * Useful for dynamic theming, dark mode, or user preferences
 * @param propertyName - The name of the CSS variable (without --)
 * @param value - The new value for the property
 * @example updateCSSVariable('color-primary-dark', '#1A5FC7')
 */
export const updateCSSVariable = (propertyName: string, value: string): void => {
  if (typeof document !== "undefined") {
    document.documentElement.style.setProperty(`--${propertyName}`, value);
  }
};

/**
 * Update multiple CSS custom properties at once
 * @param properties - Object with property names and values
 * @example updateCSSVariables({ 'color-primary-dark': '#1A5FC7', 'color-primary-light': '#3B82F6' })
 */
export const updateCSSVariables = (
  properties: Record<string, string>
): void => {
  if (typeof document !== "undefined") {
    Object.entries(properties).forEach(([key, value]) => {
      updateCSSVariable(key, value);
    });
  }
};

/**
 * Get current CSS custom property value from computed styles
 * @param propertyName - The name of the CSS variable (without --)
 * @returns The actual value of the CSS custom property
 */
export const getCSSVariableValue = (propertyName: string): string => {
  if (typeof window !== "undefined") {
    return getComputedStyle(document.documentElement).getPropertyValue(
      `--${propertyName}`
    );
  }
  return "";
};

/**
 * Theme presets for quick switching
 * Add or customize these presets as needed
 */
export const THEME_PRESETS = {
  // Professional Blue (Default)
  professional: {
    "color-primary-dark": COLORS.primary.dark,
    "color-primary-light": COLORS.primary.light,
    "color-primary-accent": COLORS.primary.accent,
  },

  // Modern Dark
  modern: {
    "color-primary-dark": "#1E293B",
    "color-primary-light": "#334155",
    "color-primary-accent": "#0EA5E9",
  },

  // Tech Teal
  techTeal: {
    "color-primary-dark": "#0F766E",
    "color-primary-light": "#14B8A6",
    "color-primary-accent": "#67E8F9",
  },

  // Corporate Red
  corporate: {
    "color-primary-dark": "#7C2D12",
    "color-primary-light": "#C2410C",
    "color-primary-accent": "#FB923C",
  },
};

/**
 * Apply a theme preset
 * @param presetName - The name of the preset to apply
 * @example applyThemePreset('modern')
 */
export const applyThemePreset = (presetName: keyof typeof THEME_PRESETS): void => {
  const preset = THEME_PRESETS[presetName];
  if (preset) {
    updateCSSVariables(preset);
  }
};

/**
 * Color conversion utilities for dynamic color manipulation
 */
export const ColorUtils = {
  /**
   * Convert hex to RGB
   * @example hexToRgb('#0A3C87') returns { r: 10, g: 60, b: 135 }
   */
  hexToRgb: (hex: string): { r: number; g: number; b: number } | null => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : null;
  },

  /**
   * Convert RGB to hex
   * @example rgbToHex(10, 60, 135) returns '#0A3C87'
   */
  rgbToHex: (r: number, g: number, b: number): string => {
    return (
      "#" +
      [r, g, b]
        .map((x) => {
          const hex = x.toString(16);
          return hex.length === 1 ? "0" + hex : hex;
        })
        .join("")
        .toUpperCase()
    );
  },

  /**
   * Lighten a color by a percentage
   * @example lightenColor('#0A3C87', 20) returns lighter version
   */
  lightenColor: (hex: string, percent: number): string => {
    const rgb = ColorUtils.hexToRgb(hex);
    if (!rgb) return hex;
    return ColorUtils.rgbToHex(
      Math.min(255, rgb.r + (255 - rgb.r) * (percent / 100)),
      Math.min(255, rgb.g + (255 - rgb.g) * (percent / 100)),
      Math.min(255, rgb.b + (255 - rgb.b) * (percent / 100))
    );
  },

  /**
   * Darken a color by a percentage
   * @example darkenColor('#0A3C87', 20) returns darker version
   */
  darkenColor: (hex: string, percent: number): string => {
    const rgb = ColorUtils.hexToRgb(hex);
    if (!rgb) return hex;
    return ColorUtils.rgbToHex(
      Math.max(0, rgb.r - rgb.r * (percent / 100)),
      Math.max(0, rgb.g - rgb.g * (percent / 100)),
      Math.max(0, rgb.b - rgb.b * (percent / 100))
    );
  },

  /**
   * Add opacity/alpha to a hex color
   * @example hexToRgba('#0A3C87', 0.5) returns 'rgba(10, 60, 135, 0.5)'
   */
  hexToRgba: (hex: string, alpha: number): string => {
    const rgb = ColorUtils.hexToRgb(hex);
    if (!rgb) return hex;
    return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
  },
};
