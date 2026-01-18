import React from 'react';
import { ChevronDown } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { clsx } from 'clsx';

interface SuperAdminStatusBadgeProps {
  status: 'online' | 'offline' | 'degraded' | 'maintenance' | 'success' | 'warning' | 'error' | 'info';
  label: string;
  icon?: LucideIcon;
  showChevron?: boolean;
  className?: string;
  onClick?: () => void;
  animateIcon?: boolean;
}

export const SuperAdminStatusBadge: React.FC<SuperAdminStatusBadgeProps> = ({
  status,
  label,
  icon: Icon,
  showChevron = true,
  className,
  onClick,
  animateIcon = true // Activé par défaut pour un look plus vivant
}) => {
  // Mapping des couleurs du texte et de l'icône
  const textColors = {
    online: 'text-emerald-700 dark:text-emerald-300',
    success: 'text-emerald-700 dark:text-emerald-300',
    offline: 'text-rose-700 dark:text-rose-300',
    error: 'text-rose-700 dark:text-rose-300',
    degraded: 'text-amber-700 dark:text-amber-300',
    warning: 'text-amber-700 dark:text-amber-300',
    maintenance: 'text-indigo-700 dark:text-indigo-300',
    info: 'text-indigo-700 dark:text-indigo-300',
  };

  // Dégradés premium pour le fond
  const bgGradients = {
    online: 'bg-gradient-to-r from-emerald-50/80 to-emerald-100/40 dark:from-emerald-500/10 dark:to-emerald-500/5 border-emerald-200/50 dark:border-emerald-500/20',
    success: 'bg-gradient-to-r from-emerald-50/80 to-emerald-100/40 dark:from-emerald-500/10 dark:to-emerald-500/5 border-emerald-200/50 dark:border-emerald-500/20',
    offline: 'bg-gradient-to-r from-rose-50/80 to-rose-100/40 dark:from-rose-500/10 dark:to-rose-500/5 border-rose-200/50 dark:border-rose-500/20',
    error: 'bg-gradient-to-r from-rose-50/80 to-rose-100/40 dark:from-rose-500/10 dark:to-rose-500/5 border-rose-200/50 dark:border-rose-500/20',
    degraded: 'bg-gradient-to-r from-amber-50/80 to-amber-100/40 dark:from-amber-500/10 dark:to-amber-500/5 border-amber-200/50 dark:border-amber-500/20',
    warning: 'bg-gradient-to-r from-amber-50/80 to-amber-100/40 dark:from-amber-500/10 dark:to-amber-500/5 border-amber-200/50 dark:border-amber-500/20',
    maintenance: 'bg-gradient-to-r from-indigo-50/80 to-indigo-100/40 dark:from-indigo-500/10 dark:to-indigo-500/5 border-indigo-200/50 dark:border-indigo-500/20',
    info: 'bg-gradient-to-r from-indigo-50/80 to-indigo-100/40 dark:from-indigo-500/10 dark:to-indigo-500/5 border-indigo-200/50 dark:border-indigo-500/20',
  };

  // Couleurs du point lumineux (glow)
  const dotColors = {
    online: 'bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.6)]',
    success: 'bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.6)]',
    offline: 'bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.6)]',
    error: 'bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.6)]',
    degraded: 'bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.6)]',
    warning: 'bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.6)]',
    maintenance: 'bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.6)]',
    info: 'bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.6)]',
  };

  return (
    <div 
      onClick={onClick}
      className={clsx(
        "group relative inline-flex items-center gap-2.5 px-4 py-2 rounded-xl border backdrop-blur-md transition-all duration-500",
        bgGradients[status],
        onClick && "cursor-pointer hover:shadow-xl hover:translate-y-[-2px] active:translate-y-[1px]",
        className
      )}
    >
      {/* Container de l'icône/point avec effet ping en fond */}
      <div className="flex items-center justify-center relative">
        {(status === 'online' || status === 'success') && animateIcon && (
          <div className="absolute w-8 h-8 bg-emerald-400/20 dark:bg-emerald-400/10 rounded-full animate-ping"></div>
        )}
        
        {Icon ? (
          <div className={clsx(
            "relative z-10 p-1 rounded-lg transition-transform duration-500 group-hover:scale-110",
            textColors[status],
            animateIcon && status === 'online' && "animate-[pulse_3s_infinite]"
          )}>
            <Icon className={clsx(
              "w-5 h-5 filter drop-shadow-sm",
              animateIcon && status === 'online' && label.toLowerCase().includes('base de données') && "animate-[spin_4s_linear_infinite]",
              animateIcon && status === 'online' && label.toLowerCase().includes('opérationnel') && "animate-bounce duration-[2000ms]"
            )} />
          </div>
        ) : (
          <div className="relative flex items-center justify-center w-5 h-5">
            <div className={clsx(
              "w-2.5 h-2.5 rounded-full relative z-10",
              dotColors[status]
            )}></div>
          </div>
        )}
      </div>

      {/* Texte du statut avec une légère ombre portée pour la lisibilité */}
      <span className={clsx(
        "text-sm font-bold tracking-tight whitespace-nowrap",
        textColors[status]
      )}>
        {label}
      </span>

      {/* Chevron optionnel modernisé */}
      {showChevron && (
        <div className="ml-0.5 opacity-40 group-hover:opacity-100 transition-opacity duration-300">
          <ChevronDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
        </div>
      )}

      {/* Effet de brillance au survol (Glow) */}
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-tr from-white/20 to-transparent dark:from-white/5"></div>
    </div>
  );
};

export default SuperAdminStatusBadge;
