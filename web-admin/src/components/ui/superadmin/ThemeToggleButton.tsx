import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../../contexts/ThemeContext';

interface ThemeToggleButtonProps {
  variant?: 'default' | 'compact';
  className?: string;
}

const ThemeToggleButton: React.FC<ThemeToggleButtonProps> = ({ 
  variant = 'default',
  className = ''
}) => {
  const { theme, toggleTheme } = useTheme();

  if (variant === 'compact') {
    return (
      <button
        onClick={toggleTheme}
        className={`
          p-2 rounded-lg transition-all duration-200 
          bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700
          text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white
          border border-gray-200 dark:border-gray-700
          ${className}
        `}
        title={theme === 'light' ? 'Activer le mode sombre' : 'Activer le mode clair'}
      >
        {theme === 'light' ? (
          <Moon className="w-6 h-6" />
        ) : (
          <Sun className="w-6 h-6" />
        )}
      </button>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className={`
        flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200
        bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700
        text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white
        border border-gray-200 dark:border-gray-700
        ${className}
      `}
      title={theme === 'light' ? 'Activer le mode sombre' : 'Activer le mode clair'}
    >
      {theme === 'light' ? (
        <>
          <Moon className="w-6 h-6" />
          <span className="text-sm font-medium">Mode sombre</span>
        </>
      ) : (
        <>
          <Sun className="w-6 h-6" />
          <span className="text-sm font-medium">Mode clair</span>
        </>
      )}
    </button>
  );
};

export default ThemeToggleButton;
