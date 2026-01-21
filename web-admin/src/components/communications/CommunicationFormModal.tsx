import React, { useState } from 'react';
import { Send, Users, FileText, Calendar, Upload, X, Plus } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Badge } from '../ui/Badge';
import { Textarea } from '../ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
// import { useAuth } from '../../contexts/AuthContext'; // Removed unused import

interface Recipient {
  id: string;
  name: string;
  type: 'STUDENT' | 'PARENT' | 'TEACHER' | 'STAFF' | 'CLASS' | 'ALL';
  email?: string;
  phone?: string;
}

interface Attachment {
  id: string;
  name: string;
  size: number;
  type: string;
}

interface CommunicationData {
  subject: string;
  message: string;
  priority: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT';
  type: 'GENERAL' | 'ACADEMIC' | 'ADMINISTRATIVE' | 'EMERGENCY' | 'EVENT';
  scheduledDate: string;
  scheduledTime: string;
  recipients: Recipient[];
  attachments: Attachment[];
  isDraft: boolean;
}

interface CommunicationFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CommunicationData) => void;
}

const CommunicationFormModal: React.FC<CommunicationFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit
}) => {
  const [formData, setFormData] = useState({
    subject: '',
    message: '',
    priority: 'NORMAL' as 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT',
    type: 'GENERAL' as 'GENERAL' | 'ACADEMIC' | 'ADMINISTRATIVE' | 'EMERGENCY' | 'EVENT',
    scheduledDate: '',
    scheduledTime: ''
  });
  
  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [selectedRecipientType, setSelectedRecipientType] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [loading, setLoading] = useState(false);

  const priorityOptions = [
    { value: 'LOW', label: 'Faible' },
    { value: 'NORMAL', label: 'Normal' },
    { value: 'HIGH', label: 'Élevée' },
    { value: 'URGENT', label: 'Urgent' }
  ];

  const typeOptions = [
    { value: 'GENERAL', label: 'Général' },
    { value: 'ACADEMIC', label: 'Académique' },
    { value: 'ADMINISTRATIVE', label: 'Administratif' },
    { value: 'EMERGENCY', label: 'Urgence' },
    { value: 'EVENT', label: 'Événement' }
  ];

  const recipientTypeOptions = [
    { value: 'ALL', label: 'Tous les utilisateurs' },
    { value: 'STUDENT', label: 'Élèves' },
    { value: 'PARENT', label: 'Parents' },
    { value: 'TEACHER', label: 'Enseignants' },
    { value: 'STAFF', label: 'Personnel' },
    { value: 'CLASS', label: 'Classe spécifique' }
  ];

  const classOptions = [
    { value: '7eme-a', label: '7ème A' },
    { value: '7eme-b', label: '7ème B' },
    { value: '8eme-a', label: '8ème A' },
    { value: '8eme-b', label: '8ème B' },
    { value: '1ere-sci', label: '1ère Scientifique' },
    { value: '2eme-lit', label: '2ème Littéraire' }
  ];

  const handleAddRecipient = () => {
    if (!selectedRecipientType) return;

    let newRecipient: Recipient;

    if (selectedRecipientType === 'CLASS' && selectedClass) {
      const classLabel = classOptions.find(c => c.value === selectedClass)?.label || selectedClass;
      newRecipient = {
        id: `class-${selectedClass}`,
        name: `Classe ${classLabel}`,
        type: 'CLASS'
      };
    } else {
      const typeLabel = recipientTypeOptions.find(t => t.value === selectedRecipientType)?.label || selectedRecipientType;
      newRecipient = {
        id: selectedRecipientType,
        name: typeLabel,
        type: selectedRecipientType as Recipient['type']
      };
    }

    if (!recipients.find(r => r.id === newRecipient.id)) {
      setRecipients([...recipients, newRecipient]);
    }

    setSelectedRecipientType('');
    setSelectedClass('');
  };

  const handleRemoveRecipient = (id: string) => {
    setRecipients(recipients.filter(r => r.id !== id));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      const attachment: Attachment = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: file.size,
        type: file.type
      };
      setAttachments(prev => [...prev, attachment]);
    });
  };

  const handleRemoveAttachment = (id: string) => {
    setAttachments(attachments.filter(a => a.id !== id));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleSubmit = async (isDraft: boolean = false) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const communicationData: CommunicationData = {
        ...formData,
        recipients,
        attachments,
        isDraft
      };

      onSubmit(communicationData);
      
      // Reset form
      setFormData({
        subject: '',
        message: '',
        priority: 'NORMAL',
        type: 'GENERAL',
        scheduledDate: '',
        scheduledTime: ''
      });
      setRecipients([]);
      setAttachments([]);
      
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'LOW': return 'bg-gray-100 text-gray-800';
      case 'NORMAL': return 'bg-blue-100 text-blue-800';
      case 'HIGH': return 'bg-orange-100 text-orange-800';
      case 'URGENT': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Send className="h-6 w-6 text-edu-primary-600" />
            <span>Nouvelle Communication</span>
          </DialogTitle>
          <DialogDescription>
            Créer et envoyer une communication à la communauté scolaire
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          {/* Formulaire principal */}
          <div className="lg:col-span-2 space-y-6">
            {/* Informations de base */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-edu-gray-900">Informations de Base</h3>
              
              <div>
                <label className="text-sm font-medium text-edu-gray-700">Sujet *</label>
                <Input
                  value={formData.subject}
                  onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                  placeholder="Ex: Réunion parents-professeurs"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-edu-gray-700">Type</label>
                  <Select
                    options={typeOptions}
                    value={formData.type}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, type: value as CommunicationData['type'] }))}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-edu-gray-700">Priorité</label>
                  <Select
                    options={priorityOptions}
                    value={formData.priority}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, priority: value as CommunicationData['priority'] }))}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-edu-gray-700">Message *</label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  placeholder="Rédigez votre message ici..."
                  rows={6}
                  required
                />
              </div>
            </div>

            {/* Programmation */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-edu-gray-900">Programmation (Optionnel)</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-edu-gray-700">Date d'envoi</label>
                  <Input
                    type="date"
                    value={formData.scheduledDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, scheduledDate: e.target.value }))}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-edu-gray-700">Heure d'envoi</label>
                  <Input
                    type="time"
                    value={formData.scheduledTime}
                    onChange={(e) => setFormData(prev => ({ ...prev, scheduledTime: e.target.value }))}
                  />
                </div>
              </div>
            </div>

            {/* Pièces jointes */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-edu-gray-900">Pièces Jointes</h3>
              
              <div>
                <input
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.gif"
                />
                <label
                  htmlFor="file-upload"
                  className="flex items-center justify-center w-full h-24 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-edu-primary-500 hover:bg-edu-primary-50"
                >
                  <div className="text-center">
                    <Upload className="h-6 w-6 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Cliquez pour ajouter des fichiers</p>
                    <p className="text-xs text-gray-500">PDF, DOC, Images (Max 10MB)</p>
                  </div>
                </label>
              </div>

              {attachments.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-edu-gray-700">
                    Fichiers attachés ({attachments.length})
                  </h4>
                  {attachments.map(attachment => (
                    <div
                      key={attachment.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <FileText className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{attachment.name}</p>
                          <p className="text-xs text-gray-500">{formatFileSize(attachment.size)}</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveAttachment(attachment.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar - Destinataires et Aperçu */}
          <div className="space-y-6">
            {/* Destinataires */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-edu-gray-900">Destinataires</h3>
              
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-edu-gray-700">Type de destinataire</label>
                  <Select
                    options={recipientTypeOptions}
                    value={selectedRecipientType}
                    onValueChange={setSelectedRecipientType}
                    placeholder="Choisir un type"
                  />
                </div>

                {selectedRecipientType === 'CLASS' && (
                  <div>
                    <label className="text-sm font-medium text-edu-gray-700">Classe</label>
                    <Select
                      options={classOptions}
                      value={selectedClass}
                      onValueChange={setSelectedClass}
                      placeholder="Choisir une classe"
                    />
                  </div>
                )}

                <Button
                  onClick={handleAddRecipient}
                  disabled={!selectedRecipientType || (selectedRecipientType === 'CLASS' && !selectedClass)}
                  className="w-full"
                  variant="outline"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Ajouter
                </Button>
              </div>

              {recipients.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-edu-gray-700">
                    Destinataires sélectionnés ({recipients.length})
                  </h4>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {recipients.map(recipient => (
                      <div
                        key={recipient.id}
                        className="flex items-center justify-between p-2 bg-edu-primary-50 rounded-lg"
                      >
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-edu-primary-600" />
                          <span className="text-sm font-medium text-edu-primary-900">
                            {recipient.name}
                          </span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveRecipient(recipient.id)}
                          className="text-red-600 hover:text-red-700 h-6 w-6 p-0"
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Aperçu */}
            <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
              <h3 className="text-lg font-medium text-edu-gray-900">Aperçu</h3>
              
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-500">Sujet</p>
                  <p className="text-sm font-medium">
                    {formData.subject || 'Aucun sujet'}
                  </p>
                </div>
                
                <div>
                  <p className="text-xs text-gray-500">Priorité</p>
                  <Badge className={getPriorityColor(formData.priority)}>
                    {priorityOptions.find(p => p.value === formData.priority)?.label}
                  </Badge>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Destinataires</p>
                  <p className="text-sm">
                    {recipients.length > 0 ? `${recipients.length} groupe(s)` : 'Aucun destinataire'}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Pièces jointes</p>
                  <p className="text-sm">
                    {attachments.length > 0 ? `${attachments.length} fichier(s)` : 'Aucune pièce jointe'}
                  </p>
                </div>

                {formData.scheduledDate && (
                  <div>
                    <p className="text-xs text-gray-500">Programmé pour</p>
                    <div className="flex items-center space-x-1 text-sm">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span>
                        {new Date(formData.scheduledDate).toLocaleDateString('fr-FR')}
                        {formData.scheduledTime && ` à ${formData.scheduledTime}`}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Button
                onClick={() => handleSubmit(false)}
                disabled={!formData.subject || !formData.message || recipients.length === 0 || loading}
                className="w-full bg-edu-primary-600 hover:bg-edu-primary-700"
              >
                {loading ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Envoi...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <Send className="h-4 w-4" />
                    <span>
                      {formData.scheduledDate ? 'Programmer' : 'Envoyer'}
                    </span>
                  </div>
                )}
              </Button>
              
              <Button
                onClick={() => handleSubmit(true)}
                disabled={!formData.subject || loading}
                variant="outline"
                className="w-full"
              >
                Sauvegarder comme brouillon
              </Button>
              
              <Button
                onClick={onClose}
                variant="outline"
                className="w-full"
              >
                Annuler
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CommunicationFormModal;
