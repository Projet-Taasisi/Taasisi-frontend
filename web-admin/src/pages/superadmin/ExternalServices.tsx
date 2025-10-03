import React, { useState } from 'react';
import { 
  Cog, 
  Save, 
  RefreshCw, 
  Plus, 
  Trash2, 
  Edit3,
  Eye,
  EyeOff,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ExternalLink,
  Key,
  Globe,
  Mail,
  MessageSquare,
  CreditCard,
  Cloud,
  Database,
  Shield,
  Zap
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminBadge,
  SuperAdminInput
} from '../../components/ui/superadmin';

interface ExternalService {
  id: string;
  name: string;
  description: string;
  category: 'payment' | 'email' | 'sms' | 'storage' | 'analytics' | 'security' | 'api';
  status: 'active' | 'inactive' | 'error';
  icon: React.ReactNode;
  config: ServiceConfig[];
  lastSync?: string;
  version?: string;
  endpoint?: string;
}

interface ServiceConfig {
  key: string;
  label: string;
  type: 'text' | 'password' | 'url' | 'number' | 'boolean';
  value: string | number | boolean;
  required: boolean;
  description?: string;
}

const ExternalServices: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [editingService, setEditingService] = useState<string | null>(null);
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});
  const [testingConnection, setTestingConnection] = useState<string | null>(null);

  const [services, setServices] = useState<ExternalService[]>([
    {
      id: 'stripe',
      name: 'Stripe',
      description: 'Plateforme de paiement en ligne',
      category: 'payment',
      status: 'active',
      icon: <CreditCard className="w-5 h-5" />,
      endpoint: 'https://api.stripe.com',
      version: 'v1',
      lastSync: '2024-01-08 14:30:00',
      config: [
        {
          key: 'public_key',
          label: 'Clé publique',
          type: 'text',
          value: 'pk_test_...',
          required: true,
          description: 'Clé publique Stripe pour les paiements'
        },
        {
          key: 'secret_key',
          label: 'Clé secrète',
          type: 'password',
          value: 'sk_test_...',
          required: true,
          description: 'Clé secrète Stripe (gardée confidentielle)'
        },
        {
          key: 'webhook_secret',
          label: 'Secret webhook',
          type: 'password',
          value: 'whsec_...',
          required: true,
          description: 'Secret pour valider les webhooks Stripe'
        }
      ]
    },
    {
      id: 'sendgrid',
      name: 'SendGrid',
      description: 'Service d\'envoi d\'emails transactionnels',
      category: 'email',
      status: 'active',
      icon: <Mail className="w-5 h-5" />,
      endpoint: 'https://api.sendgrid.com',
      version: 'v3',
      lastSync: '2024-01-08 14:25:00',
      config: [
        {
          key: 'api_key',
          label: 'Clé API',
          type: 'password',
          value: 'SG.xxx...',
          required: true,
          description: 'Clé API SendGrid pour l\'envoi d\'emails'
        },
        {
          key: 'from_email',
          label: 'Email expéditeur',
          type: 'text',
          value: 'noreply@eduempower.com',
          required: true,
          description: 'Adresse email par défaut pour l\'envoi'
        },
        {
          key: 'from_name',
          label: 'Nom expéditeur',
          type: 'text',
          value: 'EduEmpower',
          required: true,
          description: 'Nom affiché comme expéditeur'
        }
      ]
    },
    {
      id: 'twilio',
      name: 'Twilio',
      description: 'Service SMS et communications',
      category: 'sms',
      status: 'inactive',
      icon: <MessageSquare className="w-5 h-5" />,
      endpoint: 'https://api.twilio.com',
      version: '2010-04-01',
      config: [
        {
          key: 'account_sid',
          label: 'Account SID',
          type: 'text',
          value: 'AC...',
          required: true,
          description: 'Identifiant du compte Twilio'
        },
        {
          key: 'auth_token',
          label: 'Token d\'authentification',
          type: 'password',
          value: '',
          required: true,
          description: 'Token secret pour l\'API Twilio'
        },
        {
          key: 'phone_number',
          label: 'Numéro de téléphone',
          type: 'text',
          value: '+33123456789',
          required: true,
          description: 'Numéro Twilio pour l\'envoi de SMS'
        }
      ]
    },
    {
      id: 'aws_s3',
      name: 'Amazon S3',
      description: 'Stockage de fichiers dans le cloud',
      category: 'storage',
      status: 'error',
      icon: <Cloud className="w-5 h-5" />,
      endpoint: 'https://s3.amazonaws.com',
      config: [
        {
          key: 'access_key_id',
          label: 'Access Key ID',
          type: 'text',
          value: 'AKIA...',
          required: true,
          description: 'Clé d\'accès AWS'
        },
        {
          key: 'secret_access_key',
          label: 'Secret Access Key',
          type: 'password',
          value: '',
          required: true,
          description: 'Clé secrète AWS'
        },
        {
          key: 'bucket_name',
          label: 'Nom du bucket',
          type: 'text',
          value: 'eduempower-files',
          required: true,
          description: 'Nom du bucket S3 pour le stockage'
        },
        {
          key: 'region',
          label: 'Région',
          type: 'text',
          value: 'eu-west-1',
          required: true,
          description: 'Région AWS du bucket'
        }
      ]
    },
    {
      id: 'google_analytics',
      name: 'Google Analytics',
      description: 'Analyse du trafic et comportement utilisateur',
      category: 'analytics',
      status: 'active',
      icon: <Zap className="w-5 h-5" />,
      endpoint: 'https://www.google-analytics.com',
      version: 'GA4',
      lastSync: '2024-01-08 14:20:00',
      config: [
        {
          key: 'measurement_id',
          label: 'Measurement ID',
          type: 'text',
          value: 'G-XXXXXXXXXX',
          required: true,
          description: 'ID de mesure Google Analytics 4'
        },
        {
          key: 'api_secret',
          label: 'API Secret',
          type: 'password',
          value: 'xxx...',
          required: false,
          description: 'Secret pour l\'API Measurement Protocol'
        }
      ]
    }
  ]);

  const getStatusColor = (status: ExternalService['status']) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'inactive':
        return 'default';
      case 'error':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status: ExternalService['status']) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-5 h-5" />;
      case 'inactive':
        return <XCircle className="w-5 h-5" />;
      case 'error':
        return <AlertTriangle className="w-5 h-5" />;
      default:
        return <XCircle className="w-5 h-5" />;
    }
  };

  const getCategoryIcon = (category: ExternalService['category']) => {
    switch (category) {
      case 'payment':
        return <CreditCard className="w-5 h-5" />;
      case 'email':
        return <Mail className="w-5 h-5" />;
      case 'sms':
        return <MessageSquare className="w-5 h-5" />;
      case 'storage':
        return <Cloud className="w-5 h-5" />;
      case 'analytics':
        return <Zap className="w-5 h-5" />;
      case 'security':
        return <Shield className="w-5 h-5" />;
      case 'api':
        return <Globe className="w-5 h-5" />;
      default:
        return <Cog className="w-5 h-5" />;
    }
  };

  const handleConfigChange = (serviceId: string, configKey: string, value: any) => {
    setServices(prev => prev.map(service => {
      if (service.id === serviceId) {
        return {
          ...service,
          config: service.config.map(config =>
            config.key === configKey ? { ...config, value } : config
          )
        };
      }
      return service;
    }));
  };

  const togglePasswordVisibility = (key: string) => {
    setShowPasswords(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleTestConnection = async (serviceId: string) => {
    setTestingConnection(serviceId);
    try {
      // Simulation du test de connexion
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mise à jour du statut du service
      setServices(prev => prev.map(service => 
        service.id === serviceId 
          ? { ...service, status: 'active', lastSync: new Date().toISOString() }
          : service
      ));
    } catch (error) {
      setServices(prev => prev.map(service => 
        service.id === serviceId 
          ? { ...service, status: 'error' }
          : service
      ));
    } finally {
      setTestingConnection(null);
    }
  };

  const handleSaveService = async (serviceId: string) => {
    setLoading(true);
    try {
      // Simulation de la sauvegarde
      await new Promise(resolve => setTimeout(resolve, 1000));
      setEditingService(null);
      console.log('Service sauvegardé:', serviceId);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderConfigField = (service: ExternalService, config: ServiceConfig) => {
    const fieldId = `${service.id}_${config.key}`;
    
    if (config.type === 'password') {
      return (
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {config.label}
            {config.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <div className="relative">
            <input
              type={showPasswords[fieldId] ? 'text' : 'password'}
              value={config.value as string}
              onChange={(e) => handleConfigChange(service.id, config.key, e.target.value)}
              className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              disabled={editingService !== service.id}
            />
            <button
              type="button"
              onClick={() => togglePasswordVisibility(fieldId)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
            >
              {showPasswords[fieldId] ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
          {config.description && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {config.description}
            </p>
          )}
        </div>
      );
    }

    if (config.type === 'boolean') {
      return (
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              {config.label}
              {config.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            {config.description && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {config.description}
              </p>
            )}
          </div>
          <label className="relative inline-flex items-center cursor-pointer ml-4">
            <input
              type="checkbox"
              checked={config.value as boolean}
              onChange={(e) => handleConfigChange(service.id, config.key, e.target.checked)}
              className="sr-only peer"
              disabled={editingService !== service.id}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
          </label>
        </div>
      );
    }

    return (
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {config.label}
          {config.required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <input
          type={config.type}
          value={config.value as string}
          onChange={(e) => handleConfigChange(service.id, config.key, 
            config.type === 'number' ? Number(e.target.value) : e.target.value
          )}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          disabled={editingService !== service.id}
        />
        {config.description && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {config.description}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
            <Cog className="w-8 h-8 mr-3 text-blue-600" />
            Services Externes
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            Configuration et gestion des intégrations avec les services tiers
          </p>
        </div>
        
        <SuperAdminButton>
          <Plus className="w-5 h-5 mr-2" />
          Ajouter un service
        </SuperAdminButton>
      </div>

      {/* Services Grid */}
      <div className="grid gap-6">
        {services.map((service) => (
          <SuperAdminCard key={service.id}>
            <div className="p-6">
              {/* Service Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-lg mr-4">
                    {service.icon}
                  </div>
                  <div>
                    <div className="flex items-center space-x-3">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {service.name}
                      </h3>
                      <SuperAdminBadge variant={getStatusColor(service.status)}>
                        <div className="flex items-center">
                          {getStatusIcon(service.status)}
                          <span className="ml-1 capitalize">{service.status}</span>
                        </div>
                      </SuperAdminBadge>
                      <SuperAdminBadge variant="default">
                        <div className="flex items-center">
                          {getCategoryIcon(service.category)}
                          <span className="ml-1 capitalize">{service.category}</span>
                        </div>
                      </SuperAdminBadge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                      {service.description}
                    </p>
                    {service.endpoint && (
                      <div className="flex items-center mt-2 text-xs text-gray-500">
                        <ExternalLink className="w-5 h-5 mr-1" />
                        {service.endpoint}
                        {service.version && <span className="ml-2">v{service.version}</span>}
                      </div>
                    )}
                    {service.lastSync && (
                      <p className="text-xs text-gray-500 mt-1">
                        Dernière synchronisation: {new Date(service.lastSync).toLocaleString('fr-FR')}
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <SuperAdminButton
                    variant="outline"
                    size="sm"
                    onClick={() => handleTestConnection(service.id)}
                    loading={testingConnection === service.id}
                    disabled={testingConnection !== null}
                  >
                    <CheckCircle className="w-5 h-5 mr-1" />
                    Tester
                  </SuperAdminButton>
                  
                  {editingService === service.id ? (
                    <div className="flex space-x-2">
                      <SuperAdminButton
                        size="sm"
                        onClick={() => handleSaveService(service.id)}
                        loading={loading}
                      >
                        <Save className="w-5 h-5 mr-1" />
                        Sauvegarder
                      </SuperAdminButton>
                      <SuperAdminButton
                        variant="outline"
                        size="sm"
                        onClick={() => setEditingService(null)}
                      >
                        Annuler
                      </SuperAdminButton>
                    </div>
                  ) : (
                    <SuperAdminButton
                      variant="outline"
                      size="sm"
                      onClick={() => setEditingService(service.id)}
                    >
                      <Edit3 className="w-5 h-5 mr-1" />
                      Modifier
                    </SuperAdminButton>
                  )}
                </div>
              </div>

              {/* Configuration Fields */}
              <div className="grid gap-4 md:grid-cols-2">
                {service.config.map((config) => (
                  <div key={config.key}>
                    {renderConfigField(service, config)}
                  </div>
                ))}
              </div>
            </div>
          </SuperAdminCard>
        ))}
      </div>
    </div>
  );
};

export default ExternalServices;
