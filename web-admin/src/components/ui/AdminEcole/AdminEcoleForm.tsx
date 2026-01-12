import React from 'react';
import { clsx } from 'clsx';
import { AlertCircle } from 'lucide-react';
import { adminEcoleClasses } from '../../../styles/admin-ecole-theme';

// Types pour les champs de formulaire
export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'number' | 'tel' | 'date' | 'select' | 'textarea';
  placeholder?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
  validation?: {
    pattern?: RegExp;
    minLength?: number;
    maxLength?: number;
    min?: number;
    max?: number;
  };
  className?: string;
  disabled?: boolean;
}

interface AdminEcoleFormProps {
  children: React.ReactNode;
  onSubmit?: (e: React.FormEvent) => void;
  className?: string;
}

export const AdminEcoleForm: React.FC<AdminEcoleFormProps> = ({
  children,
  onSubmit,
  className = '',
}) => {
  return (
    <form onSubmit={onSubmit} className={clsx('space-y-6', className)}>
      {children}
    </form>
  );
};

// Composant pour rendre un champ de formulaire
interface AdminEcoleFormFieldProps {
  field: FormField;
  value: any;
  onChange: (name: string, value: any) => void;
  error?: string;
  loading?: boolean;
}

export const AdminEcoleFormField: React.FC<AdminEcoleFormFieldProps> = ({
  field,
  value,
  onChange,
  error,
  loading = false
}) => {
  const hasError = !!error;

  const renderField = (field: FormField) => {
    const baseInputClasses = clsx(
      'block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm',
      hasError
        ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
        : 'border-gray-300',
      field.disabled && 'bg-gray-100 cursor-not-allowed',
      field.className
    );

    switch (field.type) {
      case 'select':
        return (
          <select
            name={field.name}
            value={value}
            onChange={(e) => onChange(field.name, e.target.value)}
            className={baseInputClasses}
            required={field.required}
            disabled={field.disabled || loading}
          >
            <option value="">Sélectionner...</option>
            {field.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case 'textarea':
        return (
          <textarea
            name={field.name}
            value={value}
            onChange={(e) => onChange(field.name, e.target.value)}
            placeholder={field.placeholder}
            className={clsx(baseInputClasses, 'min-h-[100px] resize-vertical')}
            required={field.required}
            disabled={field.disabled || loading}
            minLength={field.validation?.minLength}
            maxLength={field.validation?.maxLength}
          />
        );

      default:
        return (
          <input
            type={field.type}
            name={field.name}
            value={value}
            onChange={(e) => {
              const newValue = field.type === 'number' ? Number(e.target.value) : e.target.value;
              onChange(field.name, newValue);
            }}
            placeholder={field.placeholder}
            className={baseInputClasses}
            required={field.required}
            disabled={field.disabled || loading}
            pattern={field.validation?.pattern?.source}
            minLength={field.validation?.minLength}
            maxLength={field.validation?.maxLength}
            min={field.validation?.min}
            max={field.validation?.max}
          />
        );
    }
  };

  return (
    <div className="space-y-1">
      <label
        htmlFor={field.name}
        className="block text-sm font-medium text-gray-700"
      >
        {field.label}
        {field.required && <span className="text-red-500 ml-1">*</span>}
      </label>
      
      {renderField(field)}
      
      {error && (
        <div className="flex items-center gap-1 text-sm text-red-600">
          <AlertCircle className="h-4 w-4" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

// Hook pour gérer l'état du formulaire
export const useAdminEcoleForm = <T extends Record<string, any>>(
  initialValues: T,
  validationRules?: Record<keyof T, (value: any) => string | null>
) => {
  const [values, setValues] = React.useState<T>(initialValues);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [touched, setTouched] = React.useState<Record<string, boolean>>({});

  const setValue = (name: string, value: any) => {
    setValues(prev => ({ ...prev, [name]: value }));
    
    // Valider le champ si des règles sont définies
    if (validationRules && validationRules[name as keyof T]) {
      const error = validationRules[name as keyof T](value);
      setErrors(prev => ({
        ...prev,
        [name]: error || ''
      }));
    }
    
    // Marquer le champ comme touché
    setTouched(prev => ({ ...prev, [name]: true }));
  };

  const validateAll = (): boolean => {
    if (!validationRules) return true;

    const newErrors: Record<string, string> = {};
    let isValid = true;

    Object.keys(validationRules).forEach(key => {
      const error = validationRules[key as keyof T](values[key as keyof T]);
      if (error) {
        newErrors[key] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  };

  const hasErrors = Object.values(errors).some(error => error !== '');

  return {
    values,
    errors,
    touched,
    setValue,
    validateAll,
    reset,
    hasErrors
  };
};

// Composant de champ personnalisé
interface AdminEcoleFieldProps {
  field: FormField;
  value: any;
  error?: string;
  onChange: (value: any) => void;
  disabled?: boolean;
}

export const AdminEcoleField: React.FC<AdminEcoleFieldProps> = ({
  field,
  value,
  error,
  onChange,
  disabled = false
}) => {
  const hasError = !!error;

  return (
    <div className="space-y-1">
      <label
        htmlFor={field.name}
        className="block text-sm font-medium text-gray-700"
      >
        {field.label}
        {field.required && <span className="text-red-500 ml-1">*</span>}
      </label>
      
      <div className="relative">
        {field.type === 'select' ? (
          <select
            id={field.name}
            name={field.name}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={clsx(
              hasError ? adminEcoleClasses.input.error : adminEcoleClasses.input.base,
              disabled && 'bg-gray-100 cursor-not-allowed',
              field.className
            )}
            required={field.required}
            disabled={disabled || field.disabled}
          >
            <option value="">Sélectionner...</option>
            {field.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : field.type === 'textarea' ? (
          <textarea
            id={field.name}
            name={field.name}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder={field.placeholder}
            className={clsx(
              hasError ? adminEcoleClasses.input.error : adminEcoleClasses.input.base,
              'min-h-[100px] resize-vertical',
              disabled && 'bg-gray-100 cursor-not-allowed',
              field.className
            )}
            required={field.required}
            disabled={disabled || field.disabled}
            minLength={field.validation?.minLength}
            maxLength={field.validation?.maxLength}
          />
        ) : (
          <input
            id={field.name}
            type={field.type}
            name={field.name}
            value={value || ''}
            onChange={(e) => {
              const newValue = field.type === 'number' ? Number(e.target.value) : e.target.value;
              onChange(newValue);
            }}
            placeholder={field.placeholder}
            className={clsx(
              hasError ? adminEcoleClasses.input.error : adminEcoleClasses.input.base,
              disabled && 'bg-gray-100 cursor-not-allowed',
              field.className
            )}
            required={field.required}
            disabled={disabled || field.disabled}
            pattern={field.validation?.pattern?.source}
            minLength={field.validation?.minLength}
            maxLength={field.validation?.maxLength}
            min={field.validation?.min}
            max={field.validation?.max}
          />
        )}
      </div>
      
      {error && (
        <div className="flex items-center gap-1 text-sm text-red-600">
          <AlertCircle className="h-4 w-4" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default AdminEcoleForm;
