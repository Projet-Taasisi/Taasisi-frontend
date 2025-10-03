import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import { Card, CardContent } from '../../ui/card';
import { Button } from '../../ui/button';

interface QuickActionCardProps {
  title: string;
  description: string;
  icon: React.ComponentType<LucideProps>;
  path: string;
  color?: 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'indigo';
  badge?: string;
  onClick?: () => void;
}

const QuickActionCard: React.FC<QuickActionCardProps> = ({
  title,
  description,
  icon: Icon,
  path,
  color = 'blue',
  badge,
  onClick
}) => {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600 bg-blue-50 text-blue-600 border-blue-200 hover:border-blue-300',
    green: 'from-green-500 to-green-600 bg-green-50 text-green-600 border-green-200 hover:border-green-300',
    purple: 'from-purple-500 to-purple-600 bg-purple-50 text-purple-600 border-purple-200 hover:border-purple-300',
    orange: 'from-orange-500 to-orange-600 bg-orange-50 text-orange-600 border-orange-200 hover:border-orange-300',
    red: 'from-red-500 to-red-600 bg-red-50 text-red-600 border-red-200 hover:border-red-300',
    indigo: 'from-indigo-500 to-indigo-600 bg-indigo-50 text-indigo-600 border-indigo-200 hover:border-indigo-300'
  };

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      window.location.href = path;
    }
  };

  return (
    <Card className={`group transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border cursor-pointer ${colorClasses[color].split(' ')[3]} ${colorClasses[color].split(' ')[4]}`}>
      <CardContent className="p-6" onClick={handleClick}>
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${colorClasses[color].split(' ')[0]} ${colorClasses[color].split(' ')[1]} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          {badge && (
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${colorClasses[color].split(' ')[2]} ${colorClasses[color].split(' ')[2].replace('text-', 'bg-').replace('-600', '-100')}`}>
              {badge}
            </span>
          )}
        </div>
        
        <div className="space-y-2">
          <h3 className="font-semibold text-gray-900 group-hover:text-gray-800 transition-colors">
            {title}
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            {description}
          </p>
        </div>
        
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <span className="text-xs text-gray-500">Cliquer pour accéder</span>
          <ArrowRight className={`h-4 w-4 ${colorClasses[color].split(' ')[2]} group-hover:translate-x-1 transition-transform duration-300`} />
        </div>
      </CardContent>
    </Card>
  );
};

export default QuickActionCard;
