import React from 'react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  helper?: string;
  leftIcon?: React.ReactNode;
  className?: string;
}

const Select: React.FC<SelectProps> = ({
  label,
  value,
  onChange,
  options,
  placeholder = 'Sélectionner...',
  disabled = false,
  error,
  helper,
  leftIcon,
  className = '',
}) => {
  return (
    <div className={`space-y-1 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-edu-gray-700">
          {label}
        </label>
      )}
      
      <div className="relative">
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <div className="text-edu-gray-400">
              {leftIcon}
            </div>
          </div>
        )}
        
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className={`
            block w-full rounded-edu-md border-edu-gray-300 shadow-sm
            focus:border-edu-primary-500 focus:ring-edu-primary-500
            disabled:bg-edu-gray-50 disabled:text-edu-gray-500
            ${leftIcon ? 'pl-10' : 'pl-3'} pr-10 py-2
            ${error ? 'border-edu-error-300 focus:border-edu-error-500 focus:ring-edu-error-500' : ''}
          `}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      
      {helper && !error && (
        <p className="text-sm text-edu-gray-500">{helper}</p>
      )}
      
      {error && (
        <p className="text-sm text-edu-error-600">{error}</p>
      )}
    </div>
  );
};

export default Select;
