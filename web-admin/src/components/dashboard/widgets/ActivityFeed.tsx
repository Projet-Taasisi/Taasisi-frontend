import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Clock, User, AlertCircle, CheckCircle, Info } from 'lucide-react';
import type { LucideProps } from 'lucide-react';

interface ActivityItem {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  title: string;
  description: string;
  timestamp: string;
  user?: string;
  icon?: React.ComponentType<LucideProps>;
}

interface ActivityFeedProps {
  title: string;
  activities: ActivityItem[];
  maxItems?: number;
  showViewAll?: boolean;
  onViewAll?: () => void;
}

const ActivityFeed: React.FC<ActivityFeedProps> = ({
  title,
  activities,
  maxItems = 5,
  showViewAll = true,
  onViewAll
}) => {
  const getActivityIcon = (type: ActivityItem['type'], customIcon?: React.ComponentType<LucideProps>) => {
    if (customIcon) return customIcon;
    
    switch (type) {
      case 'success':
        return CheckCircle;
      case 'warning':
        return AlertCircle;
      case 'error':
        return AlertCircle;
      case 'info':
      default:
        return Info;
    }
  };

  const getActivityColor = (type: ActivityItem['type']) => {
    switch (type) {
      case 'success':
        return 'text-green-600 bg-green-100';
      case 'warning':
        return 'text-orange-600 bg-orange-100';
      case 'error':
        return 'text-red-600 bg-red-100';
      case 'info':
      default:
        return 'text-blue-600 bg-blue-100';
    }
  };

  const displayedActivities = activities.slice(0, maxItems);

  return (
    <Card className="border border-gray-200 hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">{title}</CardTitle>
          {showViewAll && activities.length > maxItems && (
            <button
              onClick={onViewAll}
              className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors"
            >
              Voir tout ({activities.length})
            </button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {displayedActivities.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Info className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>Aucune activité récente</p>
            </div>
          ) : (
            displayedActivities.map((activity) => {
              const IconComponent = getActivityIcon(activity.type, activity.icon);
              const colorClasses = getActivityColor(activity.type);
              
              return (
                <div key={activity.id} className="flex items-start space-x-3 group">
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${colorClasses}`}>
                    <IconComponent className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900 group-hover:text-gray-700 transition-colors">
                        {activity.title}
                      </p>
                      <div className="flex items-center text-xs text-gray-500 space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{activity.timestamp}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                      {activity.description}
                    </p>
                    {activity.user && (
                      <div className="flex items-center mt-2 text-xs text-gray-500">
                        <User className="h-3 w-3 mr-1" />
                        <span>{activity.user}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
        
        {displayedActivities.length > 0 && activities.length > maxItems && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <button
              onClick={onViewAll}
              className="w-full text-sm text-gray-600 hover:text-gray-800 font-medium transition-colors py-2"
            >
              Voir {activities.length - maxItems} activité(s) de plus
            </button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ActivityFeed;
