/**
 * 🇨🇩 PROVINCE SELECT - Dropdown des 26 provinces RDC
 * 
 * Composant réutilisable pour sélectionner une province congolaise.
 * Utilisé dans les formulaires de création/édition d'écoles.
 * 
 * @author Taasisi Team
 */

import React from 'react';
import { MapPin } from 'lucide-react';
import { PROVINCES_RDC, type ProvinceRDC } from '../../types/superadmin';

// =============================================================================
// TYPES
// =============================================================================

interface ProvinceSelectProps {
  /** Valeur sélectionnée */
  value: ProvinceRDC | '';
  /** Callback de changement */
  onChange: (value: ProvinceRDC) => void;
  /** Label du champ */
  label?: string;
  /** Placeholder */
  placeholder?: string;
  /** Champ requis */
  required?: boolean;
  /** Désactivé */
  disabled?: boolean;
  /** Message d'erreur */
  error?: string;
  /** Classes CSS additionnelles */
  className?: string;
}

// =============================================================================
// COMPOSANT
// =============================================================================

export const ProvinceSelect: React.FC<ProvinceSelectProps> = ({
  value,
  onChange,
  label = 'Province',
  placeholder = 'Sélectionner une province',
  required = false,
  disabled = false,
  error,
  className = '',
}) => {
  return (
    <div className={className}>
      {/* Label */}
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* Select */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <MapPin className="h-5 w-5 text-gray-400" />
        </div>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value as ProvinceRDC)}
          disabled={disabled}
          className={`
            w-full pl-10 pr-10 py-2.5 
            bg-white border rounded-lg 
            text-sm text-gray-900
            focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
            disabled:bg-gray-100 disabled:cursor-not-allowed
            appearance-none
            ${error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300'}
          `}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {PROVINCES_RDC.map((province) => (
            <option key={province} value={province}>
              {province}
            </option>
          ))}
        </select>

        {/* Chevron */}
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <svg
            className="h-5 w-5 text-gray-400"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>

      {/* Erreur */}
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default ProvinceSelect;
