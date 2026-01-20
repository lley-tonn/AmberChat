/**
 * Color palette for Amber Chat
 * Primary: Warm modern orange
 * Supporting neutral backgrounds with light/dark mode
 */

export const colors = {
  // Primary - Warm Modern Orange
  primary: {
    main: '#FF8C42', // Warm modern orange
    light: '#FFB380', // Lighter shade
    dark: '#E67A30', // Darker shade
    contrast: '#FFFFFF', // Text on primary
  },

  // Neutrals for backgrounds
  neutral: {
    white: '#FFFFFF',
    gray50: '#F9FAFB',
    gray100: '#F3F4F6',
    gray200: '#E5E7EB',
    gray300: '#D1D5DB',
    gray400: '#9CA3AF',
    gray500: '#6B7280',
    gray600: '#4B5563',
    gray700: '#374151',
    gray800: '#1F2937',
    gray900: '#111827',
    black: '#000000',
  },

  // Semantic colors
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',

  // Message bubbles
  messageSent: '#FF8C42', // Primary orange
  messageReceived: '#F3F4F6', // Light gray
};

export const lightTheme = {
  primary: colors.primary.main,
  primaryLight: colors.primary.light,
  primaryDark: colors.primary.dark,
  primaryContrast: colors.primary.contrast,

  background: colors.neutral.white,
  surface: colors.neutral.gray50,
  surfaceVariant: colors.neutral.gray100,

  text: colors.neutral.gray900,
  textSecondary: colors.neutral.gray600,
  textTertiary: colors.neutral.gray400,

  border: colors.neutral.gray200,
  divider: colors.neutral.gray200,

  messageSent: colors.messageSent,
  messageSentText: colors.neutral.white,
  messageReceived: colors.messageReceived,
  messageReceivedText: colors.neutral.gray900,

  success: colors.success,
  error: colors.error,
  warning: colors.warning,
  info: colors.info,
};

export const darkTheme = {
  primary: colors.primary.main,
  primaryLight: colors.primary.light,
  primaryDark: colors.primary.dark,
  primaryContrast: colors.primary.contrast,

  background: colors.neutral.gray900,
  surface: colors.neutral.gray800,
  surfaceVariant: colors.neutral.gray700,

  text: colors.neutral.white,
  textSecondary: colors.neutral.gray300,
  textTertiary: colors.neutral.gray500,

  border: colors.neutral.gray700,
  divider: colors.neutral.gray700,

  messageSent: colors.messageSent,
  messageSentText: colors.neutral.white,
  messageReceived: colors.neutral.gray700,
  messageReceivedText: colors.neutral.white,

  success: colors.success,
  error: colors.error,
  warning: colors.warning,
  info: colors.info,
};

export type Theme = typeof lightTheme;
