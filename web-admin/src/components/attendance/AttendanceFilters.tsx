import React from 'react';
import { Search, Filter, Users, BookOpen } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface AttendanceFiltersProps {
  selectedClass: string;
  searchTerm: string;
  statusFilter: string;
  onClassChange: (classId: string) => void;
  onSearchChange: (term: string) => void;
  onStatusFilterChange: (status: string) => void;
  onClearFilters: () => void;
  classes: Array<{ id: string; nom: string; niveau: string }>;
}

const AttendanceFilters: React.FC<AttendanceFiltersProps> = ({
  selectedClass,
  searchTerm,
  statusFilter,
  onClassChange,
  onSearchChange,
  onStatusFilterChange,
  onClearFilters,
  classes
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-edu-primary-600" />
          <h3 className="text-lg font-semibold text-edu-gray-900">
            Filtres et Recherche
          </h3>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={onClearFilters}
          className="text-edu-gray-600 hover:text-edu-gray-900"
        >
          Effacer les filtres
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Sélection de classe */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-edu-gray-700 flex items-center space-x-1">
            <BookOpen className="h-4 w-4" />
            <span>Classe</span>
          </label>
          <Select value={selectedClass} onValueChange={onClassChange}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Sélectionner une classe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les classes</SelectItem>
              {classes.map((classe) => (
                <SelectItem key={classe.id} value={classe.id}>
                  {classe.nom} - {classe.niveau}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Recherche par nom */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-edu-gray-700 flex items-center space-x-1">
            <Search className="h-4 w-4" />
            <span>Rechercher un élève</span>
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-edu-gray-400" />
            <Input
              type="text"
              placeholder="Nom ou prénom..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Filtre par statut */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-edu-gray-700 flex items-center space-x-1">
            <Users className="h-4 w-4" />
            <span>Statut de présence</span>
          </label>
          <Select value={statusFilter} onValueChange={onStatusFilterChange}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Tous les statuts" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les statuts</SelectItem>
              <SelectItem value="PRESENT">Présents</SelectItem>
              <SelectItem value="ABSENT">Absents</SelectItem>
              <SelectItem value="RETARD">Retards</SelectItem>
              <SelectItem value="JUSTIFIE">Justifiés</SelectItem>
              <SelectItem value="unmarked">Non marqués</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Indicateurs de filtres actifs */}
      <div className="mt-4 flex flex-wrap gap-2">
        {selectedClass && selectedClass !== 'all' && (
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-edu-primary-100 text-edu-primary-800">
            Classe: {classes.find(c => c.id === selectedClass)?.nom}
            <button
              onClick={() => onClassChange('all')}
              className="ml-2 hover:text-edu-primary-900"
            >
              ×
            </button>
          </div>
        )}
        {searchTerm && (
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
            Recherche: "{searchTerm}"
            <button
              onClick={() => onSearchChange('')}
              className="ml-2 hover:text-green-900"
            >
              ×
            </button>
          </div>
        )}
        {statusFilter && statusFilter !== 'all' && (
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
            Statut: {statusFilter}
            <button
              onClick={() => onStatusFilterChange('all')}
              className="ml-2 hover:text-orange-900"
            >
              ×
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AttendanceFilters;
