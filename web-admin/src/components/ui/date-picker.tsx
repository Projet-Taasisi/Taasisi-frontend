import React from 'react';
import { Calendar } from 'lucide-react';
import { Button } from './button';
import { Input } from './input';

interface DatePickerProps {
  selected?: Date;
  onSelect: (date: Date | undefined) => void;
  placeholderText?: string;
  className?: string;
}

export const DatePicker: React.FC<DatePickerProps> = ({
  selected,
  onSelect,
  placeholderText = "Sélectionner une date",
  className = ""
}) => {
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value) {
      onSelect(new Date(value));
    } else {
      onSelect(undefined);
    }
  };

  const formatDateForInput = (date?: Date) => {
    if (!date) return '';
    return date.toISOString().split('T')[0];
  };

  return (
    <div className={`relative ${className}`}>
      <Input
        type="date"
        value={formatDateForInput(selected)}
        onChange={handleDateChange}
        placeholder={placeholderText}
        className="pl-10"
      />
      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-edu-gray-400 pointer-events-none" />
    </div>
  );
};
