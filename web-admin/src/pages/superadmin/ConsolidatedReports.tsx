import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  FileText, 
  Download, 
  TrendingUp,
  Users,
  GraduationCap,
  Building,
  DollarSign,
  Activity,
  RefreshCw,
  Eye,
  Share2,
  Printer,
  Mail
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminBadge,
  SuperAdminStats,
  SuperAdminRefreshButton
} from '../../components/ui/superadmin';

interface ReportData {
  id: string;
  title: string;
  type: 'academic' | 'financial' | 'operational' | 'performance';
  period: string;
  generatedAt: string;
  status: 'ready' | 'generating' | 'error';
  size: string;
  description: string;
  metrics: {
    schools: number;
    students: number;
    teachers: number;
    revenue?: number;
    growth?: number;
  };
}

interface ReportStats {
  totalReports: number;
  readyReports: number;
  generatingReports: number;
  totalSchools: number;
  totalStudents: number;
  totalRevenue: number;
  monthlyGrowth: number;
}

const ConsolidatedReports: React.FC = () => {
  const [reports, setReports] = useState<ReportData[]>([]);
  const [stats, setStats] = useState<ReportStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState<'all' | 'academic' | 'financial' | 'operational' | 'performance'>('all');
  const [periodFilter, setPeriodFilter] = useState<'all' | 'monthly' | 'quarterly' | 'yearly'>('all');
  const [refreshing, setRefreshing] = useState(false);
  const [selectedReport, setSelectedReport] = useState<ReportData | null>(null);

  useEffect(() => {
    fetchReports();
  }, [typeFilter, periodFilter]);

  const fetchReports = async () => {
    setLoading(true);
    
    // Mock data - simulation des rapports consolidés
    const mockStats: ReportStats = {
      totalReports: 24,
      readyReports: 20,
      generatingReports: 4,
      totalSchools: 156,
      totalStudents: 45678,
      totalRevenue: 2450000000, // 2.45 milliards CDF
      monthlyGrowth: 12.5
    };

    const mockReports: ReportData[] = [
      {
        id: '1',
        title: 'Rapport Académique Mensuel - Janvier 2024',
        type: 'academic',
        period: 'Janvier 2024',
        generatedAt: new Date().toISOString(),
        status: 'ready',
        size: '2.3 MB',
        description: 'Analyse complète des performances académiques de toutes les écoles du réseau',
        metrics: {
          schools: 156,
          students: 45678,
          teachers: 2341,
          growth: 8.2
        }
      },
      {
        id: '2',
        title: 'Rapport Financier Trimestriel Q4 2023',
        type: 'financial',
        period: 'Q4 2023',
        generatedAt: new Date(Date.now() - 86400000).toISOString(),
        status: 'ready',
        size: '4.7 MB',
        description: 'Consolidation financière complète avec analyse des revenus et dépenses',
        metrics: {
          schools: 156,
          students: 45678,
          teachers: 2341,
          revenue: 2450000000,
          growth: 15.3
        }
      },
      {
        id: '3',
        title: 'Rapport de Performance Opérationnelle',
        type: 'operational',
        period: 'Décembre 2023',
        generatedAt: new Date(Date.now() - 172800000).toISOString(),
        status: 'ready',
        size: '1.8 MB',
        description: 'Évaluation des performances opérationnelles et de l\'efficacité des processus',
        metrics: {
          schools: 156,
          students: 45678,
          teachers: 2341,
          growth: 5.7
        }
      },
      {
        id: '4',
        title: 'Analyse des Performances Étudiantes',
        type: 'performance',
        period: 'Semestre 1 2023-2024',
        generatedAt: new Date(Date.now() - 259200000).toISOString(),
        status: 'ready',
        size: '3.2 MB',
        description: 'Rapport détaillé sur les résultats scolaires et taux de réussite',
        metrics: {
          schools: 156,
          students: 45678,
          teachers: 2341,
          growth: 11.4
        }
      },
      {
        id: '5',
        title: 'Rapport Académique Annuel 2023',
        type: 'academic',
        period: 'Année 2023',
        generatedAt: new Date(Date.now() - 345600000).toISOString(),
        status: 'generating',
        size: 'En cours...',
        description: 'Compilation annuelle complète des données académiques',
        metrics: {
          schools: 156,
          students: 45678,
          teachers: 2341,
          growth: 9.8
        }
      },
      {
        id: '6',
        title: 'Rapport Financier Mensuel - Décembre 2023',
        type: 'financial',
        period: 'Décembre 2023',
        generatedAt: new Date(Date.now() - 432000000).toISOString(),
        status: 'ready',
        size: '2.1 MB',
        description: 'Analyse financière mensuelle avec projections budgétaires',
        metrics: {
          schools: 156,
          students: 45678,
          teachers: 2341,
          revenue: 204166667, // ~204M CDF pour un mois
          growth: 7.2
        }
      }
    ];

    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setStats(mockStats);
    setReports(mockReports);
    setLoading(false);
    setRefreshing(false);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchReports();
  };

  const filteredReports = reports.filter(report => {
    const matchesType = typeFilter === 'all' || report.type === typeFilter;
    return matchesType;
  });

  const getTypeIcon = (type: ReportData['type']) => {
    switch (type) {
      case 'academic':
        return <GraduationCap className="w-6 h-6 text-blue-600" />;
      case 'financial':
        return <DollarSign className="w-6 h-6 text-green-600" />;
      case 'operational':
        return <Activity className="w-6 h-6 text-purple-600" />;
      case 'performance':
        return <TrendingUp className="w-6 h-6 text-orange-600" />;
    }
  };

  const getTypeBadge = (type: ReportData['type']) => {
    switch (type) {
      case 'academic':
        return <SuperAdminBadge variant="info">ACADÉMIQUE</SuperAdminBadge>;
      case 'financial':
        return <SuperAdminBadge variant="success">FINANCIER</SuperAdminBadge>;
      case 'operational':
        return <SuperAdminBadge variant="warning">OPÉRATIONNEL</SuperAdminBadge>;
      case 'performance':
        return <SuperAdminBadge variant="default">PERFORMANCE</SuperAdminBadge>;
    }
  };

  const getStatusBadge = (status: ReportData['status']) => {
    switch (status) {
      case 'ready':
        return <SuperAdminBadge variant="success">PRÊT</SuperAdminBadge>;
      case 'generating':
        return <SuperAdminBadge variant="warning">EN COURS</SuperAdminBadge>;
      case 'error':
        return <SuperAdminBadge variant="error">ERREUR</SuperAdminBadge>;
    }
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-CD', {
      style: 'currency',
      currency: 'CDF',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const generateReport = (type: ReportData['type']) => {
    // Simulation de génération de rapport
    const newReport: ReportData = {
      id: Date.now().toString(),
      title: `Nouveau Rapport ${type === 'academic' ? 'Académique' : 
                                type === 'financial' ? 'Financier' : 
                                type === 'operational' ? 'Opérationnel' : 'Performance'} - ${new Date().toLocaleDateString('fr-FR')}`,
      type,
      period: new Date().toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }),
      generatedAt: new Date().toISOString(),
      status: 'generating',
      size: 'En cours...',
      description: 'Génération en cours...',
      metrics: {
        schools: 156,
        students: 45678,
        teachers: 2341
      }
    };

    setReports(prev => [newReport, ...prev]);

    // Simuler la fin de génération après 3 secondes
    setTimeout(() => {
      setReports(prev => prev.map(report => 
        report.id === newReport.id 
          ? { ...report, status: 'ready' as const, size: '2.5 MB', description: 'Rapport généré avec succès' }
          : report
      ));
    }, 3000);
  };

  const exportReport = (report: ReportData) => {
    // Simulation d'export
    const data = `Rapport: ${report.title}\nPériode: ${report.period}\nGénéré le: ${formatDateTime(report.generatedAt)}\n\nMétriques:\n- Écoles: ${report.metrics.schools}\n- Étudiants: ${report.metrics.students}\n- Enseignants: ${report.metrics.teachers}`;
    
    const blob = new Blob([data], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${report.title.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des rapports...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
            <BarChart3 className="w-8 h-8 mr-3 text-blue-600" />
            Rapports Consolidés
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Génération et consultation des rapports d'analyse du réseau éducatif
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <SuperAdminRefreshButton
            variant="outline"
            loading={refreshing}
            refreshAction={handleRefresh}
          >
            {refreshing ? 'Actualisation...' : 'Actualiser'}
          </SuperAdminRefreshButton>
          <div className="relative">
            <select
              onChange={(e) => e.target.value && generateReport(e.target.value as ReportData['type'])}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-blue-600 text-white"
              defaultValue=""
            >
              <option value="" disabled>Générer un rapport</option>
              <option value="academic">Rapport Académique</option>
              <option value="financial">Rapport Financier</option>
              <option value="operational">Rapport Opérationnel</option>
              <option value="performance">Rapport Performance</option>
            </select>
          </div>
        </div>
      </div>

      {/* Statistiques */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SuperAdminStats
            title="Total Rapports"
            value={stats.totalReports}
            change={{ value: stats.readyReports, type: 'increase', period: 'prêts' }}
            icon={<FileText className="w-6 h-6" />}
            variant="default"
          />
          <SuperAdminStats
            title="Écoles Couvertes"
            value={stats.totalSchools}
            icon={<Building className="w-6 h-6" />}
            variant="default"
          />
          <SuperAdminStats
            title="Étudiants Total"
            value={stats.totalStudents.toLocaleString()}
            icon={<Users className="w-6 h-6" />}
            variant="success"
          />
          <SuperAdminStats
            title="Revenus Consolidés"
            value={formatCurrency(stats.totalRevenue)}
            change={{ value: stats.monthlyGrowth, type: 'increase', period: 'mois' }}
            icon={<DollarSign className="w-6 h-6" />}
            variant="warning"
          />
        </div>
      )}

      {/* Filtres */}
      <SuperAdminCard>
        <div className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as typeof typeFilter)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Tous les types</option>
                <option value="academic">Académique</option>
                <option value="financial">Financier</option>
                <option value="operational">Opérationnel</option>
                <option value="performance">Performance</option>
              </select>
              
              <select
                value={periodFilter}
                onChange={(e) => setPeriodFilter(e.target.value as typeof periodFilter)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Toutes les périodes</option>
                <option value="monthly">Mensuel</option>
                <option value="quarterly">Trimestriel</option>
                <option value="yearly">Annuel</option>
              </select>
            </div>
            
            <div className="text-sm text-gray-600">
              {filteredReports.length} rapport(s) affiché(s)
            </div>
          </div>
        </div>
      </SuperAdminCard>

      {/* Liste des rapports */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredReports.map((report) => (
          <SuperAdminCard key={report.id}>
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  {getTypeIcon(report.type)}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {report.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {report.period}
                    </p>
                  </div>
                </div>
                {getStatusBadge(report.status)}
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                {report.description}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div>
                  <span className="text-gray-500">Écoles:</span>
                  <span className="ml-2 font-medium">{report.metrics.schools}</span>
                </div>
                <div>
                  <span className="text-gray-500">Étudiants:</span>
                  <span className="ml-2 font-medium">{report.metrics.students.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-gray-500">Enseignants:</span>
                  <span className="ml-2 font-medium">{report.metrics.teachers}</span>
                </div>
                <div>
                  <span className="text-gray-500">Taille:</span>
                  <span className="ml-2 font-medium">{report.size}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-2">
                  {getTypeBadge(report.type)}
                </div>
                
                <div className="flex items-center space-x-2">
                  <SuperAdminButton
                    variant="outline"
                    size="sm"
                    icon={Eye}
                    onClick={() => setSelectedReport(report)}
                    disabled={report.status !== 'ready'}
                  >
                    Voir
                  </SuperAdminButton>
                  <SuperAdminButton
                    variant="outline"
                    size="sm"
                    icon={Download}
                    onClick={() => exportReport(report)}
                    disabled={report.status !== 'ready'}
                  >
                    Export
                  </SuperAdminButton>
                </div>
              </div>

              <div className="mt-3 text-xs text-gray-500">
                Généré le {formatDateTime(report.generatedAt)}
              </div>
            </div>
          </SuperAdminCard>
        ))}
      </div>

      {filteredReports.length === 0 && (
        <SuperAdminCard>
          <div className="text-center py-12">
            <BarChart3 className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun rapport trouvé</h3>
            <p className="mt-1 text-sm text-gray-500">
              Aucun rapport ne correspond à vos critères de filtrage.
            </p>
          </div>
        </SuperAdminCard>
      )}

      {/* Modal détails du rapport */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-900 rounded-lg max-w-4xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {selectedReport.title}
                </h2>
                <SuperAdminButton
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedReport(null)}
                >
                  Fermer
                </SuperAdminButton>
              </div>
              
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Type de rapport
                    </label>
                    {getTypeBadge(selectedReport.type)}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Statut
                    </label>
                    {getStatusBadge(selectedReport.status)}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Période
                    </label>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedReport.period}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Généré le
                    </label>
                    <p className="text-sm text-gray-900 dark:text-white">{formatDateTime(selectedReport.generatedAt)}</p>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Description
                  </label>
                  <p className="text-sm text-gray-900 dark:text-white">{selectedReport.description}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Métriques principales
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                      <div className="flex items-center">
                        <Building className="w-6 h-6 text-blue-600 mr-2" />
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Écoles</p>
                          <p className="text-lg font-semibold text-gray-900 dark:text-white">
                            {selectedReport.metrics.schools}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                      <div className="flex items-center">
                        <Users className="w-6 h-6 text-green-600 mr-2" />
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Étudiants</p>
                          <p className="text-lg font-semibold text-gray-900 dark:text-white">
                            {selectedReport.metrics.students.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                      <div className="flex items-center">
                        <GraduationCap className="w-6 h-6 text-purple-600 mr-2" />
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Enseignants</p>
                          <p className="text-lg font-semibold text-gray-900 dark:text-white">
                            {selectedReport.metrics.teachers}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {selectedReport.metrics.revenue && (
                      <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                        <div className="flex items-center">
                          <DollarSign className="w-6 h-6 text-yellow-600 mr-2" />
                          <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Revenus</p>
                            <p className="text-lg font-semibold text-gray-900 dark:text-white">
                              {formatCurrency(selectedReport.metrics.revenue)}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center justify-end space-x-3 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <SuperAdminButton variant="outline" icon={Share2}>
                    Partager
                  </SuperAdminButton>
                  <SuperAdminButton variant="outline" icon={Printer}>
                    Imprimer
                  </SuperAdminButton>
                  <SuperAdminButton variant="outline" icon={Mail}>
                    Envoyer par email
                  </SuperAdminButton>
                  <SuperAdminButton icon={Download} onClick={() => exportReport(selectedReport)}>
                    Télécharger
                  </SuperAdminButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConsolidatedReports;
