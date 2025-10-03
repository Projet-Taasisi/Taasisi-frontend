import React, { useState, useRef, useEffect } from 'react';
import { MoreVertical } from 'lucide-react';

interface DropdownItem {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  variant?: 'default' | 'danger' | 'warning';
  onClick: () => void;
}

interface SuperAdminDropdownProps {
  items: DropdownItem[];
  className?: string;
}

export const SuperAdminDropdown: React.FC<SuperAdminDropdownProps> = ({
  items,
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const getItemClasses = (variant: string = 'default') => {
    const baseClasses = 'flex items-center px-4 py-2 text-sm cursor-pointer transition-colors duration-200';
    
    switch (variant) {
      case 'danger':
        return `${baseClasses} text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20`;
      case 'warning':
        return `${baseClasses} text-orange-700 hover:bg-orange-50 dark:text-orange-400 dark:hover:bg-orange-900/20`;
      default:
        return `${baseClasses} text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700`;
    }
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-200"
      >
        <MoreVertical className="h-4 w-4" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
          <div className="py-1">
            {items.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.id}
                  className={getItemClasses(item.variant)}
                  onClick={() => {
                    item.onClick();
                    setIsOpen(false);
                  }}
                >
                  <IconComponent className="h-4 w-4 mr-3" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
