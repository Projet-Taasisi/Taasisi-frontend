// Design System ADMIN_ECOLE - Thème et couleurs (aligné sur SUPERADMIN)
export const adminEcoleTheme = {
  // Couleurs principales ADMIN_ECOLE (identiques au SUPERADMIN)
  colors: {
    primary: {
      50: '#eff6ff',
      100: '#dbeafe', 
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#3b82f6', // Bleu principal
      600: '#2563eb',
      700: '#1d4ed8',
      800: '#1e40af',
      900: '#1e3a8a',
    },
    secondary: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b', // Gris principal
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a',
    },
    accent: {
      50: '#fdf4ff',
      100: '#fae8ff',
      200: '#f5d0fe',
      300: '#f0abfc',
      400: '#e879f9',
      500: '#d946ef', // Violet accent
      600: '#c026d3',
      700: '#a21caf',
      800: '#86198f',
      900: '#701a75',
    },
    success: {
      50: '#f0fdf4',
      100: '#dcfce7',
      200: '#bbf7d0',
      300: '#86efac',
      400: '#4ade80',
      500: '#22c55e', // Vert succès (identique SUPERADMIN)
      600: '#16a34a',
      700: '#15803d',
      800: '#166534',
      900: '#14532d',
    },
    warning: {
      50: '#fffbeb',
      100: '#fef3c7',
      200: '#fde68a',
      300: '#fcd34d',
      400: '#fbbf24',
      500: '#f59e0b', // Orange avertissement (identique SUPERADMIN)
      600: '#d97706',
      700: '#b45309',
      800: '#92400e',
      900: '#78350f',
    },
    error: {
      50: '#fef2f2',
      100: '#fee2e2',
      200: '#fecaca',
      300: '#fca5a5',
      400: '#f87171',
      500: '#ef4444', // Rouge erreur
      600: '#dc2626',
      700: '#b91c1c',
      800: '#991b1b',
      900: '#7f1d1d',
    },
    crown: {
      50: '#fefce8',
      100: '#fef9c3',
      200: '#fef08a',
      300: '#fde047',
      400: '#facc15',
      500: '#eab308', // Or couronne
      600: '#ca8a04',
      700: '#a16207',
      800: '#854d0e',
      900: '#713f12',
    },
    school: {
      50: '#f0f9ff',
      100: '#e0f2fe',
      200: '#bae6fd',
      300: '#7dd3fc',
      400: '#38bdf8',
      500: '#0ea5e9', // Bleu école
      600: '#0284c7',
      700: '#0369a1',
      800: '#075985',
      900: '#0c4a6e',
    }
  },

  // Gradients spéciaux ADMIN_ECOLE (alignés sur SUPERADMIN)
  gradients: {
    primary: 'bg-gradient-to-br from-blue-500 to-purple-600',
    crown: 'bg-gradient-to-br from-yellow-400 to-orange-500',
    success: 'bg-gradient-to-br from-green-400 to-emerald-500',
    warning: 'bg-gradient-to-br from-orange-400 to-red-500',
    dark: 'bg-gradient-to-br from-slate-800 to-slate-900',
    light: 'bg-gradient-to-br from-blue-50 to-purple-50',
  },

  // Ombres personnalisées
  shadows: {
    card: 'shadow-lg shadow-blue-500/10',
    button: 'shadow-md shadow-blue-500/20',
    dropdown: 'shadow-xl shadow-slate-500/20',
    modal: 'shadow-2xl shadow-slate-900/30',
  },

  // Animations ADMIN_ECOLE (identiques SUPERADMIN)
  animations: {
    pulse: 'animate-pulse',
    bounce: 'animate-bounce',
    spin: 'animate-spin',
    ping: 'animate-ping',
    fadeIn: 'animate-fade-in',
    slideIn: 'animate-slide-in',
  },

  // Tailles et espacements (identiques SUPERADMIN)
  spacing: {
    xs: '0.5rem',   // 8px
    sm: '0.75rem',  // 12px
    md: '1rem',     // 16px
    lg: '1.5rem',   // 24px
    xl: '2rem',     // 32px
    '2xl': '3rem',  // 48px
    '3xl': '4rem',  // 64px
  },

  // Bordures arrondies (identiques SUPERADMIN)
  borderRadius: {
    sm: '0.25rem',  // 4px
    md: '0.5rem',   // 8px
    lg: '0.75rem',  // 12px
    xl: '1rem',     // 16px
    full: '9999px',
  },

  // Typographie ADMIN_ECOLE (identique SUPERADMIN)
  typography: {
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
      mono: ['JetBrains Mono', 'monospace'],
    },
    fontSize: {
      xs: '0.75rem',    // 12px
      sm: '0.875rem',   // 14px
      base: '1rem',     // 16px
      lg: '1.125rem',   // 18px
      xl: '1.25rem',    // 20px
      '2xl': '1.5rem',  // 24px
      '3xl': '1.875rem', // 30px
      '4xl': '2.25rem', // 36px
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800',
    },
  },

  // Breakpoints responsifs (identiques SUPERADMIN)
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
};

