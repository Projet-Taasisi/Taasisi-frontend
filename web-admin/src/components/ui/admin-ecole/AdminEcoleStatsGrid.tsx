import React from 'react';
import { AdminEcoleStats } from './AdminEcoleStats';

interface StatItem {
  label: string;
  value: number | string;
  icon: React.ComponentType<{ className?: string }>;
  trend?: {
    value: number;
    type: 'increase' | 'decrease';
    period?: string;
  };
  color?: 'emerald' | 'blue' | 'yellow' | 'purple' | 'red' | 'green';
}

interface AdminEcoleStatsGridProps {
  stats: StatItem[];
  columns?: number;
  className?: string;
}

export const AdminEcoleStatsGrid: React.FC<AdminEcoleStatsGridProps> = ({
  stats,
  columns = 4,
  className = '',
}) => {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    5: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
    6: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6',
  };

  const getVariant = (color?: string) => {
    switch (color) {
      case 'blue': return 'primary';
      case 'green': return 'success';
      case 'yellow': return 'warning';
      case 'red': return 'error';
      default: return 'default';
    }
  };

  return (
    <div className={`grid gap-6 ${gridCols[columns as keyof typeof gridCols]} ${className}`}>
      {stats.map((stat, index) => (
        <AdminEcoleStats
          key={index}
          title={stat.label}
          value={stat.value}
          icon={stat.icon}
          trend={stat.trend ? {
            value: stat.trend.value,
            isPositive: stat.trend.type === 'increase'
          } : undefined}
          variant={getVariant(stat.color)}
        />
      ))}
    </div>
  );
};

export default AdminEcoleStatsGrid;
