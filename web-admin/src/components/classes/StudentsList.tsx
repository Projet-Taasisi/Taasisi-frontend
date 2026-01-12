import React, { useState } from 'react';
import { Plus, Search, Edit, User, Mail, Phone, Calendar, MoreVertical, UserPlus, UserMinus } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/DropdownMenu';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/Dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/Select';
import { Alert, AlertDescription } from '../ui/Alert';

import type { Student } from '../../hooks/admin-ecole/useStudents';

interface LocalStudentExtras {
  moyenneGenerale?: number;
  absences: number;
  retards: number;
  fraisPaies: boolean;
}

type ExtendedStudent = Student & LocalStudentExtras;

interface StudentsListProps {
  classId: string;
  className: string;
  students: ExtendedStudent[];
  onAddStudent: (student: Omit<ExtendedStudent, 'id'>) => Promise<void>;
  onEditStudent: (studentId: string, student: Partial<ExtendedStudent>) => Promise<void>;
  onRemoveStudent: (studentId: string) => Promise<void>;
  onTransferStudent: (studentId: string, newClassId: string) => Promise<void>;
  availableClasses: Array<{ id: string; nom: string }>;
  maxCapacity: number;
  currentUserRole: string;
}

const StudentsList: React.FC<StudentsListProps> = ({
  classId,
  className,
  students,
  onAddStudent,
  onRemoveStudent,
  onTransferStudent,
  availableClasses,
  maxCapacity,
  currentUserRole
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<ExtendedStudent | null>(null);
  const [showTransferDialog, setShowTransferDialog] = useState(false);
  const [transferTargetClass, setTransferTargetClass] = useState('');

  // Formulaire d'ajout d'élève
  const [newStudent, setNewStudent] = useState({
    lastName: '',
    firstName: '',
    dateOfBirth: '',
    gender: 'M' as 'M' | 'F',
    address: '',
    phone: '',
    email: '',
    parentName: '',
    parentPhone: '',
    parentRelation: 'PARENT'
  });

  // Filtrer les étudiants
  const filteredStudents = students.filter(student => {
    // Filtre par recherche
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      const fullName = `${student.firstName} ${student.lastName}`.toLowerCase();
      if (!fullName.includes(searchLower)) return false;
    }
    
    // Filtre par statut
    if (statusFilter !== 'all' && student.status !== statusFilter) return false;
    
    return true;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-yellow-100 text-yellow-800';
      case 'transferred': return 'bg-blue-100 text-blue-800';
      case 'graduated': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    const labels = {
      'active': 'Actif',
      'inactive': 'Inactif',
      'transferred': 'Transféré',
      'graduated': 'Diplômé'
    };
    return labels[status as keyof typeof labels] || status;
  };

  const canModifyStudents = ['SECRETAIRE', 'DIRECTEUR', 'ADMIN_ECOLE', 'SUPERADMIN'].includes(currentUserRole);
  const canTransferStudents = ['DIRECTEUR', 'ADMIN_ECOLE', 'SUPERADMIN'].includes(currentUserRole);

  const handleAddStudent = async () => {
    try {
      const studentData: Omit<ExtendedStudent, 'id'> = {
        ...newStudent,
        enrollmentDate: new Date().toISOString().split('T')[0],
        status: 'active' as const,
        fraisPaies: false,
        absences: 0,
        retards: 0,
        className,
        studentNumber: `STUD-${Date.now()}` // Mock student number
      };
      
      await onAddStudent(studentData);
      setShowAddForm(false);
      setNewStudent({
        lastName: '',
        firstName: '',
        dateOfBirth: '',
        gender: 'M',
        address: '',
        phone: '',
        email: '',
        parentName: '',
        parentPhone: '',
        parentRelation: 'PARENT'
      });
    } catch (error) {
      console.error('Erreur lors de l\'ajout:', error);
    }
  };

  const handleTransferStudent = async () => {
    if (!selectedStudent || !transferTargetClass) return;
    
    try {
      await onTransferStudent(selectedStudent.id, transferTargetClass);
      setShowTransferDialog(false);
      setSelectedStudent(null);
      setTransferTargetClass('');
    } catch (error) {
      console.error('Erreur lors du transfert:', error);
    }
  };

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  };

  return (
    <div className="space-y-6">
      {/* En-tête avec statistiques */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5 text-edu-primary-600" />
                <span>Élèves de {className}</span>
              </CardTitle>
              <CardDescription>
                {students.length}/{maxCapacity} élèves inscrits
              </CardDescription>
            </div>
            
            {canModifyStudents && (
              <Dialog open={showAddForm} onOpenChange={setShowAddForm}>
                <DialogTrigger>
                  <Button 
                    className="flex items-center space-x-2 bg-edu-primary-600 hover:bg-edu-primary-700 text-white"
                    onClick={() => setShowAddForm(true)}
                  >
                    <Plus className="h-4 w-4" />
                    <span>Inscrire un élève</span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Ajouter un Élève</DialogTitle>
                    <DialogDescription>
                      Inscrivez un nouvel élève dans la classe {className}
                    </DialogDescription>
                  </DialogHeader>
                  
                  <div className="space-y-4">
                    {/* Informations personnelles */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-edu-gray-700">Nom *</label>
                        <Input
                          value={newStudent.lastName}
                          onChange={(e) => setNewStudent(prev => ({ ...prev, lastName: e.target.value }))}
                          placeholder="Nom de famille"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-edu-gray-700">Prénom *</label>
                        <Input
                          value={newStudent.firstName}
                          onChange={(e) => setNewStudent(prev => ({ ...prev, firstName: e.target.value }))}
                          placeholder="Prénom"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-edu-gray-700">Date de naissance *</label>
                        <Input
                          type="date"
                          value={newStudent.dateOfBirth}
                          onChange={(e) => setNewStudent(prev => ({ ...prev, dateOfBirth: e.target.value }))}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-edu-gray-700">Genre *</label>
                        <Select 
                          value={newStudent.gender} 
                          onValueChange={(value) => setNewStudent(prev => ({ ...prev, gender: value as 'M' | 'F' }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="M">Masculin</SelectItem>
                            <SelectItem value="F">Féminin</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-edu-gray-700">Adresse</label>
                      <Input
                        value={newStudent.address}
                        onChange={(e) => setNewStudent(prev => ({ ...prev, address: e.target.value }))}
                        placeholder="Adresse complète"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-edu-gray-700">Téléphone</label>
                        <Input
                          value={newStudent.phone}
                          onChange={(e) => setNewStudent(prev => ({ ...prev, phone: e.target.value }))}
                          placeholder="+243 xxx xxx xxx"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-edu-gray-700">Email</label>
                        <Input
                          type="email"
                          value={newStudent.email}
                          onChange={(e) => setNewStudent(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="email@exemple.com"
                        />
                      </div>
                    </div>
                    
                    {/* Informations du tuteur */}
                    <div className="border-t pt-4">
                      <h4 className="font-medium text-edu-gray-900 mb-3">Informations du Parent/Tuteur</h4>
                      <div className="grid grid-cols-1 gap-4">
                        <div>
                          <label className="text-sm font-medium text-edu-gray-700">Nom complet du parent *</label>
                          <Input
                            value={newStudent.parentName}
                            onChange={(e) => setNewStudent(prev => ({ ...prev, parentName: e.target.value }))}
                            placeholder="Nom complet du parent"
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 mt-4">
                        <div>
                          <label className="text-sm font-medium text-edu-gray-700">Téléphone parent *</label>
                          <Input
                            value={newStudent.parentPhone}
                            onChange={(e) => setNewStudent(prev => ({ ...prev, parentPhone: e.target.value }))}
                            placeholder="+243 xxx xxx xxx"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-edu-gray-700">Relation</label>
                          <Select 
                            value={newStudent.parentRelation} 
                            onValueChange={(value) => setNewStudent(prev => ({ ...prev, parentRelation: value }))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="PARENT">Parent</SelectItem>
                              <SelectItem value="TUTEUR">Tuteur</SelectItem>
                              <SelectItem value="GRAND_PARENT">Grand-parent</SelectItem>
                              <SelectItem value="ONCLE_TANTE">Oncle/Tante</SelectItem>
                              <SelectItem value="AUTRE">Autre</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <label className="text-sm font-medium text-edu-gray-700">Email du parent</label>
                      <Input
                        type="email"
                        value={newStudent.email}
                        onChange={(e) => setNewStudent(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="email@exemple.com"
                      />
                    </div>
                    
                    <div className="flex justify-end space-x-2 pt-4">
                      <Button variant="outline" onClick={() => setShowAddForm(false)}>
                        Annuler
                      </Button>
                      <Button 
                        onClick={handleAddStudent}
                        disabled={!newStudent.lastName || !newStudent.firstName || !newStudent.dateOfBirth || !newStudent.parentName}
                      >
                        Ajouter l'élève
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {students.filter(s => s.status === 'active').length}
              </div>
              <div className="text-sm text-edu-gray-600">Actifs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {students.filter(s => s.status === 'inactive').length}
              </div>
              <div className="text-sm text-edu-gray-600">Inactifs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {students.filter(s => !s.fraisPaies).length}
              </div>
              <div className="text-sm text-edu-gray-600">Frais impayés</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-edu-primary-600">
                {Math.round((students.filter(s => s.moyenneGenerale && s.moyenneGenerale >= 10).length / students.length) * 100) || 0}%
              </div>
              <div className="text-sm text-edu-gray-600">Taux réussite</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filtres */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-edu-gray-400" />
                <Input
                  placeholder="Rechercher un élève..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-full md:w-48">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Tous les statuts" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="active">Actifs</SelectItem>
                  <SelectItem value="inactive">Inactifs</SelectItem>
                  <SelectItem value="transferred">Transférés</SelectItem>
                  <SelectItem value="graduated">Diplômés</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Liste des élèves */}
      <Card>
        <CardHeader>
          <CardTitle>
            Élèves ({filteredStudents.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {filteredStudents.length === 0 ? (
            <div className="text-center py-12">
              <User className="h-12 w-12 text-edu-gray-400 mx-auto mb-4" />
              <p className="text-edu-gray-600">
                {searchTerm || statusFilter !== 'all' 
                  ? 'Aucun élève trouvé avec les filtres actuels'
                  : 'Aucun élève inscrit dans cette classe'
                }
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredStudents.map((student) => (
                <div key={student.id} className="p-4 border rounded-lg hover:shadow-sm transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-edu-primary-100 rounded-full flex items-center justify-center">
                        <User className="h-6 w-6 text-edu-primary-600" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <h4 className="font-medium text-edu-gray-900">
                            {student.firstName} {student.lastName}
                          </h4>
                          <Badge className={getStatusColor(student.status)}>
                            {getStatusLabel(student.status)}
                          </Badge>
                          {!student.fraisPaies && (
                            <Badge variant="outline" className="text-red-600 border-red-600">
                              Frais impayés
                            </Badge>
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-4 mt-1 text-sm text-edu-gray-600">
                          <span className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{calculateAge(student.dateOfBirth)} ans</span>
                          </span>
                          {student.phone && (
                            <span className="flex items-center space-x-1">
                              <Phone className="h-4 w-4" />
                              <span>{student.phone}</span>
                            </span>
                          )}
                          {student.email && (
                            <span className="flex items-center space-x-1">
                              <Mail className="h-4 w-4" />
                              <span>{student.email}</span>
                            </span>
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-4 mt-2 text-sm">
                          {student.moyenneGenerale && (
                            <span className={`font-medium ${
                              student.moyenneGenerale >= 16 ? 'text-green-600' :
                              student.moyenneGenerale >= 12 ? 'text-blue-600' :
                              student.moyenneGenerale >= 10 ? 'text-orange-600' : 'text-red-600'
                            }`}>
                              Moyenne: {student.moyenneGenerale.toFixed(1)}/20
                            </span>
                          )}
                          <span className="text-edu-gray-600">
                            Absences: {student.absences}
                          </span>
                          <span className="text-edu-gray-600">
                            Retards: {student.retards}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {canModifyStudents && (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Edit className="h-4 w-4 mr-2" />
                            Modifier
                          </DropdownMenuItem>
                          {canTransferStudents && (
                            <DropdownMenuItem 
                              onClick={() => {
                                setSelectedStudent(student);
                                setShowTransferDialog(true);
                              }}
                            >
                              <UserPlus className="h-4 w-4 mr-2" />
                              Transférer
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem 
                            onClick={() => onRemoveStudent(student.id)}
                            className="text-red-600"
                          >
                            <UserMinus className="h-4 w-4 mr-2" />
                            Retirer de la classe
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </div>
                  
                  {/* Informations du tuteur */}
                  <div className="mt-3 pt-3 border-t bg-edu-gray-50 rounded p-3">
                    <div className="text-sm">
                      <span className="font-medium text-edu-gray-700">Tuteur: </span>
                      <span className="text-edu-gray-900">
                        {student.parentName}
                      </span>
                      <span className="ml-4 text-edu-gray-600">
                        {student.parentPhone}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dialog de transfert */}
      <Dialog open={showTransferDialog} onOpenChange={setShowTransferDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Transférer l'Élève</DialogTitle>
            <DialogDescription>
              Transférer {selectedStudent?.firstName} {selectedStudent?.lastName} vers une autre classe
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-edu-gray-700">Classe de destination</label>
              <Select value={transferTargetClass} onValueChange={setTransferTargetClass}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner une classe" />
                </SelectTrigger>
                <SelectContent>
                  {availableClasses.filter(c => c.id !== classId).map((classe) => (
                    <SelectItem key={classe.id} value={classe.id}>
                      {classe.nom}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <Alert>
              <AlertDescription>
                Cette action transférera définitivement l'élève vers la classe sélectionnée.
              </AlertDescription>
            </Alert>
            
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowTransferDialog(false)}>
                Annuler
              </Button>
              <Button 
                onClick={handleTransferStudent}
                disabled={!transferTargetClass}
              >
                Confirmer le transfert
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default StudentsList;
