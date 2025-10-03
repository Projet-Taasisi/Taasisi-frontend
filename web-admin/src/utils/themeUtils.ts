// Utility functions for theme management
export const getThemeClasses = (baseClasses: string, darkClasses?: string): string => {
  if (!darkClasses) return baseClasses;
  return `${baseClasses} ${darkClasses}`;
};

// Common theme class mappings
export const themeClasses = {
  // Backgrounds
  bg: {
    primary: 'bg-white dark:bg-gray-800',
    secondary: 'bg-gray-50 dark:bg-gray-900',
    card: 'bg-white dark:bg-gray-800',
    hover: 'hover:bg-gray-50 dark:hover:bg-gray-700',
    active: 'bg-gray-100 dark:bg-gray-700',
  },
  
  // Text colors
  text: {
    primary: 'text-gray-900 dark:text-gray-100',
    secondary: 'text-gray-600 dark:text-gray-400',
    muted: 'text-gray-500 dark:text-gray-500',
    inverse: 'text-white dark:text-gray-900',
  },
  
  // Borders
  border: {
    default: 'border-gray-200 dark:border-gray-700',
    light: 'border-gray-100 dark:border-gray-800',
    hover: 'hover:border-gray-300 dark:hover:border-gray-600',
  },
  
  // Shadows
  shadow: {
    sm: 'shadow-sm dark:shadow-gray-900/20',
    default: 'shadow dark:shadow-gray-900/20',
    md: 'shadow-md dark:shadow-gray-900/25',
    lg: 'shadow-lg dark:shadow-gray-900/30',
  },
  
  // Form elements
  input: {
    default: 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400',
    focus: 'focus:ring-edu-primary-500 focus:border-edu-primary-500',
  },
  
  // Buttons
  button: {
    ghost: 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300',
    outline: 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800',
  }
};

// Helper function to combine theme classes
export const cn = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(' ');
};
