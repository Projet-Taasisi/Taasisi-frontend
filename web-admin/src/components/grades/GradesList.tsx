import React, { useState } from 'react';
import { Edit, Trash2, Eye, FileText, Download, MoreVertical, Calendar, User, BookOpen } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Alert, AlertDescription } from '../ui/alert';

interface Grade {
  id: string;
  studentId: string;
  studentName: string;
  studentClass: string;
  value: number;
  maxValue: number;
  coefficient: number;
  comment?: string;
  createdAt: string;
  updatedAt?: string;
  createdBy: string;
}

interface Evaluation {
  id: string;
  title: string;
  type: 'INTERROGATION' | 'DEVOIR' | 'EXAMEN' | 'TRAVAIL_PRATIQUE' | 'PROJET';
  subject: string;
  date: string;
  maxValue: number;
  coefficient: number;
  status: 'DRAFT' | 'PUBLISHED' | 'CLOSED';
  grades: Grade[];
  createdBy: string;
  createdAt: string;
}

interface GradesListProps {
  evaluations: Evaluation[];
  onEditEvaluation: (evaluation: Evaluation) => void;
  onDeleteEvaluation: (evaluationId: string) => void;
  onViewDetails: (evaluation: Evaluation) => void;
  onExportGrades: (evaluation: Evaluation) => void;
  currentUserRole: string;
  loading?: boolean;
}

