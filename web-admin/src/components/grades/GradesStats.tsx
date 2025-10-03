import React from 'react';
import { TrendingUp, TrendingDown, Users, BookOpen, Award, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';

interface GradeStats {
  totalEvaluations: number;
  totalGrades: number;
  averageGrade: number;
  highestGrade: number;
  lowestGrade: number;
  passRate: number;
  excellenceRate: number;
  failureRate: number;
  gradeDistribution: {
    range: string;
    count: number;
    percentage: number;
  }[];
  subjectStats: {
    subject: string;
    average: number;
    count: number;
    trend: 'up' | 'down' | 'stable';
  }[];
  recentTrend: 'improving' | 'declining' | 'stable';
}

interface GradesStatsProps {
  stats: GradeStats;
  period?: string;
  className?: string;
}

const GradesStats: React.FC<GradesStatsProps> = ({
  stats,
  period = "Cette période",
  className = ""
}) => {
  const getGradeColor = (grade: number) => {
    if (grade >= 16) return 'text-green-600';
    if (grade >= 12) return 'text-blue-600';
    if (grade >= 10) return 'text-orange-600';
    return 'text-red-600';
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
      case 'improving':
        return <TrendingUp className="h-4 w-4 text-green-600" />;
      case 'down':
      case 'declining':
        return <TrendingDown className="h-4 w-4 text-red-600" />;
      default:
        return <div className="h-4 w-4 bg-gray-400 rounded-full" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
      case 'improving':
        return 'text-green-600 bg-green-50';
      case 'down':
      case 'declining':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Vue d'ensemble */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BookOpen className="h-5 w-5 text-edu-primary-600" />
            <span>Vue d'ensemble - {period}</span>
          </CardTitle>
          <CardDescription>
            Statistiques générales des évaluations et notes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-edu-primary-600">
                {stats.totalEvaluations}
              </div>
              <div className="text-sm text-edu-gray-600">Évaluations</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-edu-secondary-600">
                {stats.totalGrades}
              </div>
              <div className="text-sm text-edu-gray-600">Notes saisies</div>
            </div>
            <div className="text-center">
              <div className={`text-3xl font-bold ${getGradeColor(stats.averageGrade)}`}>
                {stats.averageGrade.toFixed(1)}/20
              </div>
              <div className="text-sm text-edu-gray-600">Moyenne générale</div>
            </div>
            <div className="text-center flex items-center justify-center">
              <Badge className={getTrendColor(stats.recentTrend)}>
                {getTrendIcon(stats.recentTrend)}
                <span className="ml-1 capitalize">{stats.recentTrend}</span>
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Indicateurs de performance */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center space-x-2">
              <Award className="h-5 w-5 text-green-600" />
              <span>Taux de Réussite</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-green-600">
                  {stats.passRate.toFixed(1)}%
                </span>
                <span className="text-sm text-edu-gray-600">≥ 10/20</span>
              </div>
              <Progress value={stats.passRate} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              <span>Excellence</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-blue-600">
                  {stats.excellenceRate.toFixed(1)}%
                </span>
                <span className="text-sm text-edu-gray-600">≥ 16/20</span>
              </div>
              <Progress value={stats.excellenceRate} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <span>Échecs</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-red-600">
                  {stats.failureRate.toFixed(1)}%
                </span>
                <span className="text-sm text-edu-gray-600">{'< 10/20'}</span>
              </div>
              <Progress value={stats.failureRate} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Distribution des notes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-edu-primary-600" />
            <span>Distribution des Notes</span>
          </CardTitle>
          <CardDescription>
            Répartition des élèves par tranche de notes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {stats.gradeDistribution.map((dist, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-edu-gray-700">
                    {dist.range}
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-edu-gray-600">
                      {dist.count} élèves
                    </span>
                    <span className="text-sm font-medium text-edu-gray-900">
                      {dist.percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>
                <Progress value={dist.percentage} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Statistiques par matière */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BookOpen className="h-5 w-5 text-edu-primary-600" />
            <span>Performance par Matière</span>
          </CardTitle>
          <CardDescription>
            Moyennes et tendances par matière enseignée
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {stats.subjectStats.map((subject, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-edu-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <BookOpen className="h-5 w-5 text-edu-gray-400" />
                  <div>
                    <div className="font-medium text-edu-gray-900">
                      {subject.subject}
                    </div>
                    <div className="text-sm text-edu-gray-600">
                      {subject.count} évaluation(s)
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <div className={`text-lg font-semibold ${getGradeColor(subject.average)}`}>
                      {subject.average.toFixed(1)}/20
                    </div>
                  </div>
                  {getTrendIcon(subject.trend)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Extrêmes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              <span>Meilleure Note</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">
                {stats.highestGrade.toFixed(1)}/20
              </div>
              <div className="text-sm text-edu-gray-600">
                Note la plus élevée de la période
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <TrendingDown className="h-5 w-5 text-red-600" />
              <span>Note la Plus Faible</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-600 mb-2">
                {stats.lowestGrade.toFixed(1)}/20
              </div>
              <div className="text-sm text-edu-gray-600">
                Note la plus faible de la période
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default GradesStats;
