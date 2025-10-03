import React from 'react';
import { Users, TrendingUp, TrendingDown, BookOpen, DollarSign, Calendar, Award, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';

interface ClassStatistics {
  totalStudents: number;
  activeStudents: number;
  suspendedStudents: number;
  transferredStudents: number;
  abandonedStudents: number;
  averageAge: number;
  genderDistribution: {
    male: number;
    female: number;
  };
  academicPerformance: {
    averageGrade: number;
    passRate: number;
    excellenceRate: number;
    failureRate: number;
    topPerformers: number;
  };
  attendance: {
    averageAttendanceRate: number;
    totalAbsences: number;
    totalLateArrivals: number;
    studentsWithPerfectAttendance: number;
  };
  financial: {
    studentsWithPaidFees: number;
    studentsWithUnpaidFees: number;
    totalFeesCollected: number;
    totalFeesOutstanding: number;
  };
  subjectPerformance: Array<{
    subject: string;
    averageGrade: number;
    passRate: number;
    trend: 'up' | 'down' | 'stable';
  }>;
  monthlyTrends: {
    enrollmentTrend: 'increasing' | 'decreasing' | 'stable';
    performanceTrend: 'improving' | 'declining' | 'stable';
    attendanceTrend: 'improving' | 'declining' | 'stable';
  };
}

interface ClassStatsProps {
  classId: string;
  className: string;
  stats: ClassStatistics;
  capacity: number;
}

const ClassStats: React.FC<ClassStatsProps> = ({
  classId,
  className,
  stats,
  capacity
}) => {
  const occupancyRate = (stats.totalStudents / capacity) * 100;
  const paidFeesRate = (stats.financial.studentsWithPaidFees / stats.totalStudents) * 100;

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
      case 'improving':
      case 'increasing':
        return <TrendingUp className="h-4 w-4 text-green-600" />;
      case 'down':
      case 'declining':
      case 'decreasing':
        return <TrendingDown className="h-4 w-4 text-red-600" />;
      default:
        return <div className="h-4 w-4 bg-gray-400 rounded-full" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
      case 'improving':
      case 'increasing':
        return 'text-green-600 bg-green-50';
      case 'down':
      case 'declining':
      case 'decreasing':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getGradeColor = (grade: number) => {
    if (grade >= 16) return 'text-green-600';
    if (grade >= 12) return 'text-blue-600';
    if (grade >= 10) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Vue d'ensemble */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-edu-primary-600" />
            <span>Vue d'ensemble - {className}</span>
          </CardTitle>
          <CardDescription>
            Statistiques générales de la classe
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-edu-primary-600">
                {stats.totalStudents}
              </div>
              <div className="text-sm text-edu-gray-600">Élèves inscrits</div>
              <div className="text-xs text-edu-gray-500 mt-1">
                {occupancyRate.toFixed(1)}% de capacité
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                {stats.activeStudents}
              </div>
              <div className="text-sm text-edu-gray-600">Actifs</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-edu-secondary-600">
                {stats.averageAge.toFixed(1)}
              </div>
              <div className="text-sm text-edu-gray-600">Âge moyen</div>
            </div>
            <div className="text-center flex items-center justify-center">
              <Badge className={getTrendColor(stats.monthlyTrends.enrollmentTrend)}>
                {getTrendIcon(stats.monthlyTrends.enrollmentTrend)}
                <span className="ml-1 capitalize">{stats.monthlyTrends.enrollmentTrend}</span>
              </Badge>
            </div>
          </div>

          {/* Barre de progression de la capacité */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-edu-gray-700">Capacité de la classe</span>
              <span className="text-sm text-edu-gray-600">{stats.totalStudents}/{capacity}</span>
            </div>
            <Progress value={occupancyRate} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Répartition des élèves */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Répartition par Statut</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-edu-gray-600">Actifs</span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium">{stats.activeStudents}</span>
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full" 
                      style={{ width: `${(stats.activeStudents / stats.totalStudents) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-edu-gray-600">Suspendus</span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium">{stats.suspendedStudents}</span>
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-yellow-600 h-2 rounded-full" 
                      style={{ width: `${(stats.suspendedStudents / stats.totalStudents) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-edu-gray-600">Transférés</span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium">{stats.transferredStudents}</span>
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${(stats.transferredStudents / stats.totalStudents) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Répartition par Genre</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-edu-gray-600">Garçons</span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium">{stats.genderDistribution.male}</span>
                  <span className="text-xs text-edu-gray-500">
                    ({((stats.genderDistribution.male / stats.totalStudents) * 100).toFixed(1)}%)
                  </span>
                </div>
              </div>
              <Progress value={(stats.genderDistribution.male / stats.totalStudents) * 100} className="h-2" />
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-edu-gray-600">Filles</span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium">{stats.genderDistribution.female}</span>
                  <span className="text-xs text-edu-gray-500">
                    ({((stats.genderDistribution.female / stats.totalStudents) * 100).toFixed(1)}%)
                  </span>
                </div>
              </div>
              <Progress value={(stats.genderDistribution.female / stats.totalStudents) * 100} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance académique */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Award className="h-5 w-5 text-edu-primary-600" />
            <span>Performance Académique</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <div className={`text-2xl font-bold ${getGradeColor(stats.academicPerformance.averageGrade)}`}>
                {stats.academicPerformance.averageGrade.toFixed(1)}/20
              </div>
              <div className="text-sm text-edu-gray-600">Moyenne générale</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {stats.academicPerformance.passRate.toFixed(1)}%
              </div>
              <div className="text-sm text-edu-gray-600">Taux de réussite</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {stats.academicPerformance.excellenceRate.toFixed(1)}%
              </div>
              <div className="text-sm text-edu-gray-600">Excellence (≥16)</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {stats.academicPerformance.failureRate.toFixed(1)}%
              </div>
              <div className="text-sm text-edu-gray-600">Échecs (&lt;10)</div>
            </div>
          </div>

          {/* Performance par matière */}
          <div className="space-y-3">
            <h4 className="font-medium text-edu-gray-900">Performance par Matière</h4>
            {stats.subjectPerformance.map((subject, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-edu-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <BookOpen className="h-4 w-4 text-edu-gray-400" />
                  <span className="font-medium text-edu-gray-900">{subject.subject}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <div className={`font-semibold ${getGradeColor(subject.averageGrade)}`}>
                      {subject.averageGrade.toFixed(1)}/20
                    </div>
                    <div className="text-xs text-edu-gray-500">
                      {subject.passRate.toFixed(1)}% réussite
                    </div>
                  </div>
                  {getTrendIcon(subject.trend)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Présence et ponctualité */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-edu-primary-600" />
            <span>Présence et Ponctualité</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {stats.attendance.averageAttendanceRate.toFixed(1)}%
              </div>
              <div className="text-sm text-edu-gray-600">Taux de présence</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {stats.attendance.totalAbsences}
              </div>
              <div className="text-sm text-edu-gray-600">Total absences</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {stats.attendance.totalLateArrivals}
              </div>
              <div className="text-sm text-edu-gray-600">Retards</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {stats.attendance.studentsWithPerfectAttendance}
              </div>
              <div className="text-sm text-edu-gray-600">Présence parfaite</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Situation financière */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <DollarSign className="h-5 w-5 text-edu-primary-600" />
            <span>Situation Financière</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-edu-gray-700">Frais payés</span>
                <span className="text-sm text-edu-gray-600">
                  {stats.financial.studentsWithPaidFees}/{stats.totalStudents}
                </span>
              </div>
              <Progress value={paidFeesRate} className="h-2 mb-1" />
              <div className="text-xs text-edu-gray-500">{paidFeesRate.toFixed(1)}% des élèves</div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-edu-gray-600">Frais collectés</span>
                <span className="text-lg font-bold text-green-600">
                  ${stats.financial.totalFeesCollected.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-edu-gray-600">Frais en attente</span>
                <span className="text-lg font-bold text-red-600">
                  ${stats.financial.totalFeesOutstanding.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {stats.financial.studentsWithUnpaidFees > 0 && (
            <div className="mt-4 p-3 bg-red-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <span className="text-sm font-medium text-red-800">
                  {stats.financial.studentsWithUnpaidFees} élève(s) avec des frais impayés
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tendances mensuelles */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-edu-primary-600" />
            <span>Tendances</span>
          </CardTitle>
          <CardDescription>
            Évolution des indicateurs clés de la classe
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-edu-gray-50 rounded-lg">
              <div className="flex items-center justify-center space-x-2 mb-2">
                {getTrendIcon(stats.monthlyTrends.enrollmentTrend)}
                <span className="font-medium text-edu-gray-900">Inscriptions</span>
              </div>
              <Badge className={getTrendColor(stats.monthlyTrends.enrollmentTrend)}>
                {stats.monthlyTrends.enrollmentTrend}
              </Badge>
            </div>
            
            <div className="text-center p-4 bg-edu-gray-50 rounded-lg">
              <div className="flex items-center justify-center space-x-2 mb-2">
                {getTrendIcon(stats.monthlyTrends.performanceTrend)}
                <span className="font-medium text-edu-gray-900">Performance</span>
              </div>
              <Badge className={getTrendColor(stats.monthlyTrends.performanceTrend)}>
                {stats.monthlyTrends.performanceTrend}
              </Badge>
            </div>
            
            <div className="text-center p-4 bg-edu-gray-50 rounded-lg">
              <div className="flex items-center justify-center space-x-2 mb-2">
                {getTrendIcon(stats.monthlyTrends.attendanceTrend)}
                <span className="font-medium text-edu-gray-900">Présence</span>
              </div>
              <Badge className={getTrendColor(stats.monthlyTrends.attendanceTrend)}>
                {stats.monthlyTrends.attendanceTrend}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ClassStats;
