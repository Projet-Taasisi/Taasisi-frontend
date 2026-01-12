import React, { useState } from 'react';
import { MessageSquare, Send, Search, Plus, Paperclip, MoreVertical } from 'lucide-react';
import { AdminEcoleBadge } from '../../../components/ui/AdminEcole/AdminEcoleBadge';

interface Message {
  id: string;
  expediteur: {
    id: string;
    lastName: string;
    firstName: string;
    role: string;
    avatar?: string;
  };
  destinataires: Array<{
    id: string;
    lastName: string;
    firstName: string;
    role: string;
  }>;
  sujet: string;
  contenu: string;
  dateEnvoi: string;
  lu: boolean;
  important: boolean;
  pieceJointe?: {
    nom: string;
    taille: string;
    type: string;
  };
}

interface Conversation {
  id: string;
  participants: Array<{
    id: string;
    lastName: string;
    firstName: string;
    role: string;
    avatar?: string;
  }>;
  dernierMessage: Message;
  nombreNonLus: number;
}

interface MessagerieProps {
  onNewMessage?: () => void;
}

const Messagerie: React.FC<MessagerieProps> = ({ onNewMessage }) => {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [newMessage, setNewMessage] = useState('');

  // Données fictives
  const mockConversations: Conversation[] = [
    {
      id: '1',
      participants: [
        { id: '1', lastName: 'Mukendi', firstName: 'Jean', role: 'Directeur' },
        { id: '2', lastName: 'Tshiala', firstName: 'Marie', role: 'Enseignant' }
      ],
      dernierMessage: {
        id: '1',
        expediteur: { id: '1', lastName: 'Mukendi', firstName: 'Jean', role: 'Directeur' },
        destinataires: [{ id: '2', lastName: 'Tshiala', firstName: 'Marie', role: 'Enseignant' }],
        sujet: 'Réunion pédagogique',
        contenu: 'Pouvons-nous programmer une réunion pour discuter du nouveau programme ?',
        dateEnvoi: '2024-09-11T14:30:00',
        lu: false,
        important: true
      },
      nombreNonLus: 2
    },
    {
      id: '2',
      participants: [
        { id: '3', lastName: 'Kabongo', firstName: 'Paul', role: 'Secrétaire' },
        { id: '4', lastName: 'Kasongo', firstName: 'Grace', role: 'Enseignant' }
      ],
      dernierMessage: {
        id: '2',
        expediteur: { id: '3', lastName: 'Kabongo', firstName: 'Paul', role: 'Secrétaire' },
        destinataires: [{ id: '4', lastName: 'Kasongo', firstName: 'Grace', role: 'Enseignant' }],
        sujet: 'Documents élèves',
        contenu: 'Les dossiers d\'inscription sont prêts pour vérification.',
        dateEnvoi: '2024-09-11T12:15:00',
        lu: true,
        important: false,
        pieceJointe: {
          nom: 'dossiers_inscription.pdf',
          taille: '2.3 MB',
          type: 'pdf'
        }
      },
      nombreNonLus: 0
    },
    {
      id: '3',
      participants: [
        { id: '5', lastName: 'Mbuyi', firstName: 'David', role: 'Comptable' },
        { id: '6', lastName: 'Ngozi', firstName: 'Sarah', role: 'Directeur' }
      ],
      dernierMessage: {
        id: '3',
        expediteur: { id: '5', lastName: 'Mbuyi', firstName: 'David', role: 'Comptable' },
        destinataires: [{ id: '6', lastName: 'Ngozi', firstName: 'Sarah', role: 'Directeur' }],
        sujet: 'Rapport financier',
        contenu: 'Le rapport mensuel est disponible. Merci de le valider.',
        dateEnvoi: '2024-09-11T10:45:00',
        lu: true,
        important: false
      },
      nombreNonLus: 0
    }
  ];

  const mockMessages: Message[] = [
    {
      id: '1',
      expediteur: { id: '1', lastName: 'Mukendi', firstName: 'Jean', role: 'Directeur' },
      destinataires: [{ id: '2', lastName: 'Tshiala', firstName: 'Marie', role: 'Enseignant' }],
      sujet: 'Réunion pédagogique',
      contenu: 'Bonjour Marie, pouvons-nous programmer une réunion pour discuter du nouveau programme de mathématiques ?',
      dateEnvoi: '2024-09-11T13:30:00',
      lu: true,
      important: true
    },
    {
      id: '2',
      expediteur: { id: '2', lastName: 'Tshiala', firstName: 'Marie', role: 'Enseignant' },
      destinataires: [{ id: '1', lastName: 'Mukendi', firstName: 'Jean', role: 'Directeur' }],
      sujet: 'Re: Réunion pédagogique',
      contenu: 'Bonjour Monsieur le Directeur, je suis disponible demain après-midi ou vendredi matin.',
      dateEnvoi: '2024-09-11T14:15:00',
      lu: true,
      important: false
    },
    {
      id: '3',
      expediteur: { id: '1', lastName: 'Mukendi', firstName: 'Jean', role: 'Directeur' },
      destinataires: [{ id: '2', lastName: 'Tshiala', firstName: 'Marie', role: 'Enseignant' }],
      sujet: 'Re: Réunion pédagogique',
      contenu: 'Parfait ! Fixons cela pour demain à 14h dans mon bureau.',
      dateEnvoi: '2024-09-11T14:30:00',
      lu: false,
      important: true
    }
  ];

  const filteredConversations = mockConversations.filter(conv =>
    conv.participants.some(p => 
      `${p.firstName} ${p.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.role.toLowerCase().includes(searchTerm.toLowerCase())
    ) ||
    conv.dernierMessage.sujet.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.dernierMessage.contenu.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      return `Aujourd'hui ${date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`;
    } else if (diffDays === 2) {
      return `Hier ${date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`;
    } else {
      return date.toLocaleDateString('fr-FR', { 
        day: '2-digit', 
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role.toLowerCase()) {
      case 'directeur':
        return <AdminEcoleBadge variant="primary" size="sm">Directeur</AdminEcoleBadge>;
      case 'enseignant':
        return <AdminEcoleBadge variant="success" size="sm">Enseignant</AdminEcoleBadge>;
      case 'secrétaire':
        return <AdminEcoleBadge variant="info" size="sm">Secrétaire</AdminEcoleBadge>;
      case 'comptable':
        return <AdminEcoleBadge variant="warning" size="sm">Comptable</AdminEcoleBadge>;
      default:
        return <AdminEcoleBadge variant="school" size="sm">{role}</AdminEcoleBadge>;
    }
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // TODO: Implémenter l'envoi de message
      console.log('Envoi du message:', newMessage);
      setNewMessage('');
    }
  };

  const selectedConversationData = selectedConversation 
    ? mockConversations.find(c => c.id === selectedConversation)
    : null;

  return (
    <div className="flex h-[calc(100vh-12rem)] bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm overflow-hidden">
      {/* Liste des conversations */}
      <div className="w-1/3 border-r border-gray-200 dark:border-slate-700 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Messages</h2>
            {onNewMessage && (
              <button
                onClick={onNewMessage}
                className="p-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white rounded-lg transition-colors"
              >
                <Plus className="h-4 w-4" />
              </button>
            )}
          </div>
          
          {/* Recherche */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 h-4 w-4" />
            <input
              type="text"
              placeholder="Rechercher une conversation..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:focus:ring-blue-400 dark:focus:border-blue-400"
            />
          </div>
        </div>

        {/* Liste des conversations */}
        <div className="flex-1 overflow-y-auto">
          {filteredConversations.map((conversation) => (
            <div
              key={conversation.id}
              onClick={() => setSelectedConversation(conversation.id)}
              className={`p-4 border-b border-gray-100 dark:border-slate-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors ${
                selectedConversation === conversation.id ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-l-blue-500' : ''
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {conversation.participants[0]?.firstName?.charAt(0) || 'U'}
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {conversation.participants.map(p => `${p.firstName} ${p.lastName}`).join(', ')}
                    </p>
                    <div className="flex items-center space-x-2">
                      {conversation.nombreNonLus > 0 && (
                        <AdminEcoleBadge variant="error" size="sm">
                          {conversation.nombreNonLus}
                        </AdminEcoleBadge>
                      )}
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {formatDate(conversation.dernierMessage.dateEnvoi)}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 mt-1">
                    {conversation.participants.map((p, index) => (
                      <span key={`${p.id}-${index}`}>{getRoleBadge(p.role)}</span>
                    ))}
                  </div>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400 truncate mt-1">
                    <span className="font-medium">{conversation.dernierMessage.sujet}:</span>{' '}
                    {conversation.dernierMessage.contenu}
                  </p>
                  
                  <div className="flex items-center mt-2 space-x-2">
                    {conversation.dernierMessage.important && (
                      <AdminEcoleBadge variant="error" size="sm">Important</AdminEcoleBadge>
                    )}
                    {conversation.dernierMessage.pieceJointe && (
                      <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                        <Paperclip className="h-3 w-3 mr-1" />
                        Pièce jointe
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {filteredConversations.length === 0 && (
            <div className="p-8 text-center">
              <MessageSquare className="h-12 w-12 mx-auto text-gray-400 dark:text-gray-500 mb-4" />
              <p className="text-gray-600 dark:text-gray-400">
                {searchTerm ? 'Aucune conversation trouvée' : 'Aucune conversation'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Zone de conversation */}
      <div className="flex-1 flex flex-col">
        {selectedConversationData ? (
          <>
            {/* Header de la conversation */}
            <div className="p-4 border-b border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {selectedConversationData.participants[0]?.firstName?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {selectedConversationData.participants.map(p => `${p.firstName} ${p.lastName}`).join(', ')}
                    </h3>
                    <div className="flex items-center space-x-2">
                      {selectedConversationData.participants.map((p, index) => (
                        <span key={`${p.id}-${index}`}>{getRoleBadge(p.role)}</span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-600 transition-colors">
                  <MoreVertical className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {mockMessages.map((message) => (
                <div key={message.id} className="flex space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-xs">
                      {message.expediteur.firstName.charAt(0)}
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {message.expediteur.firstName} {message.expediteur.lastName}
                      </span>
                      {getRoleBadge(message.expediteur.role)}
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {formatDate(message.dateEnvoi)}
                      </span>
                      {message.important && (
                        <AdminEcoleBadge variant="error" size="sm">Important</AdminEcoleBadge>
                      )}
                    </div>
                    
                    <div className="bg-gray-100 dark:bg-slate-700 rounded-lg p-3">
                      <p className="text-sm text-gray-900 dark:text-white">{message.contenu}</p>
                      
                      {message.pieceJointe && (
                        <div className="mt-2 p-2 bg-white dark:bg-slate-600 rounded border border-gray-200 dark:border-slate-500">
                          <div className="flex items-center space-x-2">
                            <Paperclip className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                            <span className="text-sm text-gray-700 dark:text-gray-300">
                              {message.pieceJointe.nom}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              ({message.pieceJointe.taille})
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Zone de saisie */}
            <div className="p-4 border-t border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-700">
              <div className="flex items-end space-x-3">
                <div className="flex-1">
                  <textarea
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Tapez votre message..."
                    rows={3}
                    className="w-full p-3 border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:focus:ring-blue-400 dark:focus:border-blue-400 resize-none"
                  />
                </div>
                
                <div className="flex flex-col space-y-2">
                  <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-600 transition-colors">
                    <Paperclip className="h-5 w-5" />
                  </button>
                  
                  <button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                    className="p-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MessageSquare className="h-16 w-16 mx-auto text-gray-400 dark:text-gray-500 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                Sélectionnez une conversation
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Choisissez une conversation dans la liste pour commencer à échanger
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messagerie;
