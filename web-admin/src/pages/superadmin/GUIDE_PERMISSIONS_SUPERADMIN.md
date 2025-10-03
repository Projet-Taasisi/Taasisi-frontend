# Guide de la Page Permissions SUPERADMIN

## Vue d'ensemble

La page **AdminsPermissions** (`/superadmin/admins-ecoles/permissions`) est une interface complète de gestion des rôles, permissions et utilisateurs administrateurs pour les écoles dans le système EduEmpower.

## Fonctionnalités Principales

### 1. Navigation par Onglets

La page est organisée en trois onglets principaux :

- **Rôles** : Gestion des rôles administratifs
- **Permissions** : Catalogue des permissions système
- **Utilisateurs** : Gestion des utilisateurs administrateurs

### 2. Système de Filtrage

#### Filtres Globaux
- **Recherche textuelle** : Recherche dans tous les champs
- **Filtrage par école** : Sélection d'une école spécifique ou toutes
- **Filtrage par niveau** : Filtrage par niveau de permission (élevé/moyen/faible)

### 3. Gestion des Rôles

#### Caractéristiques des Rôles
- **Nom et description** du rôle
- **Niveau hiérarchique** (1-10, 10 étant le plus élevé)
- **Type** : Système ou Personnalisé
- **Nombre d'utilisateurs** assignés au rôle
- **Permissions associées**

#### Rôles Prédéfinis
1. **Directeur** (Niveau 10) - Accès complet
2. **Administrateur Pédagogique** (Niveau 8) - Gestion cours/professeurs/élèves
3. **Secrétaire** (Niveau 5) - Gestion administrative et communication

#### Actions Disponibles
- **Créer** un nouveau rôle
- **Modifier** un rôle existant
- **Supprimer** un rôle personnalisé (les rôles système ne peuvent pas être supprimés)

### 4. Gestion des Permissions

#### Catégories de Permissions
- **Users** (Utilisateurs) - Badge bleu
- **Content** (Contenu) - Badge vert
- **Settings** (Paramètres) - Badge jaune
- **Reports** (Rapports) - Badge violet
- **System** (Système) - Badge rouge

#### Permissions Disponibles
1. **Gestion des utilisateurs** (Niveau 8) - Créer, modifier, supprimer
2. **Consultation des utilisateurs** (Niveau 3) - Lecture seule
3. **Gestion du contenu** (Niveau 6) - Création/modification contenu
4. **Publication de contenu** (Niveau 7) - Publier/dépublier
5. **Configuration système** (Niveau 9) - Paramètres système
6. **Génération de rapports** (Niveau 5) - Créer/exporter rapports
7. **Paramètres école** (Niveau 7) - Modifier paramètres école

#### Filtrage des Permissions
- **Filtrage par catégorie** avec badges colorés
- **Recherche par nom** ou description
- **Tri par niveau** de sécurité

### 5. Gestion des Utilisateurs

#### Interface Tableau
La gestion des utilisateurs utilise un tableau complet avec les colonnes :
- **Sélection** (checkbox pour actions en lot)
- **Utilisateur** (nom, prénom, email avec avatar)
- **École** d'affectation
- **Rôle** avec badge coloré selon le niveau
- **Statut** (Actif/Inactif)
- **Dernière connexion**
- **Actions** (Modifier/Supprimer)

#### Actions en Lot
Lorsque des utilisateurs sont sélectionnés :
- **Activer** des comptes utilisateur
- **Désactiver** des comptes utilisateur
- **Changer de rôle** en masse
- **Supprimer** des utilisateurs

#### Sélection Multiple
- **Case "Tout sélectionner"** dans l'en-tête
- **Sélection individuelle** par ligne
- **Compteur** d'utilisateurs sélectionnés
- **Interface d'actions** apparaît dynamiquement

## Architecture Technique

### Interfaces TypeScript

```typescript
interface Permission {
  id: string;
  name: string;
  description: string;
  category: 'users' | 'content' | 'settings' | 'reports' | 'system';
  level: number; // 1-10
}

interface Role {
  id: string;
  name: string;
  description: string;
  level: number;
  permissions: Permission[];
  schoolId?: string;
  isSystemRole: boolean;
  userCount: number;
}

interface AdminUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  schoolId: string;
  schoolName: string;
  roleId: string;
  roleName: string;
  roleLevel: number;
  isActive: boolean;
  lastLogin?: string;
}
```

### Composants Utilisés
- **SuperAdminCard** : Conteneurs de contenu
- **SuperAdminButton** : Boutons d'action
- **SuperAdminInput** : Champs de saisie avec icônes
- **SuperAdminBadge** : Badges colorés pour statuts/niveaux

### Gestion d'État
- **React hooks** pour la gestion d'état local
- **useState** pour les données, filtres, sélections
- **Données mock** pour les tests et développement

## Codes Couleur

### Badges de Niveau
- **Rouge** (error) : Niveau 8-10 (Accès élevé)
- **Jaune** (warning) : Niveau 5-7 (Accès moyen)
- **Vert** (success) : Niveau 1-4 (Accès faible)

### Badges de Statut
- **Vert** (success) : Actif, Système fonctionnel
- **Rouge** (error) : Inactif, Erreur
- **Bleu** (primary) : Information générale

## Navigation

### URLs d'Accès
- **Page principale** : `/superadmin/admins-ecoles/permissions`
- **Onglet Rôles** : Par défaut à l'ouverture
- **Onglet Permissions** : Clic sur l'onglet "Permissions"
- **Onglet Utilisateurs** : Clic sur l'onglet "Utilisateurs"

### Intégration dans le Menu
La page est accessible depuis le menu SUPERADMIN :
- Section **Admins École**
- Sous-menu **Permissions**

## Données Mock

### Écoles de Test
1. **École Primaire Saint-Joseph**
2. **Collège Notre-Dame**
3. **Lycée Victor Hugo**

### Utilisateurs de Test
1. **Marie Dupont** - Directeur (École Saint-Joseph)
2. **Pierre Martin** - Admin Pédagogique (Collège Notre-Dame)
3. **Sophie Bernard** - Secrétaire (Lycée Victor Hugo)

## Prochaines Étapes

### Intégration Backend
1. **API de gestion des rôles** - CRUD complet
2. **API de gestion des permissions** - Attribution/retrait
3. **API de gestion des utilisateurs** - Actions en lot
4. **Système de notifications** - Confirmation d'actions
5. **Audit trail** - Historique des modifications

### Fonctionnalités Avancées
1. **Permissions granulaires** par école
2. **Rôles temporaires** avec dates d'expiration
3. **Délégation de permissions** entre administrateurs
4. **Templates de rôles** pour création rapide
5. **Import/Export** de configurations de permissions

## Notes de Développement

- **Responsive design** : Interface adaptée mobile/desktop
- **Accessibilité** : Support clavier et lecteurs d'écran
- **Performance** : Lazy loading et optimisations React
- **Sécurité** : Validation côté client et serveur
- **UX** : Feedback visuel pour toutes les actions
