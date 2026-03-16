// Theme constants for consistent color palette and styling

export const colors = {
  // Primary colors
  primary: '#3b82f6',      // blue-500
  primaryDark: '#2563eb',  // blue-600
  primaryLight: '#60a5fa', // blue-400

  // Secondary colors
  secondary: '#8b5cf6',    // purple-500
  secondaryDark: '#7c3aed', // purple-600
  secondaryLight: '#a78bfa', // purple-400

  // Accent colors
  accent: '#10b981',       // emerald-500
  accentDark: '#059669',   // emerald-600

  // Status colors
  success: '#22c55e',      // green-500
  warning: '#f59e0b',      // amber-500
  error: '#ef4444',        // red-500
  info: '#3b82f6',         // blue-500

  // Background colors
  background: '#ffffff',
  backgroundLight: '#f9fafb', // gray-50
  backgroundDark: '#1f2937',  // gray-800

  // Surface colors
  surface: '#ffffff',
  surfaceLight: '#f3f4f6', // gray-100
  surfaceDark: '#e5e7eb',  // gray-200

  // Text colors
  textPrimary: '#111827',   // gray-900
  textSecondary: '#6b7280', // gray-500
  textMuted: '#9ca3af',     // gray-400
  textLight: '#ffffff',

  // Border colors
  border: '#e5e7eb',       // gray-200
  borderDark: '#d1d5db',   // gray-300
  borderLight: '#f3f4f6',  // gray-100

  // Special purpose colors
  caseLibrary: {
    gradientStart: '#3b82f6',
    gradientEnd: '#8b5cf6',
  },
  decisionTree: {
    nodeDefault: '#ffffff',
    nodeCurrent: '#dbeafe', // blue-100
    nodeVisited: '#f3f4f6', // gray-100
    edgeDefault: '#d1d5db',
    edgeCurrent: '#3b82f6',
  },
};

export const transitions = {
  // Modal/popups: 100-200ms ease (as per task requirement)
  modal: 'all 0.15s ease-in-out',
  popup: 'all 0.2s ease-in-out',
  // Standard transitions
  fast: 'all 0.1s ease',
  normal: 'all 0.2s ease',
  slow: 'all 0.3s ease',
  // Specific transitions
  fadeIn: 'opacity 0.2s ease-out',
  fadeInUp: 'opacity 0.2s ease-out, transform 0.2s ease-out',
  fadeInDown: 'opacity 0.2s ease-out, transform 0.2s ease-out',
  slide: 'transform 0.2s ease-out',
  scale: 'transform 0.15s ease',
};

export const shadows = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  DEFAULT: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  modal: '0 25px 50px -12px rgb(0 0 0 / 0.25), 0 0 0 1px rgb(0 0 0 / 0.05)',
};

export const borderRadius = {
  none: '0px',
  sm: '0.25rem',
  DEFAULT: '0.5rem',
  md: '0.75rem',
  lg: '1rem',
  xl: '1.25rem',
  '2xl': '1.5rem',
  '3xl': '2rem',
  full: '9999px',
};

export const spacing = {
  xs: '0.5rem',
  sm: '0.75rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  '2xl': '3rem',
  '3xl': '4rem',
};

export const zIndex = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
};

export const typography = {
  h1: {
    fontSize: '2.25rem',
    fontWeight: '700',
    lineHeight: '2.5rem',
  },
  h2: {
    fontSize: '1.875rem',
    fontWeight: '600',
    lineHeight: '2.25rem',
  },
  h3: {
    fontSize: '1.5rem',
    fontWeight: '600',
    lineHeight: '2rem',
  },
  h4: {
    fontSize: '1.25rem',
    fontWeight: '600',
    lineHeight: '1.75rem',
  },
  body: {
    fontSize: '1rem',
    fontWeight: '400',
    lineHeight: '1.5rem',
  },
  bodySmall: {
    fontSize: '0.875rem',
    fontWeight: '400',
    lineHeight: '1.25rem',
  },
};

// Animation keyframes
export const keyframes = {
  fadeIn: `
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
  `,
  fadeInUp: `
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `,
  fadeInDown: `
    @keyframes fadeInDown {
      from { opacity: 0; transform: translateY(-20px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `,
  slideInLeft: `
    @keyframes slideInLeft {
      from { opacity: 0; transform: translateX(-20px); }
      to { opacity: 1; transform: translateX(0); }
    }
  `,
  slideInRight: `
    @keyframes slideInRight {
      from { opacity: 0; transform: translateX(20px); }
      to { opacity: 1; transform: translateX(0); }
    }
  `,
  pulse: `
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
  `,
  bounce: `
    @keyframes bounce {
      0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
      40% { transform: translateY(-10px); }
      60% { transform: translateY(-5px); }
    }
  `,
};

export const theme = {
  colors,
  transitions,
  shadows,
  borderRadius,
  spacing,
  zIndex,
  typography,
  keyframes,
};

export default theme;
