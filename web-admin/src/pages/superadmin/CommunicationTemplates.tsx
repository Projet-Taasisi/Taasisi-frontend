import React, { useState } from 'react';
import { 
  FileText, 
  Plus, 
  Edit3, 
  Trash2, 
  Copy, 
  Send, 
  Eye, 
  Save,
  Search,
  Filter,
  Mail,
  MessageSquare,
  Bell,
  Users,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  Globe
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminBadge,
  SuperAdminInput
} from '../../components/ui/superadmin';

interface CommunicationTemplate {
  id: string;
  name: string;
  description: string;
  type: 'email' | 'sms' | 'notification' | 'system';
  category: 'welcome' | 'notification' | 'reminder' | 'alert' | 'report' | 'custom';
  status: 'active' | 'draft' | 'archived';
  subject?: string;
  content: string;
  variables: string[];
  lastModified: string;
  createdBy: string;
  usageCount: number;
  language: string;
}

const CommunicationTemplates: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTemplate, setSelectedTemplate] = useState<CommunicationTemplate | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const [templates, setTemplates] = useState<CommunicationTemplate[]>([
    {
      id: '1',
      name: 'Email de Bienvenue Étudiant',
      description: 'Email envoyé automatiquement lors de l\'inscription d\'un nouvel étudiant',
      type: 'email',
      category: 'welcome',
      status: 'active',
      subject: 'Bienvenue sur EduEmpower, {{student_name}} !',
      content: `Bonjour {{student_name}},

Bienvenue dans votre nouvelle école {{school_name}} !

Nous sommes ravis de vous accueillir dans notre plateforme éducative. Voici vos informations de connexion :

- Identifiant : {{student_id}}
- Mot de passe temporaire : {{temp_password}}

Vous pouvez vous connecter à l'adresse : {{platform_url}}

N'hésitez pas à nous contacter si vous avez des questions.

Cordialement,
L'équipe {{school_name}}`,
      variables: ['student_name', 'school_name', 'student_id', 'temp_password', 'platform_url'],
      lastModified: '2024-01-08T10:30:00Z',
      createdBy: 'Admin Système',
      usageCount: 156,
      language: 'fr'
    },
    {
      id: '2',
      name: 'Notification Absence',
      description: 'Notification envoyée aux parents en cas d\'absence non justifiée',
      type: 'notification',
      category: 'alert',
      status: 'active',
      subject: 'Absence de {{student_name}} - {{date}}',
      content: `Cher(e) {{parent_name}},

Nous vous informons que votre enfant {{student_name}} a été marqué(e) absent(e) le {{date}} à {{time}}.

Cours concerné : {{subject_name}}
Professeur : {{teacher_name}}

Si cette absence est justifiée, merci de nous fournir un justificatif.

Cordialement,
{{school_name}}`,
      variables: ['parent_name', 'student_name', 'date', 'time', 'subject_name', 'teacher_name', 'school_name'],
      lastModified: '2024-01-07T14:15:00Z',
      createdBy: 'Marie Dubois',
      usageCount: 89,
      language: 'fr'
    },
    {
      id: '3',
      name: 'SMS Rappel Réunion',
      description: 'SMS de rappel pour les réunions parents-professeurs',
      type: 'sms',
      category: 'reminder',
      status: 'active',
      content: `Rappel : Réunion parents-professeurs le {{date}} à {{time}}. École {{school_name}}. Merci de confirmer votre présence.`,
      variables: ['date', 'time', 'school_name'],
      lastModified: '2024-01-06T16:45:00Z',
      createdBy: 'Jean Martin',
      usageCount: 234,
      language: 'fr'
    },
    {
      id: '4',
      name: 'Rapport Mensuel Performances',
      description: 'Email de rapport mensuel des performances envoyé aux parents',
      type: 'email',
      category: 'report',
      status: 'draft',
      subject: 'Rapport mensuel - {{student_name}} - {{month}} {{year}}',
      content: `Cher(e) {{parent_name}},

Voici le rapport mensuel des performances de {{student_name}} pour le mois de {{month}} {{year}}.

RÉSULTATS GÉNÉRAUX :
- Moyenne générale : {{general_average}}/20
- Rang dans la classe : {{class_rank}}/{{total_students}}
- Nombre d'absences : {{absences_count}}

DÉTAIL PAR MATIÈRE :
{{subjects_details}}

COMMENTAIRES DES PROFESSEURS :
{{teachers_comments}}

Cordialement,
L'équipe pédagogique de {{school_name}}`,
      variables: ['parent_name', 'student_name', 'month', 'year', 'general_average', 'class_rank', 'total_students', 'absences_count', 'subjects_details', 'teachers_comments', 'school_name'],
      lastModified: '2024-01-05T09:20:00Z',
      createdBy: 'Sophie Laurent',
      usageCount: 0,
      language: 'fr'
    },
    {
      id: '5',
      name: 'Alerte Système Maintenance',
      description: 'Notification système pour informer d\'une maintenance programmée',
      type: 'system',
      category: 'alert',
      status: 'archived',
      subject: 'Maintenance programmée - {{maintenance_date}}',
      content: `Chers utilisateurs,

Une maintenance système est programmée le {{maintenance_date}} de {{start_time}} à {{end_time}}.

Pendant cette période, la plateforme sera temporairement indisponible.

Nous nous excusons pour la gêne occasionnée.

L'équipe technique EduEmpower`,
      variables: ['maintenance_date', 'start_time', 'end_time'],
      lastModified: '2024-01-03T11:00:00Z',
      createdBy: 'Admin Technique',
      usageCount: 1,
      language: 'fr'
    }
  ]);

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || template.type === selectedType;
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    
    return matchesSearch && matchesType && matchesCategory;
  });

  const getTypeIcon = (type: CommunicationTemplate['type']) => {
    switch (type) {
      case 'email':
        return <Mail className="w-5 h-5" />;
      case 'sms':
        return <MessageSquare className="w-5 h-5" />;
      case 'notification':
        return <Bell className="w-5 h-5" />;
      case 'system':
        return <Globe className="w-5 h-5" />;
      default:
        return <FileText className="w-5 h-5" />;
    }
  };

  const getStatusColor = (status: CommunicationTemplate['status']) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'draft':
        return 'warning';
      case 'archived':
        return 'default';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status: CommunicationTemplate['status']) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-5 h-5" />;
      case 'draft':
        return <Clock className="w-5 h-5" />;
      case 'archived':
        return <XCircle className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
    }
  };

  const handleEditTemplate = (template: CommunicationTemplate) => {
    setSelectedTemplate(template);
    setIsEditing(true);
  };

  const handlePreviewTemplate = (template: CommunicationTemplate) => {
    setSelectedTemplate(template);
    setShowPreview(true);
  };

  const handleDuplicateTemplate = (template: CommunicationTemplate) => {
    const newTemplate = {
      ...template,
      id: Date.now().toString(),
      name: `${template.name} (Copie)`,
      status: 'draft' as const,
      lastModified: new Date().toISOString(),
      usageCount: 0
    };
    setTemplates(prev => [newTemplate, ...prev]);
  };

  const renderTemplateEditor = () => {
    if (!selectedTemplate || !isEditing) return null;

    return (
      <SuperAdminCard>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Modifier le Template
            </h3>
            <div className="flex space-x-2">
              <SuperAdminButton variant="outline" onClick={() => setIsEditing(false)}>
                Annuler
              </SuperAdminButton>
              <SuperAdminButton>
                <Save className="w-5 h-5 mr-2" />
                Sauvegarder
              </SuperAdminButton>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Nom du template
              </label>
              <input
                type="text"
                value={selectedTemplate.name}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Type
              </label>
              <select
                value={selectedTemplate.type}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              >
                <option value="email">Email</option>
                <option value="sms">SMS</option>
                <option value="notification">Notification</option>
                <option value="system">Système</option>
              </select>
            </div>

            {selectedTemplate.subject && (
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Sujet
                </label>
                <input
                  type="text"
                  value={selectedTemplate.subject}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
              </div>
            )}

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Contenu
              </label>
              <textarea
                value={selectedTemplate.content}
                rows={12}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Variables disponibles
              </label>
              <div className="flex flex-wrap gap-2">
                {selectedTemplate.variables.map(variable => (
                  <span
                    key={variable}
                    className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full dark:bg-blue-900/50 dark:text-blue-300"
                  >
                    {`{{${variable}}}`}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SuperAdminCard>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
            <FileText className="w-8 h-8 mr-3 text-blue-600" />
            Templates de Communication
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            Gérez les modèles d'emails, SMS et notifications de la plateforme
          </p>
        </div>
        
        <SuperAdminButton>
          <Plus className="w-5 h-5 mr-2" />
          Nouveau Template
        </SuperAdminButton>
      </div>

      {/* Filters */}
      <SuperAdminCard>
        <div className="p-6">
          <div className="grid gap-4 md:grid-cols-4">
            <div>
              <SuperAdminInput
                placeholder="Rechercher un template..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={<Search className="w-5 h-5" />}
              />
            </div>
            
            <div>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              >
                <option value="all">Tous les types</option>
                <option value="email">Email</option>
                <option value="sms">SMS</option>
                <option value="notification">Notification</option>
                <option value="system">Système</option>
              </select>
            </div>
            
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              >
                <option value="all">Toutes les catégories</option>
                <option value="welcome">Bienvenue</option>
                <option value="notification">Notification</option>
                <option value="reminder">Rappel</option>
                <option value="alert">Alerte</option>
                <option value="report">Rapport</option>
                <option value="custom">Personnalisé</option>
              </select>
            </div>
            
            <div className="text-sm text-gray-600 dark:text-gray-300 flex items-center">
              {filteredTemplates.length} template(s) trouvé(s)
            </div>
          </div>
        </div>
      </SuperAdminCard>

      {/* Template Editor */}
      {renderTemplateEditor()}

      {/* Templates List */}
      <div className="grid gap-4">
        {filteredTemplates.map((template) => (
          <SuperAdminCard key={template.id}>
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="flex items-center justify-center w-8 h-8 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                      {getTypeIcon(template.type)}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {template.name}
                    </h3>
                    <SuperAdminBadge variant={getStatusColor(template.status)}>
                      <div className="flex items-center">
                        {getStatusIcon(template.status)}
                        <span className="ml-1 capitalize">{template.status}</span>
                      </div>
                    </SuperAdminBadge>
                    <SuperAdminBadge variant="default">
                      {template.type.toUpperCase()}
                    </SuperAdminBadge>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-3">
                    {template.description}
                  </p>
                  
                  {template.subject && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                      <strong>Sujet:</strong> {template.subject}
                    </p>
                  )}
                  
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>Utilisé {template.usageCount} fois</span>
                    <span>Modifié le {new Date(template.lastModified).toLocaleDateString('fr-FR')}</span>
                    <span>Par {template.createdBy}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mt-3">
                    {template.variables.slice(0, 5).map(variable => (
                      <span
                        key={variable}
                        className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded dark:bg-gray-700 dark:text-gray-300"
                      >
                        {`{{${variable}}}`}
                      </span>
                    ))}
                    {template.variables.length > 5 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded dark:bg-gray-700 dark:text-gray-300">
                        +{template.variables.length - 5} autres
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 ml-4">
                  <SuperAdminButton
                    variant="outline"
                    size="sm"
                    onClick={() => handlePreviewTemplate(template)}
                  >
                    <Eye className="w-5 h-5" />
                  </SuperAdminButton>
                  
                  <SuperAdminButton
                    variant="outline"
                    size="sm"
                    onClick={() => handleDuplicateTemplate(template)}
                  >
                    <Copy className="w-5 h-5" />
                  </SuperAdminButton>
                  
                  <SuperAdminButton
                    variant="outline"
                    size="sm"
                    onClick={() => handleEditTemplate(template)}
                  >
                    <Edit3 className="w-5 h-5" />
                  </SuperAdminButton>
                  
                  <SuperAdminButton
                    variant="outline"
                    size="sm"
                  >
                    <Send className="w-5 h-5" />
                  </SuperAdminButton>
                </div>
              </div>
            </div>
          </SuperAdminCard>
        ))}
      </div>
    </div>
  );
};

export default CommunicationTemplates;
