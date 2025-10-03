import React, { useState } from 'react';
import { Plus, Save, X, Calculator, BookOpen, User } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Textarea } from '../ui/textarea';

interface Student {
  id: string;
  nom: string;
  prenom: string;
  classe: string;
}

interface Grade {
  id?: string;
  studentId: string;
  value: number;
  maxValue: number;
  coefficient: number;
  comment?: string;
}

interface GradeEntryFormProps {
  students: Student[];
  evaluationType: string;
  subject: string;
  maxValue: number;
  coefficient: number;
  onGradesSubmit: (grades: Grade[]) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
  existingGrades?: Grade[];
}

const GradeEntryForm: React.FC<GradeEntryFormProps> = ({
  students,
  evaluationType,
  subject,
  maxValue,
  coefficient,
  onGradesSubmit,
  onCancel,
  isSubmitting = false,
  existingGrades = []
}) => {
  const [grades, setGrades] = useState<Record<string, Grade>>(() => {
    const initialGrades: Record<string, Grade> = {};
    
    students.forEach(student => {
      const existingGrade = existingGrades.find(g => g.studentId === student.id);
      initialGrades[student.id] = existingGrade || {
        studentId: student.id,
        value: 0,
        maxValue,
        coefficient,
        comment: ''
      };
    });
    
    return initialGrades;
  });

  const [bulkGrade, setBulkGrade] = useState<string>('');
  const [selectedStudents, setSelectedStudents] = useState<Set<string>>(new Set());

  // Calculer les statistiques
  const validGrades = Object.values(grades).filter(g => g.value > 0);
  const average = validGrades.length > 0 
    ? validGrades.reduce((sum, g) => sum + (g.value / g.maxValue) * 20, 0) / validGrades.length 
    : 0;
  const minGrade = validGrades.length > 0 
    ? Math.min(...validGrades.map(g => (g.value / g.maxValue) * 20)) 
    : 0;
  const maxGrade = validGrades.length > 0 
    ? Math.max(...validGrades.map(g => (g.value / g.maxValue) * 20)) 
    : 0;

  const handleGradeChange = (studentId: string, field: keyof Grade, value: any) => {
    setGrades(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [field]: field === 'value' ? Math.max(0, Math.min(maxValue, Number(value) || 0)) : value
      }
    }));
  };

  const handleStudentSelection = (studentId: string, selected: boolean) => {
    setSelectedStudents(prev => {
      const newSet = new Set(prev);
      if (selected) {
        newSet.add(studentId);
      } else {
        newSet.delete(studentId);
      }
      return newSet;
    });
  };

  const handleSelectAll = () => {
    if (selectedStudents.size === students.length) {
      setSelectedStudents(new Set());
    } else {
      setSelectedStudents(new Set(students.map(s => s.id)));
    }
  };

  const handleBulkGradeApply = () => {
    const gradeValue = Number(bulkGrade);
    if (gradeValue >= 0 && gradeValue <= maxValue && selectedStudents.size > 0) {
      setGrades(prev => {
        const updated = { ...prev };
        selectedStudents.forEach(studentId => {
          updated[studentId] = {
            ...updated[studentId],
            value: gradeValue
          };
        });
        return updated;
      });
      setBulkGrade('');
      setSelectedStudents(new Set());
    }
  };

  const handleSubmit = () => {
    const gradesList = Object.values(grades).filter(g => g.value > 0);
    onGradesSubmit(gradesList);
  };

  const isFormValid = Object.values(grades).some(g => g.value > 0);

  return (
    <div className="space-y-6">
      {/* En-tête avec informations de l'évaluation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BookOpen className="h-5 w-5 text-edu-primary-600" />
            <span>Saisie des Notes</span>
          </CardTitle>
          <CardDescription>
            <div className="flex flex-wrap items-center gap-4 mt-2">
              <Badge variant="secondary">{evaluationType}</Badge>
              <Badge variant="outline">{subject}</Badge>
              <span className="text-sm">Note sur {maxValue}</span>
              <span className="text-sm">Coefficient {coefficient}</span>
            </div>
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Statistiques en temps réel */}
      {validGrades.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calculator className="h-5 w-5 text-edu-primary-600" />
              <span>Statistiques</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-edu-primary-600">
                  {validGrades.length}
                </div>
                <div className="text-sm text-edu-gray-600">Notes saisies</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {average.toFixed(1)}/20
                </div>
                <div className="text-sm text-edu-gray-600">Moyenne</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">
                  {minGrade.toFixed(1)}/20
                </div>
                <div className="text-sm text-edu-gray-600">Minimum</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {maxGrade.toFixed(1)}/20
                </div>
                <div className="text-sm text-edu-gray-600">Maximum</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Saisie en lot */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Saisie en Lot</CardTitle>
          <CardDescription>
            Appliquer la même note à plusieurs élèves sélectionnés
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={handleSelectAll}
              className="flex items-center space-x-2"
            >
              <span>
                {selectedStudents.size === students.length ? 'Désélectionner tout' : 'Sélectionner tout'}
              </span>
            </Button>
            <Input
              type="number"
              placeholder={`Note sur ${maxValue}`}
              value={bulkGrade}
              onChange={(e) => setBulkGrade(e.target.value)}
              min="0"
              max={maxValue}
              className="w-32"
            />
            <Button
              onClick={handleBulkGradeApply}
              disabled={!bulkGrade || selectedStudents.size === 0}
              size="sm"
            >
              Appliquer ({selectedStudents.size})
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Liste des élèves */}
      <Card>
        <CardHeader>
          <CardTitle>Élèves ({students.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {students.map((student) => {
              const grade = grades[student.id];
              const percentage = grade.value > 0 ? (grade.value / grade.maxValue) * 100 : 0;
              const gradeOn20 = grade.value > 0 ? (grade.value / grade.maxValue) * 20 : 0;
              
              return (
                <div
                  key={student.id}
                  className={`p-4 border rounded-lg transition-colors ${
                    selectedStudents.has(student.id) 
                      ? 'border-edu-primary-300 bg-edu-primary-50' 
                      : 'border-edu-gray-200 hover:border-edu-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    {/* Sélection */}
                    <input
                      type="checkbox"
                      checked={selectedStudents.has(student.id)}
                      onChange={(e) => handleStudentSelection(student.id, e.target.checked)}
                      className="h-4 w-4 text-edu-primary-600 rounded"
                    />

                    {/* Informations élève */}
                    <div className="flex items-center space-x-3 flex-1">
                      <User className="h-8 w-8 text-edu-gray-400" />
                      <div>
                        <div className="font-medium text-edu-gray-900">
                          {student.prenom} {student.nom}
                        </div>
                        <div className="text-sm text-edu-gray-600">
                          {student.classe}
                        </div>
                      </div>
                    </div>

                    {/* Saisie note */}
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-2">
                        <Input
                          type="number"
                          value={grade.value || ''}
                          onChange={(e) => handleGradeChange(student.id, 'value', e.target.value)}
                          placeholder="0"
                          min="0"
                          max={maxValue}
                          className="w-20 text-center"
                        />
                        <span className="text-sm text-edu-gray-600">/ {maxValue}</span>
                      </div>

                      {/* Note sur 20 */}
                      {grade.value > 0 && (
                        <div className="text-right">
                          <div className={`text-lg font-semibold ${
                            gradeOn20 >= 16 ? 'text-green-600' :
                            gradeOn20 >= 12 ? 'text-blue-600' :
                            gradeOn20 >= 10 ? 'text-orange-600' : 'text-red-600'
                          }`}>
                            {gradeOn20.toFixed(1)}/20
                          </div>
                          <div className="text-xs text-edu-gray-500">
                            {percentage.toFixed(0)}%
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Commentaire */}
                  <div className="mt-3">
                    <Textarea
                      placeholder="Commentaire (optionnel)"
                      value={grade.comment || ''}
                      onChange={(e) => handleGradeChange(student.id, 'comment', e.target.value)}
                      className="w-full text-sm"
                      rows={2}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={onCancel}
          disabled={isSubmitting}
          className="flex items-center space-x-2"
        >
          <X className="h-4 w-4" />
          <span>Annuler</span>
        </Button>

        <div className="flex items-center space-x-3">
          <span className="text-sm text-edu-gray-600">
            {validGrades.length} note(s) saisie(s) sur {students.length}
          </span>
          <Button
            onClick={handleSubmit}
            disabled={!isFormValid || isSubmitting}
            className="flex items-center space-x-2 bg-edu-primary-600 hover:bg-edu-primary-700"
          >
            <Save className={`h-4 w-4 ${isSubmitting ? 'animate-pulse' : ''}`} />
            <span>{isSubmitting ? 'Sauvegarde...' : 'Sauvegarder'}</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default GradeEntryForm;
