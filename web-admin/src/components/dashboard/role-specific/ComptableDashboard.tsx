import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  DollarSign, 
  CreditCard, 
  TrendingUp, 
  AlertCircle,
  FileText,
  Calculator,
  PieChart,
  Receipt,
  Wallet,
  CheckCircle,
  Clock,
  Users
} from 'lucide-react';
import StatCard from '../widgets/StatCard';
import QuickActionCard from '../widgets/QuickActionCard';
import ChartWidget from '../widgets/ChartWidget';
import ActivityFeed from '../widgets/ActivityFeed';

const ComptableDashboard: React.FC = () => {
  const navigate = useNavigate();

  // Mock data pour COMPTABLE
  const stats = [
    { title: 'Revenus Mensuels', value: '89,450 $', subtitle: 'Frais scolaires', icon: DollarSign, color: 'green' as const, trend: { value: 12, isPositive: true } },
    { title: 'Paiements en Attente', value: 127, subtitle: 'À traiter', icon: Clock, color: 'orange' as const },
    { title: 'Taux de Recouvrement', value: '87.3%', subtitle: 'Ce trimestre', icon: TrendingUp, color: 'blue' as const, trend: { value: 5, isPositive: true } },
    { title: 'Factures Émises', value: 342, subtitle: 'Ce mois', icon: Receipt, color: 'purple' as const }
  ];

  const quickActions = [
    {
      title: 'Gestion des Paiements',
      description: 'Traiter les paiements et encaissements',
      icon: CreditCard,
      path: '/finance/payments',
      color: 'green' as const,
      badge: '127 en attente'
    },
    {
      title: 'Facturation',
      description: 'Créer et gérer les factures scolaires',
      icon: Receipt,
      path: '/finance/invoices',
      color: 'blue' as const
    },
    {
      title: 'Rapports Financiers',
      description: 'Analyses et statistiques financières',
      icon: PieChart,
      path: '/finance/reports',
      color: 'purple' as const
    },
    {
      title: 'Frais Scolaires',
      description: 'Configuration des frais par classe',
      icon: Calculator,
      path: '/finance/fees',
      color: 'indigo' as const
    }
  ];

  const monthlyRevenueData = [
    { label: 'Jan', value: 75 },
    { label: 'Fév', value: 82 },
    { label: 'Mar', value: 78 },
    { label: 'Avr', value: 89 },
    { label: 'Mai', value: 95 }
  ];

  const paymentMethodsData = [
    { label: 'Espèces', value: 45, color: '#10B981' },
    { label: 'Virement', value: 35, color: '#3B82F6' },
    { label: 'Mobile Money', value: 20, color: '#8B5CF6' }
  ];

  const recentActivities = [
    {
      id: '1',
      type: 'success' as const,
      title: 'Paiement reçu',
      description: 'MUKENDI Jean - Frais scolaires 2ème trimestre',
      timestamp: 'Il y a 15min',
      user: 'Système'
    },
    {
      id: '2',
      type: 'info' as const,
      title: 'Facture générée',
      description: 'Lot de 45 factures pour la classe 7A',
      timestamp: 'Il y a 1h',
      user: 'Vous'
    },
    {
      id: '3',
      type: 'warning' as const,
      title: 'Retard de paiement',
      description: '23 élèves en retard de plus de 30 jours',
      timestamp: 'Il y a 2h',
      user: 'Système'
    },
    {
      id: '4',
      type: 'success' as const,
      title: 'Rapport généré',
      description: 'Bilan financier mensuel disponible',
      timestamp: 'Il y a 4h',
      user: 'Vous'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-800 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Comptabilité et Finances</h1>
            <p className="text-green-100">Gestion financière de l'établissement</p>
          </div>
          <Wallet className="h-12 w-12 text-green-200" />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            subtitle={stat.subtitle}
            icon={stat.icon}
            color={stat.color}
            trend={stat.trend}
            onClick={() => {
              if (stat.title === 'Paiements en Attente') navigate('/finance/payments');
              if (stat.title === 'Revenus Mensuels') navigate('/finance/reports');
              if (stat.title === 'Factures Émises') navigate('/finance/invoices');
            }}
          />
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Actions Financières</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action, index) => (
            <QuickActionCard
              key={index}
              title={action.title}
              description={action.description}
              icon={action.icon}
              path={action.path}
              color={action.color}
              badge={action.badge}
              onClick={() => navigate(action.path)}
            />
          ))}
        </div>
      </div>

      {/* Charts and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWidget
          title="Revenus Mensuels (K$)"
          data={monthlyRevenueData}
          type="bar"
          icon={TrendingUp}
          color="green"
          trend={{ value: 18, isPositive: true, period: 'vs année dernière' }}
        />
        <ChartWidget
          title="Répartition Modes de Paiement"
          data={paymentMethodsData}
          type="pie"
          icon={PieChart}
          color="blue"
        />
      </div>

      {/* Activity Feed and Financial Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ActivityFeed
            title="Activités Financières Récentes"
            activities={recentActivities}
            maxItems={4}
            onViewAll={() => navigate('/finance/activities')}
          />
        </div>
        <div className="space-y-4">
          {/* Pending Payments Alert */}
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                <AlertCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-orange-900">Paiements Urgents</h3>
                <p className="text-sm text-orange-700">Nécessitent votre attention</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="bg-white rounded-lg p-3 border border-orange-200">
                <p className="text-sm font-medium text-gray-900">Retards +30 jours</p>
                <p className="text-xs text-gray-600">23 élèves - 12,450 $</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-orange-200">
                <p className="text-sm font-medium text-gray-900">Paiements partiels</p>
                <p className="text-xs text-gray-600">67 dossiers à régulariser</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-orange-200">
                <p className="text-sm font-medium text-gray-900">Bourses à valider</p>
                <p className="text-xs text-gray-600">8 demandes en attente</p>
              </div>
            </div>
          </div>
          
          {/* Financial Summary */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-blue-900">Résumé Financier</h3>
                <p className="text-sm text-blue-700">Situation actuelle</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-blue-700">Encaissements du jour</span>
                <span className="font-medium text-blue-900">4,250 $</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-blue-700">Créances totales</span>
                <span className="font-medium text-blue-900">67,890 $</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-blue-700">Trésorerie</span>
                <span className="font-medium text-blue-900">145,670 $</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-blue-700">Élèves à jour</span>
                <span className="font-medium text-blue-900">1,089 / 1,247</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComptableDashboard;
