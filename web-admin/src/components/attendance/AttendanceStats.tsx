import React from 'react';
import { Users, UserCheck, UserX, Clock, TrendingUp } from 'lucide-react';

interface AttendanceStatsProps {
  totalStudents: number;
  presentCount: number;
  absentCount: number;
  lateCount: number;
  justifiedCount: number;
  attendanceRate?: number;
}

const AttendanceStats: React.FC<AttendanceStatsProps> = ({
  totalStudents,
  presentCount,
  absentCount,
  lateCount,
  justifiedCount,
  attendanceRate
}) => {
  // Calculer le taux de présence si non fourni
  const calculatedAttendanceRate = attendanceRate ?? (totalStudents > 0 ? (presentCount / totalStudents) * 100 : 0);
  const stats = [
    {
      label: 'Total Élèves',
      value: totalStudents,
      icon: Users,
      color: 'text-edu-gray-600',
      bgColor: 'bg-edu-gray-100'
    },
    {
      label: 'Présents',
      value: presentCount,
      icon: UserCheck,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      label: 'Absents',
      value: absentCount,
      icon: UserX,
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    },
    {
      label: 'Retards',
      value: lateCount,
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-edu-gray-900">
          Statistiques de Présence
        </h3>
        <div className="flex items-center space-x-2">
          <TrendingUp className="h-5 w-5 text-edu-primary-600" />
          <span className="text-2xl font-bold text-edu-primary-600">
            {calculatedAttendanceRate.toFixed(1)}%
          </span>
          <span className="text-sm text-edu-gray-600">de présence</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="text-center">
              <div className={`w-16 h-16 mx-auto rounded-full ${stat.bgColor} flex items-center justify-center mb-3`}>
                <Icon className={`h-8 w-8 ${stat.color}`} />
              </div>
              <div className="text-2xl font-bold text-edu-gray-900 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-edu-gray-600">
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Barre de progression */}
      <div className="mt-6">
        <div className="flex justify-between text-sm text-edu-gray-600 mb-2">
          <span>Taux de présence</span>
          <span>{calculatedAttendanceRate.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-edu-gray-200 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-edu-primary-500 to-edu-primary-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${calculatedAttendanceRate}%` }}
          />
        </div>
      </div>

      {/* Détails supplémentaires */}
      {justifiedCount > 0 && (
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full" />
            <span className="text-sm text-blue-800">
              {justifiedCount} absence(s) justifiée(s)
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttendanceStats;