// Classes utilitaires ADMIN_ECOLE
export const adminEcoleClasses = {
  // Boutons
  button: {
    base: 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
    primary: 'bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500',
    secondary: 'bg-slate-100 hover:bg-slate-200 text-slate-700 focus:ring-slate-500',
    accent: 'bg-purple-600 hover:bg-purple-700 text-white focus:ring-purple-500',
    success: 'bg-green-600 hover:bg-green-700 text-white focus:ring-green-500',
    warning: 'bg-orange-600 hover:bg-orange-700 text-white focus:ring-orange-500',
    error: 'bg-red-600 hover:bg-red-700 text-white focus:ring-red-500',
    crown: 'bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white focus:ring-yellow-500',
    school: 'bg-gradient-to-r from-emerald-400 to-blue-500 hover:from-emerald-500 hover:to-blue-600 text-white focus:ring-emerald-500',
  },

  // Cartes
  card: {
    base: 'bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700',
    elevated: 'bg-white dark:bg-slate-800 rounded-xl shadow-lg shadow-blue-500/10 border border-slate-200 dark:border-slate-700',
    interactive: 'bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-200 cursor-pointer',
  },

  // Badges et indicateurs
  badge: {
    base: 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
    primary: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
    success: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
    warning: 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300',
    error: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300',
    crown: 'bg-gradient-to-r from-yellow-100 to-orange-100 text-orange-800 dark:from-yellow-900/20 dark:to-orange-900/20 dark:text-orange-300',
    info: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
    school: 'bg-gradient-to-r from-emerald-100 to-blue-100 text-emerald-800 dark:from-emerald-900/20 dark:to-blue-900/20 dark:text-emerald-300',
  },

  // Inputs
  input: {
    base: 'block w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500',
    error: 'block w-full rounded-lg border border-red-300 dark:border-red-600 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500',
  },

  // Alertes
  alert: {
    base: 'rounded-lg p-4 border',
    info: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200',
    success: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200',
    warning: 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800 text-orange-800 dark:text-orange-200',
    error: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200',
    primary: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200',
  },
};

// Utilitaires pour les animations personnalisées (identiques SUPERADMIN)
export const adminEcoleAnimations = `
  @keyframes fade-in {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  @keyframes slide-in {
    from { transform: translateX(-100%); }
    to { transform: translateX(0); }
  }
  
  @keyframes pulse-glow {
    0%, 100% { box-shadow: 0 0 5px rgba(16, 185, 129, 0.5); }
    50% { box-shadow: 0 0 20px rgba(16, 185, 129, 0.8); }
  }
  
  .animate-fade-in { animation: fade-in 0.3s ease-out; }
  .animate-slide-in { animation: slide-in 0.3s ease-out; }
  .animate-pulse-glow { animation: pulse-glow 2s infinite; }
`;

export default adminEcoleTheme;
