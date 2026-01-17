/**
 * Design System Color & Typography Tokens
 * Synurgenix - Professional IT Services
 * 
 * This is the single source of truth for all design tokens.
 * Update colors, typography, and spacing here to reflect across the entire application.
 * All values are stored as CSS custom properties for dynamic theming.
 */

// ============================================================================
// COLOR PALETTE - Primary Brand Colors
// ============================================================================
export const COLORS = {
  // Primary Brand Colors
  primary: {
    dark: "#0A3C87",      // Deep Blue - Used for buttons, navigation highlights
    light: "#1A5FC7",     // Lighter Blue - Used for hover states, secondary highlights
    accent: "#FF8157",    // Warm Orange - Used for accents and highlights in service names
  },

  // Neutral Colors
  neutral: {
    white: "#FFFFFF",     // White - Primary background and text color
    black: "#000000",     // Black - Used sparingly
    gray50: "#F9FAFB",    // Light gray - Background variations
    gray100: "#F3F4F6",   // Light gray
    gray200: "#E5E7EB",   // Light gray - Borders
    gray300: "#D1D5DB",   // Medium-light gray
    gray600: "#4B5563",   // Medium gray - Secondary text
    gray700: "#374151",   // Dark gray - Primary text
  },

  // Semantic Colors
  semantic: {
    success: "#10B981",   // Green - Success states
    warning: "#F59E0B",   // Amber - Warning states
    error: "#EF4444",     // Red - Error states
    info: "#3B82F6",      // Blue - Information states
  },
} as const;

// ============================================================================
// TYPOGRAPHY - Font Families and Sizing
// ============================================================================
export const TYPOGRAPHY = {
  // Font Families
  fonts: {
    display: '"Anton", sans-serif',        // Bold, impactful headings (H1, H2)
    body: '"Inter", sans-serif',           // Clean, readable body text
    code: '"Courier New", monospace',      // Code blocks
  },

  // Font Sizes - Mobile First Approach
  sizes: {
    // Heading Hierarchy
    h1: {
      mobile: "32px",
      tablet: "56px",
      desktop: "90px",
      lineHeight: "1.2",
      fontWeight: 700,
    },
    h2: {
      mobile: "28px",
      tablet: "40px",
      desktop: "64px",
      lineHeight: "1.25",
      fontWeight: 700,
    },
    h3: {
      mobile: "24px",
      tablet: "32px",
      desktop: "48px",
      lineHeight: "1.3",
      fontWeight: 600,
    },
    
    // Body Text
    body: {
      lg: {
        size: "18px",
        lineHeight: "1.6",
        fontWeight: 400,
      },
      base: {
        size: "16px",
        lineHeight: "1.6",
        fontWeight: 400,
      },
      sm: {
        size: "14px",
        lineHeight: "1.5",
        fontWeight: 400,
      },
      xs: {
        size: "12px",
        lineHeight: "1.4",
        fontWeight: 400,
      },
    },

    // Special Text Styles
    label: {
      size: "14px",
      lineHeight: "1.5",
      fontWeight: 600,
    },
    caption: {
      size: "12px",
      lineHeight: "1.4",
      fontWeight: 500,
    },
  },

  // Letter Spacing
  letterSpacing: {
    tight: "-0.02em",
    normal: "0em",
    wide: "0.02em",
    wider: "0.05em",
    widest: "0.1em",      // Used for uppercase headings
  },
} as const;

// ============================================================================
// SPACING SCALE - Consistent spacing throughout the application
// ============================================================================
export const SPACING = {
  0: "0px",
  1: "4px",
  2: "8px",
  3: "12px",
  4: "16px",
  5: "20px",
  6: "24px",
  7: "28px",
  8: "32px",
  10: "40px",
  12: "48px",
  16: "64px",
  20: "80px",
  24: "96px",
  28: "112px",
  32: "128px",
  36: "144px",
  40: "160px",
} as const;

// ============================================================================
// SHADOWS - Depth and elevation
// ============================================================================
export const SHADOWS = {
  none: "none",
  sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  base: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)",
  md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)",
  lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)",
  xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
  hover: "0 4px 12px rgba(10, 60, 135, 0.3)",  // Primary color with transparency
} as const;

// ============================================================================
// BORDER RADIUS - Consistent corner roundness
// ============================================================================
export const BORDER_RADIUS = {
  none: "0px",
  sm: "4px",
  base: "8px",
  md: "12px",
  lg: "16px",
  xl: "24px",
  full: "9999px",
} as const;

// ============================================================================
// TRANSITIONS - Animation timing and easing
// ============================================================================
export const TRANSITIONS = {
  duration: {
    fast: "150ms",
    base: "200ms",
    normal: "300ms",
    slow: "500ms",
    slower: "700ms",
  },
  easing: {
    linear: "linear",
    easeIn: "cubic-bezier(0.4, 0, 1, 1)",
    easeOut: "cubic-bezier(0, 0, 0.2, 1)",
    easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
    bounce: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
  },
} as const;

// ============================================================================
// RESPONSIVE BREAKPOINTS
// ============================================================================
export const BREAKPOINTS = {
  xs: "320px",
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const;

// ============================================================================
// Z-INDEX SCALE - Stacking context hierarchy
// ============================================================================
export const Z_INDEX = {
  hide: "-1",
  auto: "auto",
  base: "0",
  dropdown: "1000",
  sticky: "1020",
  fixed: "1030",
  offcanvas: "1040",
  modal: "1050",
  popover: "1060",
  tooltip: "1070",
} as const;

// ============================================================================
// COMPONENT-SPECIFIC TOKENS
// ============================================================================
export const COMPONENT_TOKENS = {
  // Navigation Bar
  navbar: {
    backgroundColor: COLORS.neutral.white,
    textColor: COLORS.neutral.white,
    linkColor: COLORS.neutral.white,
    linkHoverBg: COLORS.primary.dark,
    height: SPACING[20],
    shadowColor: "0 1px 3px rgba(0, 0, 0, 0.1)",
  },

  // Buttons
  button: {
    primary: {
      bg: COLORS.primary.dark,
      text: COLORS.neutral.white,
      hover: COLORS.primary.light,
    },
    secondary: {
      bg: COLORS.neutral.white,
      text: COLORS.primary.dark,
      hover: COLORS.neutral.gray100,
    },
    accent: {
      bg: COLORS.primary.accent,
      text: COLORS.neutral.white,
      hover: "#E5744D",
    },
  },

  // Cards & Containers
  card: {
    backgroundColor: COLORS.neutral.white,
    borderColor: COLORS.neutral.gray200,
    shadowColor: SHADOWS.md,
  },

  // Hero Section
  hero: {
    backgroundColor: COLORS.primary.dark,
    textColor: COLORS.neutral.white,
    accentColor: COLORS.primary.accent,
  },

  // Forms
  input: {
    backgroundColor: COLORS.neutral.white,
    borderColor: COLORS.neutral.gray200,
    textColor: COLORS.neutral.gray700,
    placeholderColor: COLORS.neutral.gray600,
    focusBorderColor: COLORS.primary.dark,
  },
} as const;
