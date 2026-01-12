import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/Card';
import { TrendingUp, TrendingDown } from 'lucide-react';
import type { LucideProps } from 'lucide-react';

interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
}

interface ChartWidgetProps {
  title: string;
  data: ChartDataPoint[];
  type: 'bar' | 'line' | 'pie' | 'progress';
  icon?: React.ComponentType<LucideProps>;
  trend?: {
    value: number;
    isPositive: boolean;
    period: string;
  };
  height?: number;
  color?: 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'indigo';
}

const ChartWidget: React.FC<ChartWidgetProps> = ({
  title,
  data,
  type,
  icon: Icon,
  trend,
  height = 200,
  color = 'blue'
}) => {
  const colorClasses = {
    blue: 'bg-blue-500 border-blue-200',
    green: 'bg-green-500 border-green-200',
    purple: 'bg-purple-500 border-purple-200',
    orange: 'bg-orange-500 border-orange-200',
    red: 'bg-red-500 border-red-200',
    indigo: 'bg-indigo-500 border-indigo-200'
  };

  const maxValue = Math.max(...data.map(d => d.value));

  const renderBarChart = () => (
    <div className="flex items-end justify-between space-x-2" style={{ height }}>
      {data.map((item, index) => (
        <div key={index} className="flex flex-col items-center flex-1">
          <div 
            className={`w-full rounded-t-md ${colorClasses[color].split(' ')[0]} opacity-80 hover:opacity-100 transition-opacity`}
            style={{ 
              height: `${(item.value / maxValue) * (height - 40)}px`,
              minHeight: '4px'
            }}
          />
          <span className="text-xs text-gray-600 mt-2 text-center truncate w-full">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );

  const renderProgressChart = () => (
    <div className="space-y-4">
      {data.map((item, index) => (
        <div key={index} className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">{item.label}</span>
            <span className="font-medium">{item.value}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${colorClasses[color].split(' ')[0]} transition-all duration-500`}
              style={{ width: `${item.value}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );

  const renderPieChart = () => {
    const total = data.reduce((sum, item) => sum + item.value, 0);
    let currentAngle = 0;
    
    return (
      <div className="flex items-center justify-center" style={{ height }}>
        <div className="relative">
          <svg width="120" height="120" className="transform -rotate-90">
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="8"
            />
            {data.map((item, index) => {
              const percentage = (item.value / total) * 100;
              const strokeDasharray = `${percentage * 3.14} 314`;
              const strokeDashoffset = -currentAngle * 3.14;
              currentAngle += percentage;
              
              return (
                <circle
                  key={index}
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke={item.color || colorClasses[color].split(' ')[0].replace('bg-', '#')}
                  strokeWidth="8"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-500"
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold text-gray-900">{total}</span>
          </div>
        </div>
        <div className="ml-6 space-y-2">
          {data.map((item, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color || colorClasses[color].split(' ')[0].replace('bg-', '') }}
              />
              <span className="text-sm text-gray-600">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderChart = () => {
    switch (type) {
      case 'bar':
        return renderBarChart();
      case 'progress':
        return renderProgressChart();
      case 'pie':
        return renderPieChart();
      default:
        return renderBarChart();
    }
  };

  return (
    <Card className={`border ${colorClasses[color].split(' ')[1]} hover:shadow-lg transition-shadow duration-300`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {Icon && <Icon className={`h-5 w-5 ${colorClasses[color].split(' ')[0].replace('bg-', 'text-')}`} />}
            <CardTitle className="text-lg font-semibold text-gray-900">{title}</CardTitle>
          </div>
          {trend && (
            <div className={`flex items-center space-x-1 text-sm ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {trend.isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
              <span className="font-medium">{trend.isPositive ? '+' : ''}{trend.value}%</span>
              <span className="text-gray-500">({trend.period})</span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {renderChart()}
      </CardContent>
    </Card>
  );
};

export default ChartWidget;
