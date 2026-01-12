import React from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';

interface AttendanceCalendarProps {
  selectedDate: string;
  onDateChange: (date: string) => void;
}

const AttendanceCalendar: React.FC<AttendanceCalendarProps> = ({
  selectedDate,
  onDateChange
}) => {
  const today = new Date().toISOString().split('T')[0];
  
  const handlePreviousDay = () => {
    const date = new Date(selectedDate);
    date.setDate(date.getDate() - 1);
    onDateChange(date.toISOString().split('T')[0]);
  };

  const handleNextDay = () => {
    const date = new Date(selectedDate);
    date.setDate(date.getDate() + 1);
    onDateChange(date.toISOString().split('T')[0]);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Calendar className="h-5 w-5 text-edu-primary-600" />
          <h3 className="text-lg font-semibold text-edu-gray-900">
            Sélection de la date
          </h3>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onDateChange(today)}
          className="text-edu-primary-600 border-edu-primary-200 hover:bg-edu-primary-50"
        >
          Aujourd'hui
        </Button>
      </div>

      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          onClick={handlePreviousDay}
          className="hover:bg-edu-gray-100"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <div className="flex-1 text-center">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => onDateChange(e.target.value)}
            className="text-lg font-medium text-edu-gray-900 bg-transparent border-none focus:outline-none cursor-pointer"
          />
          <p className="text-sm text-edu-gray-600 mt-1">
            {formatDate(selectedDate)}
          </p>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={handleNextDay}
          className="hover:bg-edu-gray-100"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default AttendanceCalendar;
