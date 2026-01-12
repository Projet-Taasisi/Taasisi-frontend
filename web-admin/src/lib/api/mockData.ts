// Mock data pour le développement local
import type { User, School, Student, Attendance } from './client';

export const mockUser: User = {
  id: '1',
  lastName: 'Administrateur',
  firstName: 'Test',
  telephone: '+243123456789',
  role: 'ADMINISTRATEUR',
  schoolId: 'school-1'
};

export const mockSchools: School[] = [
  {
    id: 'school-1',
    nom: 'École Primaire Saint-Joseph',
    adresse: '123 Avenue de la Paix, Kinshasa',
    telephone: '+243987654321',
    email: 'contact@saint-joseph.cd'
  },
  {
    id: 'school-2',
    nom: 'Collège Notre-Dame',
    adresse: '456 Boulevard Lumumba, Lubumbashi',
    telephone: '+243876543210',
    email: 'info@notre-dame.cd'
  }
];

export const mockClasses = [
  { id: 'class-1', className: '6ème A' },
  { id: 'class-2', className: '6ème B' },
  { id: 'class-3', className: '5ème A' },
  { id: 'class-4', className: '5ème B' },
  { id: 'class-5', className: '4ème A' },
  { id: 'class-6', className: '4ème B' },
  { id: 'class-7', className: '3ème A' },
  { id: 'class-8', className: '3ème B' }
];

export const mockStudents: Student[] = [
  {
    id: 'student-1',
    lastName: 'Mukendi',
    firstName: 'Jean-Pierre',
    dateNaissance: '2010-03-15',
    classeId: 'class-1',
    schoolId: 'school-1'
  },
  {
    id: 'student-2',
    lastName: 'Kabila',
    firstName: 'Marie-Claire',
    dateNaissance: '2010-07-22',
    classeId: 'class-1',
    schoolId: 'school-1'
  },
  {
    id: 'student-3',
    lastName: 'Tshisekedi',
    firstName: 'Paul-Emmanuel',
    dateNaissance: '2010-11-08',
    classeId: 'class-1',
    schoolId: 'school-1'
  },
  {
    id: 'student-4',
    lastName: 'Mbuyi',
    firstName: 'Grace-Divine',
    dateNaissance: '2010-05-14',
    classeId: 'class-1',
    schoolId: 'school-1'
  },
  {
    id: 'student-5',
    lastName: 'Kasongo',
    firstName: 'David-Junior',
    dateNaissance: '2010-09-30',
    classeId: 'class-1',
    schoolId: 'school-1'
  },
  {
    id: 'student-6',
    lastName: 'Mulamba',
    firstName: 'Sarah-Esperance',
    dateNaissance: '2010-12-03',
    classeId: 'class-2',
    schoolId: 'school-1'
  },
  {
    id: 'student-7',
    lastName: 'Ngoy',
    firstName: 'Michel-Ange',
    dateNaissance: '2010-04-18',
    classeId: 'class-2',
    schoolId: 'school-1'
  },
  {
    id: 'student-8',
    lastName: 'Kalala',
    firstName: 'Joséphine-Béatrice',
    dateNaissance: '2010-08-25',
    classeId: 'class-2',
    schoolId: 'school-1'
  },
  {
    id: 'student-9',
    lastName: 'Ilunga',
    firstName: 'Christian-Pacifique',
    dateNaissance: '2010-01-12',
    classeId: 'class-2',
    schoolId: 'school-1'
  },
  {
    id: 'student-10',
    lastName: 'Mwamba',
    firstName: 'Esther-Victoire',
    dateNaissance: '2010-06-07',
    classeId: 'class-2',
    schoolId: 'school-1'
  }
];

export const mockAttendance: Attendance[] = [
  {
    id: 'att-1',
    studentId: 'student-1',
    date: new Date().toISOString().split('T')[0],
    present: true
  },
  {
    id: 'att-2',
    studentId: 'student-2',
    date: new Date().toISOString().split('T')[0],
    present: true
  },
  {
    id: 'att-3',
    studentId: 'student-3',
    date: new Date().toISOString().split('T')[0],
    present: false,
    justification: 'Maladie'
  },
  {
    id: 'att-4',
    studentId: 'student-4',
    date: new Date().toISOString().split('T')[0],
    present: true
  },
  {
    id: 'att-5',
    studentId: 'student-5',
    date: new Date().toISOString().split('T')[0],
    present: true
  }
];

export const mockDashboardStats = {
  totalStudents: 245,
  totalTeachers: 18,
  attendanceRate: 92.5,
  activeClasses: 8,
  recentActivities: [
    {
      id: '1',
      type: 'attendance',
      message: 'Présences enregistrées pour la classe 6ème A',
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      user: 'Prof. Mukendi'
    },
    {
      id: '2',
      type: 'grade',
      message: 'Notes de mathématiques saisies pour 5ème B',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      user: 'Prof. Kabila'
    },
    {
      id: '3',
      type: 'communication',
      message: 'Message envoyé aux parents de 4ème A',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
      user: 'Directeur Tshisekedi'
    }
  ],
  alerts: [
    {
      id: '1',
      type: 'warning',
      message: '3 élèves absents sans justification aujourd\'hui',
      priority: 'medium'
    },
    {
      id: '2',
      type: 'info',
      message: 'Réunion pédagogique prévue demain à 14h',
      priority: 'low'
    }
  ]
};

// Fonction utilitaire pour simuler un délai réseau
export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Fonction pour générer des données d'attendance aléatoires
export const generateMockAttendance = (date: string, studentIds: string[]): Attendance[] => {
  return studentIds.map(studentId => ({
    id: `att-${studentId}-${date}`,
    studentId,
    date,
    present: Math.random() > 0.15, // 85% de chance d'être présent
    justification: Math.random() > 0.8 ? 'Maladie' : undefined
  }));
};
