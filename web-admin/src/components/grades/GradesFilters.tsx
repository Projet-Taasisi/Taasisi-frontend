import React from 'react';
import { Search, Filter, BookOpen, Calendar, Users, FileText } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface GradesFiltersProps {
  selectedClass: string;
  selectedSubject: string;
  selectedType: string;
  selectedPeriod: string;
  searchTerm: string;
  dateRange: {
    from?: Date;
    to?: Date;
  };
  onClassChange: (classId: string) => void;
  onSubjectChange: (subject: string) => void;
  onTypeChange: (type: string) => void;
  onPeriodChange: (period: string) => void;
  onSearchChange: (term: string) => void;
  onDateRangeChange: (range: { from?: Date; to?: Date }) => void;
  onClearFilters: () => void;
  classes: Array<{ id: string; nom: string; niveau: string }>;
  subjects: string[];
  periods: Array<{ id: string; nom: string; dateDebut: string; dateFin: string }>;
}

const GradesFilters: React.FC<GradesFiltersProps> = ({
  selectedClass,
  selectedSubject,
  selectedType,
  selectedPeriod,
  searchTerm,
  dateRange,
  onClassChange,
  onSubjectChange,
  onTypeChange,
  onPeriodChange,
  onSearchChange,
  onDateRangeChange,
  onClearFilters,
  classes,
  subjects,
  periods
}) => {
  const evaluationTypes = [
    { value: 'INTERROGATION', label: 'Interrogation' },
    { value: 'DEVOIR', label: 'Devoir' },
    { value: 'EXAMEN', label: 'Examen' },
    { value: 'TRAVAIL_PRATIQUE', label: 'Travail Pratique' },
    { value: 'PROJET', label: 'Projet' }
  ];

  const hasActiveFilters = selectedClass !== 'all' || 
                          selectedSubject !== 'all' || 
                          selectedType !== 'all' || 
                          selectedPeriod !== 'all' || 
                          searchTerm.length > 0 ||
                          dateRange.from || dateRange.to;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-edu-gray-200 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-edu-primary-600" />
          <h3 className="text-lg font-semibold text-edu-gray-900">Filtres</h3>
          {hasActiveFilters && (
            <span className="bg-edu-primary-100 text-edu-primary-700 text-xs px-2 py-1 rounded-full">
              Actifs
            </span>
          )}
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={onClearFilters}
          disabled={!hasActiveFilters}
        >
          Réinitialiser
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Filtre par classe */}
        <div className="space-y-2">
          <label className="flex items-center text-sm font-medium text-edu-gray-700">
            <Users className="h-4 w-4 mr-2" />
            Classe
          </label>
          <Select value={selectedClass} onValueChange={onClassChange}>
            <SelectTrigger>
              <SelectValue placeholder="Toutes les classes" />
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

        {/* Filtre par matière */}
        <div className="space-y-2">
          <label className="flex items-center text-sm font-medium text-edu-gray-700">
            <BookOpen className="h-4 w-4 mr-2" />
            Matière
          </label>
          <Select value={selectedSubject} onValueChange={onSubjectChange}>
            <SelectTrigger>
              <SelectValue placeholder="Toutes les matières" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les matières</SelectItem>
              {subjects.map((subject) => (
                <SelectItem key={subject} value={subject}>
                  {subject}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Filtre par type d'évaluation */}
        <div className="space-y-2">
          <label className="flex items-center text-sm font-medium text-edu-gray-700">
            <FileText className="h-4 w-4 mr-2" />
            Type d'évaluation
          </label>
          <Select value={selectedType} onValueChange={onTypeChange}>
            <SelectTrigger>
              <SelectValue placeholder="Tous les types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les types</SelectItem>
              {evaluationTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Filtre par période */}
        <div className="space-y-2">
          <label className="flex items-center text-sm font-medium text-edu-gray-700">
            <Calendar className="h-4 w-4 mr-2" />
            Période
          </label>
          <Select value={selectedPeriod} onValueChange={onPeriodChange}>
            <SelectTrigger>
              <SelectValue placeholder="Toutes les périodes" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les périodes</SelectItem>
              {periods.map((period) => (
                <SelectItem key={period.id} value={period.id}>
                  {period.nom}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Barre de recherche */}
      <div className="space-y-2">
        <label className="flex items-center text-sm font-medium text-edu-gray-700">
          <Search className="h-4 w-4 mr-2" />
          Recherche
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-edu-gray-400" />
          <Input
            placeholder="Rechercher par nom d'élève, matière..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>
    </div>
  );
};

export default GradesFilters;
