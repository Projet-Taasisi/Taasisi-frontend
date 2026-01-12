import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  GraduationCap, 
  School, 
  TrendingUp,
  AlertTriangle,
  Clock,
  DollarSign,
  BookOpen,
  UserCheck,
  BarChart3,
  Eye,
  Check,
  X,
  CheckCircle,
  type LucideIcon
} from 'lucide-react';

interface AlertDetail {
  studentName?: string;
  className: string;
  montant?: string;
  retard?: string;
  periode?: string;
  eleves?: number;
  enseignant?: string;
}

interface Alert {
  id: number;
  type: 'warning' | 'info' | 'error' | 'success';
  title: string;
  message: string;
  action: string;
  details: AlertDetail[];
}

interface Activity {
  id: number;
  type: string;
  title: string;
  description: string;
  time: string;
  icon: LucideIcon;
  color: string;
}

const AdminEcoleDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [showAlertsModal, setShowAlertsModal] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  
  // Données fictives pour l'école
  const schoolStats = {
    totalStudents: 847,
    totalTeachers: 32,
    activeTeachers: 30,
    totalClasses: 24,
    activeClasses: 22,
    pendingPayments: 15,
    studentsPresent: 798,
    attendanceRate: 94.2,
    monthlyRevenue: 42500000, // CDF
    unpaidInvoices: 8
  };

  const recentActivities = [
    {
      id: 1,
      type: 'payment',
      title: 'Nouveau paiement reçu',
      description: 'Marie Kabongo - 6ème A - 50,000 CDF',
      time: 'Il y a 5 minutes',
      icon: DollarSign,
      color: 'text-success'
    },
    {
      id: 2,
      type: 'enrollment',
      title: 'Nouvel élève inscrit',
      description: 'Jean-Baptiste Mukendi - 4ème B',
      time: 'Il y a 1 heure',
      icon: Users,
      color: 'text-info'
    },
    {
      id: 3,
      type: 'evaluation',
      title: 'Bulletin généré',
      description: '5ème C - Période 1 - 28 élèves',
      time: 'Il y a 2 heures',
      icon: BookOpen,
      color: 'text-accent'
    },
    {
      id: 4,
      type: 'absence',
      title: 'Absence signalée',
      description: 'Paul Tshimanga - 3ème A - Maladie',
      time: 'Il y a 3 heures',
      icon: AlertTriangle,
      color: 'text-warning'
    }
  ];

  const alerts: Alert[] = [
    {
      id: 1,
      type: 'warning',
      title: 'Paiements en retard',
      message: '15 élèves ont des paiements en retard',
      action: 'Voir la liste',
      details: [
        { studentName: 'Jean Mukendi', className: '5ème A', montant: '50,000 CDF', retard: '15 jours' },
        { studentName: 'Marie Kabila', className: '6ème B', montant: '75,000 CDF', retard: '8 jours' },
        { studentName: 'Paul Tshimanga', className: '4ème C', montant: '60,000 CDF', retard: '22 jours' },
        { studentName: 'Sarah Lumumba', className: '3ème A', montant: '45,000 CDF', retard: '5 jours' },
        { studentName: 'David Kasongo', className: '5ème B', montant: '55,000 CDF', retard: '12 jours' }
      ]
    },
    {
      id: 2,
      type: 'info',
      title: 'Bulletins à valider',
      message: '3 classes ont des bulletins en attente de validation',
      action: 'Valider',
      details: [
        { className: '5ème Primaire A', periode: 'Trimestre 2', eleves: 28, enseignant: 'Prof. Kabila' },
        { className: '6ème Primaire B', periode: 'Trimestre 2', eleves: 25, enseignant: 'Prof. Lumumba' },
        { className: '4ème Primaire C', periode: 'Trimestre 2', eleves: 30, enseignant: 'Prof. Mobutu' }
      ]
    }
  ];

  const handleViewAlert = (alert: Alert) => {
    setSelectedAlert(alert);
    setShowAlertsModal(true);
  };

  const handleValidateAlert = (alert: Alert) => {
    if (alert.type === 'info' && alert.title.includes('Bulletins')) {
      window.alert('Bulletins validés avec succès !');
    } else {
      setSelectedAlert(alert);
      setShowAlertsModal(true);
    }
  };

  const handleValidateBulletin = (classe: string) => {
    const confirmation = window.confirm(`Valider définitivement le bulletin de la classe ${classe} ?\n\nCette action enverra les bulletins aux parents et ne pourra plus être annulée.`);
    if (confirmation) {
      // Simulation du processus de validation
      setTimeout(() => {
        window.alert(`✅ Bulletin de la classe ${classe} validé avec succès !\n\n📋 Actions effectuées :\n• Bulletins finalisés et verrouillés\n• Notifications envoyées aux parents\n• Archivage automatique effectué`);
      }, 1500);
      
      // Feedback immédiat
      window.alert(`⏳ Validation en cours pour la classe ${classe}...`);
    }
  };

  const handleContactParent = (eleve: string) => {
    const confirmation = window.confirm(`Envoyer un SMS/Email de rappel aux parents de ${eleve} ?`);
    if (confirmation) {
      // Simulation d'envoi de notification
      setTimeout(() => {
        window.alert(`✅ Notification envoyée avec succès aux parents de ${eleve}\n\n📱 SMS: "Bonjour, votre enfant ${eleve} a un paiement en retard. Merci de régulariser."\n📧 Email: Détails envoyés à l'adresse enregistrée.`);
      }, 1000);
      
      // Feedback immédiat
      window.alert(`📤 Envoi en cours aux parents de ${eleve}...`);
    }
  };

  // Handlers pour les actions rapides
  const handleQuickAction = (action: string) => {
    console.log('Action rapide cliquée:', action);
    switch (action) {
      case 'eleves':
        navigate('/admin-ecole/eleves');
        break;
      case 'bulletins':
        navigate('/admin-ecole/evaluations/bulletins');
        break;
      case 'classes':
        navigate('/admin-ecole/classes');
        break;
      case 'rapports':
        navigate('/admin-ecole/rapports');
        break;
      default:
        window.alert('Action non définie');
    }
  };

  // Handler pour les activités récentes
  const handleActivityClick = (activity: Activity) => {
    console.log('Activité cliquée:', activity);
    switch (activity.type) {
      case 'payment':
        window.alert(`💰 Détails du paiement :\n\n${activity.description}\nStatut: Confirmé\nMode: Espèces\nReçu: #${Math.floor(Math.random() * 10000)}`);
        break;
      case 'enrollment':
        window.alert(`👨‍🎓 Détails de l'inscription :\n\n${activity.description}\nStatut: Validée\nFrais: 75,000 CDF\nDocuments: Complets`);
        break;
      case 'evaluation':
        window.alert(`📝 Détails du bulletin :\n\n${activity.description}\nStatut: Généré\nMoyenne classe: 14.2/20\nTaux réussite: 89%`);
        break;
      case 'absence':
        window.alert(`⚠️ Détails de l'absence :\n\n${activity.description}\nJustification: Certificat médical\nDurée: 3 jours\nRattrapage: Programmé`);
        break;
      default:
        window.alert('Détails de l\'activité non disponibles');
    }
  };

  // Handler pour les graphiques
  const handleChartClick = (chartType: string) => {
    console.log('Graphique cliqué:', chartType);
    if (chartType === 'inscriptions') {
      navigate('/admin-ecole/rapports?section=inscriptions');
    } else if (chartType === 'financiere') {
      navigate('/admin-ecole/comptabilite?section=performance');
    }
  };

  // Handler pour "Voir tout" des activités
  const handleViewAllActivities = () => {
    console.log('Voir tout activités cliqué');
    navigate('/admin-ecole/rapports?section=activites');
  };

  return (
    <div className="space-y-6">
      {/* En-tête compact */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-700 dark:to-purple-700 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-lg backdrop-blur-sm">
              <School className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Dashboard École</h1>
              <p className="text-blue-100 dark:text-blue-200 text-sm">Complexe Scolaire La Réussite</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="bg-white/10 rounded-lg px-3 py-1 backdrop-blur-sm">
                <p className="text-xs opacity-90">2024-2025</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs">En ligne</span>
            </div>
          </div>
        </div>
      </div>

      {/* Alertes */}
      {alerts.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center space-x-3">
            <AlertTriangle className="h-6 w-6 text-orange-500" />
            <span>Alertes & Notifications</span>
          </h2>
          <div className="grid gap-4">
            {alerts.map((alert: Alert) => (
              <div key={alert.id} className="bg-white dark:bg-slate-800 border border-orange-200 dark:border-orange-800/30 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center justify-center w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-full">
                      <AlertTriangle className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white text-base">{alert.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 mt-1">{alert.message}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button 
                      onClick={() => handleViewAlert(alert)}
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
                    >
                      <Eye className="h-4 w-4" />
                      <span>Voir la liste</span>
                    </button>
                    {alert.type === 'info' && alert.title.includes('Bulletins') && (
                      <button 
                        onClick={() => handleValidateAlert(alert)}
                        className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
                      >
                        <Check className="h-4 w-4" />
                        <span>Valider</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Statistiques principales - Version compacte */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-base font-medium text-gray-600 dark:text-gray-400">Élèves</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{schoolStats.totalStudents}</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600 dark:text-green-400">+5.2%</span>
              </div>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-xl">
              <Users className="h-7 w-7 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-base font-medium text-gray-600 dark:text-gray-400">Enseignants</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{schoolStats.activeTeachers}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-xl">
              <GraduationCap className="h-7 w-7 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-base font-medium text-gray-600 dark:text-gray-400">Classes</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{schoolStats.activeClasses}</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-xl">
              <School className="h-7 w-7 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-base font-medium text-gray-600 dark:text-gray-400">Présence</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{schoolStats.attendanceRate}%</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600 dark:text-green-400">+2.1%</span>
              </div>
            </div>
            <div className="p-3 bg-emerald-100 dark:bg-emerald-900/50 rounded-xl">
              <UserCheck className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Statistiques financières compactes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-base font-medium text-gray-600 dark:text-gray-400">Revenus Mois</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{(schoolStats.monthlyRevenue / 1000000).toFixed(1)}M CDF</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600 dark:text-green-400">+12.5%</span>
              </div>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-xl">
              <DollarSign className="h-7 w-7 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-base font-medium text-gray-600 dark:text-gray-400">En Attente</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{schoolStats.pendingPayments}</p>
            </div>
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900/50 rounded-xl">
              <Clock className="h-7 w-7 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-base font-medium text-gray-600 dark:text-gray-400">Impayées</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{schoolStats.unpaidInvoices}</p>
            </div>
            <div className="p-3 bg-red-100 dark:bg-red-900/50 rounded-xl">
              <AlertTriangle className="h-7 w-7 text-red-600 dark:text-red-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Actions rapides */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Actions Rapides</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button 
              onClick={() => handleQuickAction('eleves')}
              className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 hover:shadow-md hover:scale-105 transition-all duration-200"
            >
              <div className="flex flex-col items-center space-y-3">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-xl">
                  <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="text-base font-medium text-gray-900 dark:text-white">Élèves</span>
              </div>
            </button>
            
            <button 
              onClick={() => handleQuickAction('bulletins')}
              className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 hover:shadow-md hover:scale-105 transition-all duration-200"
            >
              <div className="flex flex-col items-center space-y-3">
                <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-xl">
                  <BookOpen className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
                <span className="text-base font-medium text-gray-900 dark:text-white">Bulletins</span>
              </div>
            </button>
            
            <button 
              onClick={() => handleQuickAction('classes')}
              className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 hover:shadow-md hover:scale-105 transition-all duration-200"
            >
              <div className="flex flex-col items-center space-y-3">
                <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-xl">
                  <School className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                </div>
                <span className="text-base font-medium text-gray-900 dark:text-white">Classes</span>
              </div>
            </button>
            
            <button 
              onClick={() => handleQuickAction('rapports')}
              className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 hover:shadow-md hover:scale-105 transition-all duration-200"
            >
              <div className="flex flex-col items-center space-y-3">
                <div className="p-3 bg-orange-100 dark:bg-orange-900/50 rounded-xl">
                  <BarChart3 className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                </div>
                <span className="text-base font-medium text-gray-900 dark:text-white">Rapports</span>
              </div>
            </button>
          </div>
        </div>

        {/* Activités récentes */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Activités</h2>
            <Clock className="h-5 w-5 text-gray-500 dark:text-gray-400" />
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
            <div className="p-6 space-y-5">
              {recentActivities.slice(0, 4).map((activity) => (
                <div 
                  key={activity.id} 
                  onClick={() => handleActivityClick(activity)}
                  className="flex items-start space-x-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-700 rounded-lg p-2 -m-2 transition-colors"
                >
                  <div className={`p-3 rounded-xl ${activity.color === 'text-success' ? 'bg-green-100 dark:bg-green-900/50' :
                    activity.color === 'text-info' ? 'bg-blue-100 dark:bg-blue-900/50' :
                    activity.color === 'text-accent' ? 'bg-purple-100 dark:bg-purple-900/50' :
                    'bg-yellow-100 dark:bg-yellow-900/50'}`}>
                    <activity.icon className={`h-5 w-5 ${
                      activity.color === 'text-success' ? 'text-green-600 dark:text-green-400' :
                      activity.color === 'text-info' ? 'text-blue-600 dark:text-blue-400' :
                      activity.color === 'text-accent' ? 'text-purple-600 dark:text-purple-400' :
                      'text-yellow-600 dark:text-yellow-400'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-base font-medium text-gray-900 dark:text-white">{activity.title}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{activity.description}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-6 py-4 bg-gray-50 dark:bg-slate-700/50 border-t border-gray-200 dark:border-slate-600">
              <button 
                onClick={handleViewAllActivities}
                className="text-base font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
              >
                Voir tout →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Graphiques de performance */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-text">Analyses & Tendances</h2>
          <div className="text-sm text-text-muted">Données en temps réel</div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div 
            onClick={() => handleChartClick('inscriptions')}
            className="bg-surface rounded-2xl shadow-sm border border-border p-8 cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-text">Évolution des Inscriptions</h3>
              <TrendingUp className="h-5 w-5 text-success" />
            </div>
            <div className="h-64 flex items-center justify-center text-text-muted">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <p className="font-medium text-text mb-2">Graphique des inscriptions</p>
                <p className="text-sm text-text-muted">(Cliquez pour voir les détails)</p>
                <div className="mt-4 px-4 py-2 bg-info-50 rounded-lg">
                  <p className="text-xs text-info-700">+5.2% ce mois</p>
                </div>
              </div>
            </div>
          </div>

          <div 
            onClick={() => handleChartClick('financiere')}
            className="bg-surface rounded-2xl shadow-sm border border-border p-8 cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-text">Performance Financière</h3>
              <DollarSign className="h-5 w-5 text-success" />
            </div>
            <div className="h-64 flex items-center justify-center text-text-muted">
              <div className="text-center">
                <div className="w-16 h-16 bg-success-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-8 w-8 text-success" />
                </div>
                <p className="font-medium text-text mb-2">Graphique des revenus</p>
                <p className="text-sm text-text-muted">(Cliquez pour voir les détails)</p>
                <div className="mt-4 px-4 py-2 bg-success-50 rounded-lg">
                  <p className="text-xs text-success-700">+12.5% vs mois dernier</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal des Alertes */}
      {showAlertsModal && selectedAlert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{selectedAlert.title}</h2>
                <button
                  onClick={() => setShowAlertsModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {selectedAlert.type === 'warning' && selectedAlert.title.includes('Paiements') ? (
                <div className="space-y-4">
                  <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4">
                    <p className="text-orange-800 dark:text-orange-200">{selectedAlert.message}</p>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200 dark:border-slate-700">
                          <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Élève</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Classe</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Montant</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">Retard</th>
                          <th className="text-right py-3 px-4 font-medium text-gray-900 dark:text-white">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedAlert.details.map((item: AlertDetail, index: number) => (
                          <tr key={index} className="border-b border-gray-100 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700">
                            <td className="py-4 px-4 font-medium text-gray-900 dark:text-white">{item.studentName}</td>
                            <td className="py-4 px-4 text-gray-600 dark:text-gray-400">{item.className}</td>
                            <td className="py-4 px-4 text-gray-600 dark:text-gray-400">{item.montant}</td>
                            <td className="py-4 px-4">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300">
                                {item.retard}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-right">
                              <button
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  console.log('Bouton Contacter cliqué pour:', item.studentName);
                                  handleContactParent(item.studentName || 'Élève inconnu');
                                }}
                                className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium text-sm px-3 py-1 rounded hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                              >
                                Contacter
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : selectedAlert.type === 'info' && selectedAlert.title.includes('Bulletins') ? (
                <div className="space-y-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                    <p className="text-blue-800 dark:text-blue-200">{selectedAlert.message}</p>
                  </div>
                  
                  <div className="grid gap-4">
                    {selectedAlert.details.map((item: AlertDetail, index: number) => (
                      <div key={index} className="bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-700 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-medium text-gray-900 dark:text-white">{item.className}</h3>
                            <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                              <p>{item.periode} • {item.eleves} élèves • {item.enseignant}</p>
                            </div>
                          </div>
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              console.log('Bouton Valider cliqué pour:', item.className);
                              handleValidateBulletin(item.className);
                            }}
                            className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                          >
                            <CheckCircle className="h-4 w-4" />
                            <span>Valider</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="flex justify-end mt-6">
                <button
                  onClick={() => setShowAlertsModal(false)}
                  className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEcoleDashboard;
