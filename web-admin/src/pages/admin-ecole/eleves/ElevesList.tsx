import React, { useState } from 'react';
import { Search, Users, Eye, Edit, Trash2, Plus, FileText } from 'lucide-react';
import AdminEcoleCard from '../../../components/ui/admin-ecole/AdminEcoleCard';
import AdminEcoleButton from '../../../components/ui/admin-ecole/AdminEcoleButton';
import AdminEcoleBadge from '../../../components/ui/admin-ecole/AdminEcoleBadge';

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'M' | 'F';
  class: string;
  status: 'active' | 'pending' | 'suspended' | 'graduated';
  parentName: string;
  parentPhone: string;
  enrollmentDate: string;
  photo?: string;
}

interface ElevesListProps {
  onEdit?: (student: Student) => void;
  onView?: (student: Student) => void;
  onDelete?: (student: Student) => void;
  onAdd?: () => void;
  onAddDocument?: () => void;
}

const ElevesList: React.FC<ElevesListProps> = ({
  onEdit,
  onView,
  onDelete,
  onAdd,
  onAddDocument
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  // Données fictives pour les élèves
  const mockStudents: Student[] = [
    {
      id: '1',
      firstName: 'Marie',
      lastName: 'Kabongo',
      dateOfBirth: '2010-03-15',
      gender: 'F',
      class: '6ème A',
      status: 'active',
      parentName: 'Jean Kabongo',
      parentPhone: '+243 812 345 678',
      enrollmentDate: '2024-09-01'
    },
    {
      id: '2',
      firstName: 'Jean-Baptiste',
      lastName: 'Mukendi',
      dateOfBirth: '2009-07-22',
      gender: 'M',
      class: '4ème B',
      status: 'active',
      parentName: 'Paul Mukendi',
      parentPhone: '+243 823 456 789',
      enrollmentDate: '2024-09-01'
    },
    {
      id: '3',
      firstName: 'Grace',
      lastName: 'Tshimanga',
      dateOfBirth: '2011-01-10',
      gender: 'F',
      class: '5ème C',
      status: 'pending',
      parentName: 'Marie Tshimanga',
      parentPhone: '+243 834 567 890',
      enrollmentDate: '2024-09-15'
    },
    {
      id: '4',
      firstName: 'David',
      lastName: 'Mbuyi',
      dateOfBirth: '2008-11-05',
      gender: 'M',
      class: '3ème A',
      status: 'active',
      parentName: 'Joseph Mbuyi',
      parentPhone: '+243 845 678 901',
      enrollmentDate: '2024-09-01'
    }
  ];

  const classes = ['6ème A', '6ème B', '5ème A', '5ème B', '5ème C', '4ème A', '4ème B', '3ème A', '3ème B'];

  const getStatusBadge = (status: Student['status']) => {
    const statusConfig = {
      active: { variant: 'success' as const, label: 'Actif', dot: true },
      pending: { variant: 'warning' as const, label: 'En attente', dot: true },
      suspended: { variant: 'error' as const, label: 'Suspendu', dot: true },
      graduated: { variant: 'info' as const, label: 'Diplômé', dot: true }
    };

    const config = statusConfig[status];
    return (
      <AdminEcoleBadge variant={config.variant}>
        {config.label}
      </AdminEcoleBadge>
    );
  };

  const filteredStudents = mockStudents.filter(student => {
    const matchesSearch = 
      student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.parentName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesClass = !selectedClass || student.class === selectedClass;
    const matchesStatus = !selectedStatus || student.status === selectedStatus;

    return matchesSearch && matchesClass && matchesStatus;
  });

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
      {/* Filtres et recherche */}
      <AdminEcoleCard>
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Barre de recherche */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted h-5 w-5" />
              <input
                type="text"
                placeholder="Rechercher un élève (nom, prénom, parent)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
              />
            </div>
          </div>

          {/* Filtres */}
          <div className="flex gap-3">
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
            >
              <option value="">Toutes les classes</option>
              {classes.map(className => (
                <option key={className} value={className}>{className}</option>
              ))}
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
            >
              <option value="">Tous les statuts</option>
              <option value="active">Actif</option>
              <option value="pending">En attente</option>
              <option value="suspended">Suspendu</option>
              <option value="graduated">Diplômé</option>
            </select>

            {onAdd && (
              <AdminEcoleButton onClick={onAdd} icon={Plus}>
                Ajouter
              </AdminEcoleButton>
            )}
            
            {onAddDocument && (
              <AdminEcoleButton onClick={onAddDocument} icon={FileText} variant="outline">
                Ajouter un document
              </AdminEcoleButton>
            )}
          </div>
        </div>
      </AdminEcoleCard>

      {/* Résultats */}
      <AdminEcoleCard 
        title={`Liste des Élèves (${filteredStudents.length})`}
        icon={Users}
      >
        {filteredStudents.length === 0 ? (
          <div className="text-center py-12">
            <Users className="mx-auto h-12 w-12 text-text-muted" />
            <h3 className="mt-2 text-sm font-medium text-text">Aucun élève trouvé</h3>
            <p className="mt-1 text-sm text-text-muted">
              {searchTerm || selectedClass || selectedStatus 
                ? 'Essayez de modifier vos critères de recherche.'
                : 'Commencez par ajouter des élèves à votre école.'
              }
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border">
              <thead className="bg-surface-variant">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                    Élève
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                    Classe
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                    Âge
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                    Parent/Tuteur
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-surface divide-y divide-border">
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-surface-variant">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                            <span className="text-sm font-medium text-primary-700">
                              {student.firstName[0]}{student.lastName[0]}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-text">
                            {student.firstName} {student.lastName}
                          </div>
                          <div className="text-sm text-text-muted">
                            {student.gender === 'M' ? 'Masculin' : 'Féminin'}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-text">{student.class}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-text">{calculateAge(student.dateOfBirth)} ans</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-text">{student.parentName}</div>
                      <div className="text-sm text-text-muted">{student.parentPhone}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(student.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        {onView && (
                          <AdminEcoleButton
                            variant="ghost"
                            size="sm"
                            icon={Eye}
                            onClick={() => onView(student)}
                          >
                            Voir
                          </AdminEcoleButton>
                        )}
                        {onEdit && (
                          <AdminEcoleButton
                            variant="ghost"
                            size="sm"
                            icon={Edit}
                            onClick={() => onEdit(student)}
                          >
                            Modifier
                          </AdminEcoleButton>
                        )}
                        {onDelete && (
                          <AdminEcoleButton
                            variant="ghost"
                            size="sm"
                            icon={Trash2}
                            onClick={() => onDelete(student)}
                          >
                            Supprimer
                          </AdminEcoleButton>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </AdminEcoleCard>
    </div>
  );
};

export default ElevesList;