const GradesList: React.FC<GradesListProps> = ({
  evaluations,
  onEditEvaluation,
  onDeleteEvaluation,
  onViewDetails,
  onExportGrades,
  currentUserRole,
  loading = false
}) => {
  const [selectedEvaluation, setSelectedEvaluation] = useState<string | null>(null);

  const getTypeLabel = (type: string) => {
    const labels = {
      'INTERROGATION': 'Interrogation',
      'DEVOIR': 'Devoir',
      'EXAMEN': 'Examen',
      'TRAVAIL_PRATIQUE': 'Travail Pratique',
      'PROJET': 'Projet'
    };
    return labels[type as keyof typeof labels] || type;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'DRAFT': return 'bg-gray-100 text-gray-800';
      case 'PUBLISHED': return 'bg-green-100 text-green-800';
      case 'CLOSED': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    const labels = {
      'DRAFT': 'Brouillon',
      'PUBLISHED': 'Publié',
      'CLOSED': 'Clôturé'
    };
    return labels[status as keyof typeof labels] || status;
  };

  const calculateStats = (grades: Grade[]) => {
    if (grades.length === 0) return { average: 0, min: 0, max: 0, count: 0 };
    
    const validGrades = grades.filter(g => g.value > 0);
    if (validGrades.length === 0) return { average: 0, min: 0, max: 0, count: 0 };
    
    const gradesOn20 = validGrades.map(g => (g.value / g.maxValue) * 20);
    const average = gradesOn20.reduce((sum, grade) => sum + grade, 0) / gradesOn20.length;
    const min = Math.min(...gradesOn20);
    const max = Math.max(...gradesOn20);
    
    return { average, min, max, count: validGrades.length };
  };

  const canEdit = (evaluation: Evaluation) => {
    return ['ENSEIGNANT', 'TITULAIRE', 'DIRECTEUR_ETUDES', 'DIRECTEUR', 'ADMIN_ECOLE', 'SUPERADMIN'].includes(currentUserRole) 
           && evaluation.status !== 'CLOSED';
  };

  const canDelete = (evaluation: Evaluation) => {
    return ['DIRECTEUR_ETUDES', 'DIRECTEUR', 'ADMIN_ECOLE', 'SUPERADMIN'].includes(currentUserRole) 
           && evaluation.status === 'DRAFT';
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map(i => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-4 bg-gray-200 rounded w-1/3"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </CardHeader>
            <CardContent>
              <div className="h-20 bg-gray-200 rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (evaluations.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-12">
          <FileText className="h-12 w-12 text-edu-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-edu-gray-900 mb-2">
            Aucune évaluation trouvée
          </h3>
          <p className="text-edu-gray-600">
            Créez votre première évaluation pour commencer à saisir des notes.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {evaluations.map((evaluation) => {
        const stats = calculateStats(evaluation.grades);
        const isExpanded = selectedEvaluation === evaluation.id;
        
        return (
          <Card key={evaluation.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <CardTitle className="flex items-center space-x-3">
                    <BookOpen className="h-5 w-5 text-edu-primary-600" />
                    <span>{evaluation.title}</span>
                    <Badge className={getStatusColor(evaluation.status)}>
                      {getStatusLabel(evaluation.status)}
                    </Badge>
                  </CardTitle>
                  <CardDescription className="mt-2">
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="flex items-center space-x-1">
                        <FileText className="h-4 w-4" />
                        <span>{getTypeLabel(evaluation.type)}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <BookOpen className="h-4 w-4" />
                        <span>{evaluation.subject}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(evaluation.date).toLocaleDateString('fr-FR')}</span>
                      </span>
                      <span>Note sur {evaluation.maxValue}</span>
                      <span>Coefficient {evaluation.coefficient}</span>
                    </div>
                  </CardDescription>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedEvaluation(isExpanded ? null : evaluation.id)}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onViewDetails(evaluation)}>
                        <Eye className="h-4 w-4 mr-2" />
                        Voir les détails
                      </DropdownMenuItem>
                      {canEdit(evaluation) && (
                        <DropdownMenuItem onClick={() => onEditEvaluation(evaluation)}>
                          <Edit className="h-4 w-4 mr-2" />
                          Modifier
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem onClick={() => onExportGrades(evaluation)}>
                        <Download className="h-4 w-4 mr-2" />
                        Exporter
                      </DropdownMenuItem>
                      {canDelete(evaluation) && (
                        <DropdownMenuItem 
                          onClick={() => onDeleteEvaluation(evaluation.id)}
                          className="text-red-600"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Supprimer
                        </DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              {/* Statistiques rapides */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-edu-primary-600">
                    {stats.count}
                  </div>
                  <div className="text-sm text-edu-gray-600">Notes saisies</div>
                </div>
                {stats.count > 0 && (
                  <>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">
                        {stats.average.toFixed(1)}/20
                      </div>
                      <div className="text-sm text-edu-gray-600">Moyenne</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-600">
                        {stats.min.toFixed(1)}/20
                      </div>
                      <div className="text-sm text-edu-gray-600">Minimum</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">
                        {stats.max.toFixed(1)}/20
                      </div>
                      <div className="text-sm text-edu-gray-600">Maximum</div>
                    </div>
                  </>
                )}
              </div>

              {/* Détails étendus */}
              {isExpanded && (
                <div className="border-t pt-4">
                  <h4 className="font-medium text-edu-gray-900 mb-3">
                    Notes détaillées ({evaluation.grades.length})
                  </h4>
                  
                  {evaluation.grades.length === 0 ? (
                    <Alert>
                      <AlertDescription>
                        Aucune note n'a encore été saisie pour cette évaluation.
                      </AlertDescription>
                    </Alert>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {evaluation.grades.map((grade) => {
                        const gradeOn20 = (grade.value / grade.maxValue) * 20;
                        return (
                          <div key={grade.id} className="flex items-center justify-between p-3 bg-edu-gray-50 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <User className="h-4 w-4 text-edu-gray-400" />
                              <div>
                                <div className="font-medium text-edu-gray-900">
                                  {grade.studentName}
                                </div>
                                <div className="text-sm text-edu-gray-600">
                                  {grade.studentClass}
                                </div>
                              </div>
                            </div>
                            
                            <div className="text-right">
                              <div className={`text-lg font-semibold ${
                                gradeOn20 >= 16 ? 'text-green-600' :
                                gradeOn20 >= 12 ? 'text-blue-600' :
                                gradeOn20 >= 10 ? 'text-orange-600' : 'text-red-600'
                              }`}>
                                {grade.value}/{grade.maxValue}
                              </div>
                              <div className="text-sm text-edu-gray-500">
                                {gradeOn20.toFixed(1)}/20
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                  
                  <div className="mt-4 pt-3 border-t text-sm text-edu-gray-600">
                    <div className="flex justify-between">
                      <span>Créé par: {evaluation.createdBy}</span>
                      <span>Le: {new Date(evaluation.createdAt).toLocaleDateString('fr-FR')}</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default GradesList;
