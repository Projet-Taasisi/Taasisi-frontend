/**
 * 📦 PACK SELECT - Sélection du pack d'abonnement
 * 
 * Composant pour sélectionner un pack (Starter, Pro, Enterprise)
 * avec affichage des caractéristiques de chaque pack.
 * 
 * @author Taasisi Team
 */

import React from 'react';
import { Check, Star, Zap, Crown } from 'lucide-react';
import { PACKS_CONFIG, type PackAbonnement } from '../../types/superadmin';

// =============================================================================
// TYPES
// =============================================================================

interface PackSelectProps {
  /** Valeur sélectionnée */
  value: PackAbonnement | '';
  /** Callback de changement */
  onChange: (value: PackAbonnement) => void;
  /** Mode d'affichage */
  variant?: 'cards' | 'dropdown';
  /** Désactivé */
  disabled?: boolean;
  /** Classes CSS additionnelles */
  className?: string;
}

// =============================================================================
// COMPOSANT
// =============================================================================

export const PackSelect: React.FC<PackSelectProps> = ({
  value,
  onChange,
  variant = 'cards',
  disabled = false,
  className = '',
}) => {
  const packs: PackAbonnement[] = ['starter', 'pro', 'enterprise'];

  const getIcon = (pack: PackAbonnement) => {
    switch (pack) {
      case 'starter':
        return <Star className="h-5 w-5" />;
      case 'pro':
        return <Zap className="h-5 w-5" />;
      case 'enterprise':
        return <Crown className="h-5 w-5" />;
    }
  };

  if (variant === 'dropdown') {
    return (
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as PackAbonnement)}
        disabled={disabled}
        className={`
          w-full px-3 py-2 bg-white border border-gray-300 rounded-lg 
          text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500
          disabled:bg-gray-100 disabled:cursor-not-allowed
          ${className}
        `}
      >
        <option value="" disabled>Sélectionner un pack</option>
        {packs.map((pack) => (
          <option key={pack} value={pack}>
            {PACKS_CONFIG[pack].nom} - ${PACKS_CONFIG[pack].prix_mensuel_usd}/mois
          </option>
        ))}
      </select>
    );
  }

  // Mode cards
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-3 gap-4 ${className}`}>
      {packs.map((pack) => {
        const config = PACKS_CONFIG[pack];
        const isSelected = value === pack;

        return (
          <button
            key={pack}
            type="button"
            onClick={() => !disabled && onChange(pack)}
            disabled={disabled}
            className={`
              relative p-4 rounded-xl border-2 text-left transition-all
              ${isSelected 
                ? 'border-indigo-500 bg-indigo-50 ring-2 ring-indigo-500/20' 
                : 'border-gray-200 hover:border-gray-300 bg-white'
              }
              ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            {/* Badge populaire pour Pro */}
            {pack === 'pro' && (
              <div className="absolute -top-2 -right-2 px-2 py-0.5 bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-xs font-medium rounded-full">
                Populaire
              </div>
            )}

            {/* Header */}
            <div className="flex items-center gap-2 mb-2">
              <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-600'}`}>
                {getIcon(pack)}
              </div>
              <span className={`font-semibold ${isSelected ? 'text-indigo-900' : 'text-gray-900'}`}>
                {config.nom}
              </span>
            </div>

            {/* Prix */}
            <div className="mb-2">
              <span className="text-2xl font-bold text-gray-900">${config.prix_mensuel_usd}</span>
              <span className="text-gray-500 text-sm">/mois</span>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 mb-3">{config.description}</p>

            {/* Max élèves */}
            <div className="flex items-center gap-2 text-sm">
              <Check className={`h-4 w-4 ${isSelected ? 'text-indigo-600' : 'text-gray-400'}`} />
              <span className="text-gray-700">
                {config.max_eleves === -1 ? 'Élèves illimités' : `Jusqu'à ${config.max_eleves} élèves`}
              </span>
            </div>

            {/* Indicateur sélection */}
            {isSelected && (
              <div className="absolute top-3 right-3">
                <div className="p-1 bg-indigo-500 rounded-full">
                  <Check className="h-3 w-3 text-white" />
                </div>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default PackSelect;
