/**
 * 📱 PHONE INPUT RDC - Saisie de numéro de téléphone congolais
 * 
 * Composant de saisie avec :
 * - Préfixe +243 fixe
 * - Validation du format (9 chiffres)
 * - Détection automatique de l'opérateur
 * 
 * @author Taasisi Team
 */

import React, { useState, useEffect } from 'react';
import { Phone, Check, AlertCircle } from 'lucide-react';
import { validatePhoneRDC } from '../../types/superadmin';

// =============================================================================
// TYPES
// =============================================================================

interface PhoneInputRDCProps {
  /** Valeur complète avec +243 */
  value: string;
  /** Callback de changement */
  onChange: (value: string) => void;
  /** Label */
  label?: string;
  /** Placeholder */
  placeholder?: string;
  /** Champ requis */
  required?: boolean;
  /** Désactivé */
  disabled?: boolean;
  /** Message d'erreur externe */
  error?: string;
  /** Classes CSS */
  className?: string;
}

// =============================================================================
// HELPERS
// =============================================================================

/**
 * Détecte l'opérateur à partir du préfixe
 */
const detectOperator = (phone: string): { name: string; color: string } | null => {
  if (phone.length < 6) return null;
  
  const prefix = phone.slice(4, 6); // Après +243
  
  // Orange RDC
  if (['81', '82', '83', '84', '85', '89'].includes(prefix)) {
    return { name: 'Orange', color: 'text-orange-600' };
  }
  
  // Airtel RDC
  if (['97', '98', '99'].includes(prefix)) {
    return { name: 'Airtel', color: 'text-red-600' };
  }
  
  // Vodacom/M-Pesa
  if (['80', '90', '91'].includes(prefix)) {
    return { name: 'Vodacom', color: 'text-blue-600' };
  }
  
  return null;
};

// =============================================================================
// COMPOSANT
// =============================================================================

export const PhoneInputRDC: React.FC<PhoneInputRDCProps> = ({
  value,
  onChange,
  label = 'Téléphone',
  placeholder = 'XX XXX XX XX',
  required = false,
  disabled = false,
  error,
  className = '',
}) => {
  // Extraire la partie numérique (sans +243)
  const numericPart = value.startsWith('+243') ? value.slice(4) : '';
  const [localValue, setLocalValue] = useState(numericPart);
  const [isFocused, setIsFocused] = useState(false);

  // Sync avec la valeur externe
  useEffect(() => {
    const newNumeric = value.startsWith('+243') ? value.slice(4) : '';
    if (newNumeric !== localValue) {
      setLocalValue(newNumeric);
    }
  }, [value]);

  // Détecter l'opérateur
  const operator = value.length >= 6 ? detectOperator(value) : null;

  // Valider le numéro
  const isValid = validatePhoneRDC(value);
  const showValidation = value.length > 4 && !isFocused;

  /**
   * Gère la saisie
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let input = e.target.value;
    
    // Ne garder que les chiffres
    input = input.replace(/\D/g, '');
    
    // Limiter à 9 chiffres
    input = input.slice(0, 9);
    
    setLocalValue(input);
    onChange(`+243${input}`);
  };

  /**
   * Formater l'affichage (XX XXX XX XX)
   */
  const formatDisplay = (num: string): string => {
    if (!num) return '';
    const parts = [
      num.slice(0, 2),
      num.slice(2, 5),
      num.slice(5, 7),
      num.slice(7, 9),
    ].filter(Boolean);
    return parts.join(' ');
  };

  return (
    <div className={className}>
      {/* Label */}
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* Input container */}
      <div className="relative">
        {/* Icône */}
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Phone className="h-5 w-5 text-gray-400" />
        </div>

        {/* Préfixe +243 */}
        <div className="absolute inset-y-0 left-10 flex items-center pointer-events-none">
          <span className="text-gray-500 font-medium">+243</span>
        </div>

        {/* Input */}
        <input
          type="tel"
          value={isFocused ? localValue : formatDisplay(localValue)}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          disabled={disabled}
          className={`
            w-full pl-[5.5rem] pr-20 py-2.5 
            bg-white border rounded-lg 
            text-sm text-gray-900
            focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
            disabled:bg-gray-100 disabled:cursor-not-allowed
            ${error ? 'border-red-300' : 'border-gray-300'}
          `}
        />

        {/* Indicateur opérateur / validation */}
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center gap-2">
          {/* Opérateur détecté */}
          {operator && (
            <span className={`text-xs font-medium ${operator.color}`}>
              {operator.name}
            </span>
          )}

          {/* Icône validation */}
          {showValidation && (
            isValid ? (
              <Check className="h-5 w-5 text-green-500" />
            ) : (
              <AlertCircle className="h-5 w-5 text-red-500" />
            )
          )}
        </div>
      </div>

      {/* Message d'aide ou erreur */}
      {error ? (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      ) : (
        <p className="mt-1 text-xs text-gray-500">
          Format: +243 XX XXX XX XX (9 chiffres après +243)
        </p>
      )}
    </div>
  );
};

export default PhoneInputRDC;
