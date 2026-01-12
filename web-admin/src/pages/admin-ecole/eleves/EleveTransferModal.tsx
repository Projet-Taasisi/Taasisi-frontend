import React, { useState } from 'react';
import { 
  X, 
  ArrowRight, 
  School, 
  User, 
  FileText,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

interface EleveTransferModalProps {
  isOpen: boolean;
  onClose: () => void;
  eleve: {
    id: string;
    lastName: string;
    firstName: string;
    className: string;
    photo?: string;
  };
  onTransfer: (transferData: TransferData) => void;
}

interface TransferData {
  eleveId: string;
  transferType: 'internal' | 'external' | 'departure';
  targetClass?: string;
  targetSchool?: string;
  reason: string;
  effectiveDate: string;
  documents: string[];
  notes?: string;
}

const EleveTransferModal: React.FC<EleveTransferModalProps> = ({
  isOpen,
  onClose,
  eleve,
  onTransfer
}) => {
  const [transferType, setTransferType] = useState<'internal' | 'external' | 'departure'>('internal');
  const [targetClass, setTargetClass] = useState('');
  const [targetSchool, setTargetSchool] = useState('');
  const [reason, setReason] = useState('');
  const [effectiveDate, setEffectiveDate] = useState('');
  const [documents, setDocuments] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Classes disponibles pour transfert interne
  const availableClasses = [
    '1ère Primaire A', '1ère Primaire B',
    '2ème Primaire A', '2ème Primaire B',
    '3ème Primaire A', '3ème Primaire B',
    '4ème Primaire A', '4ème Primaire B',
    '5ème Primaire A', '5ème Primaire B',
    '6ème Primaire A', '6ème Primaire B',
    '1ère Secondaire A', '1ère Secondaire B',
    '2ème Secondaire A', '2ème Secondaire B',
    '3ème Secondaire A', '3ème Secondaire B',
    '4ème Secondaire A', '4ème Secondaire B',
    '5ème Secondaire A', '5ème Secondaire B'
  ];

  // Documents requis selon le type de transfert
  const requiredDocuments = {
    internal: ['Bulletin de notes', 'Fiche de comportement'],
    external: ['Bulletin de notes', 'Certificat de transfert', 'Fiche médicale', 'Dossier complet'],
    departure: ['Bulletin de notes', 'Certificat de fin d\'études', 'Quitus financier']
  };

  const handleDocumentToggle = (doc: string) => {
    setDocuments(prev => 
      prev.includes(doc) 
        ? prev.filter(d => d !== doc)
        : [...prev, doc]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const transferData: TransferData = {
        eleveId: eleve.id,
        transferType,
        targetClass: transferType === 'internal' ? targetClass : undefined,
        targetSchool: transferType === 'external' ? targetSchool : undefined,
        reason,
        effectiveDate,
        documents,
        notes
      };

      await onTransfer(transferData);
      onClose();
    } catch (error) {
      console.error('Erreur lors du transfert:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = () => {
    const baseValid = reason && effectiveDate && documents.length > 0;
    
    if (transferType === 'internal') {
      return baseValid && targetClass;
    } else if (transferType === 'external') {
      return baseValid && targetSchool;
    }
    
    return baseValid;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-slate-700">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center">
              <ArrowRight className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Transfert d'Élève
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {eleve.firstName} {eleve.lastName} - {eleve.className}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Type de transfert */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Type de Transfert
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setTransferType('internal')}
                className={`p-4 border-2 rounded-lg text-left transition-all ${
                  transferType === 'internal'
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 dark:border-slate-600 hover:border-gray-300'
                }`}
              >
                <School className="h-5 w-5 text-blue-600 dark:text-blue-400 mb-2" />
                <div className="font-medium text-gray-900 dark:text-white">Interne</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  Changement de classe
                </div>
              </button>

              <button
                type="button"
                onClick={() => setTransferType('external')}
                className={`p-4 border-2 rounded-lg text-left transition-all ${
                  transferType === 'external'
                    ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
                    : 'border-gray-200 dark:border-slate-600 hover:border-gray-300'
                }`}
              >
                <ArrowRight className="h-5 w-5 text-orange-600 dark:text-orange-400 mb-2" />
                <div className="font-medium text-gray-900 dark:text-white">Externe</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  Vers autre école
                </div>
              </button>

              <button
                type="button"
                onClick={() => setTransferType('departure')}
                className={`p-4 border-2 rounded-lg text-left transition-all ${
                  transferType === 'departure'
                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                    : 'border-gray-200 dark:border-slate-600 hover:border-gray-300'
                }`}
              >
                <User className="h-5 w-5 text-red-600 dark:text-red-400 mb-2" />
                <div className="font-medium text-gray-900 dark:text-white">Départ</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  Fin de scolarité
                </div>
              </button>
            </div>
          </div>

          {/* Destination */}
          {transferType === 'internal' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Classe de Destination *
              </label>
              <select
                value={targetClass}
                onChange={(e) => setTargetClass(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                required
              >
                <option value="">Sélectionner une classe</option>
                {availableClasses
                  .filter(classe => classe !== eleve.className)
                  .map(classe => (
                    <option key={classe} value={classe}>{classe}</option>
                  ))
                }
              </select>
            </div>
          )}

          {transferType === 'external' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                École de Destination *
              </label>
              <input
                type="text"
                value={targetSchool}
                onChange={(e) => setTargetSchool(e.target.value)}
                placeholder="Nom de l'école de destination"
                className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                required
              />
            </div>
          )}

          {/* Motif */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Motif du Transfert *
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Expliquez les raisons du transfert..."
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-gray-900 dark:text-white resize-none"
              required
            />
          </div>

          {/* Date d'effet */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Date d'Effet *
            </label>
            <input
              type="date"
              value={effectiveDate}
              onChange={(e) => setEffectiveDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
              required
            />
          </div>

          {/* Documents requis */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Documents Requis *
            </label>
            <div className="space-y-2">
              {requiredDocuments[transferType].map(doc => (
                <label key={doc} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-slate-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={documents.includes(doc)}
                    onChange={() => handleDocumentToggle(doc)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                  />
                  <FileText className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{doc}</span>
                  {documents.includes(doc) && (
                    <CheckCircle className="h-4 w-4 text-green-500 ml-auto" />
                  )}
                </label>
              ))}
            </div>
          </div>

          {/* Notes additionnelles */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Notes Additionnelles
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Informations complémentaires..."
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 text-gray-900 dark:text-white resize-none"
            />
          </div>

          {/* Avertissement */}
          <div className="flex items-start space-x-3 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-yellow-800 dark:text-yellow-200">
              <p className="font-medium mb-1">Attention</p>
              <p>
                Cette action est irréversible. Assurez-vous que tous les documents sont prêts 
                et que les informations sont correctes avant de confirmer le transfert.
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-slate-700">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={!isFormValid() || isSubmitting}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg transition-colors flex items-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Traitement...</span>
                </>
              ) : (
                <>
                  <ArrowRight className="h-4 w-4" />
                  <span>Confirmer le Transfert</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EleveTransferModal;
