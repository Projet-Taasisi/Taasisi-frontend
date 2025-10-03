# Guide de Navigation - Interface SUPERADMIN EduEmpower

## 🎯 Vue d'ensemble

L'interface SUPERADMIN d'EduEmpower est accessible via l'URL `/superadmin/*` et nécessite un niveau d'autorisation SUPERADMIN (niveau 12).

## 🗺️ Structure des URLs

### URLs Principales Disponibles

#### 1. **Dashboard Global**
- **URL**: `/superadmin/dashboard/global`
- **Composant**: `GlobalDashboard.tsx`
- **Description**: Vue d'ensemble des métriques globales du réseau éducatif

#### 2. **Gestion des Écoles**
- **URL Base**: `/superadmin/schools`
- **Pages disponibles**:
  - `/superadmin/schools` - Liste des écoles (`SchoolsManagement.tsx`)
  - `/superadmin/schools/:id` - Détails d'une école (`SchoolDetails.tsx`)
  - `/superadmin/schools/stats` - Statistiques des écoles (`SchoolsStats.tsx`)

#### 3. **Gestion des Admins École**
- **URL Base**: `/superadmin/admins-ecoles`
- **Pages disponibles**:
  - `/superadmin/admins-ecoles` - Liste des admins (`AdminsManagement.tsx`)
  - `/superadmin/admins-ecoles/create` - Création d'admin (`AdminCreate.tsx`)

#### 4. **Monitoring Système**
- **URL Base**: `/superadmin/monitoring`
- **Pages disponibles**:
  - `/superadmin/monitoring` - Monitoring temps réel (`SystemMonitoring.tsx`)
  - `/superadmin/monitoring/logs` - Journaux système (`SystemLogs.tsx`)

#### 5. **Rapports et Analytics**
- **URL Base**: `/superadmin/rapports`
- **Pages disponibles**:
  - `/superadmin/rapports` - Rapports consolidés (`ConsolidatedReports.tsx`)
  - `/superadmin/rapports/analytics` - Analytics avancées (`AnalyticsReports.tsx`)

#### 6. **Configuration Globale**
- **URL**: `/superadmin/settings`
- **Composant**: `GlobalSettings.tsx`
- **Description**: Paramètres système globaux

## 🔐 Système d'Authentification

### Niveaux d'Accès
- **SUPERADMIN (niveau 12)**: Accès complet à toutes les fonctionnalités
- **Redirection automatique**: Les utilisateurs non autorisés sont redirigés vers `/unauthorized`

### Composants de Protection
```typescript
// Protection SUPERADMIN
<SuperAdminRoute>
  {children}
</SuperAdminRoute>

// Protection générale avec niveau requis
<ProtectedRoute requiredRole={12}>
  {children}
</ProtectedRoute>
```

## 🏗️ Architecture des Composants

### Structure des Dossiers
```
src/
├── pages/superadmin/           # Pages SUPERADMIN
│   ├── GlobalDashboard.tsx     # Dashboard principal
│   ├── SchoolsManagement.tsx   # Gestion écoles
│   ├── SchoolDetails.tsx       # Détails école
│   ├── SchoolsStats.tsx        # Statistiques écoles
│   ├── AdminsManagement.tsx    # Gestion admins
│   ├── AdminCreate.tsx         # Création admin
│   ├── SystemMonitoring.tsx    # Monitoring système
│   ├── SystemLogs.tsx          # Logs système
│   ├── ConsolidatedReports.tsx # Rapports consolidés
│   ├── AnalyticsReports.tsx    # Analytics
│   └── GlobalSettings.tsx      # Configuration
├── routes/
│   └── SuperAdminRoutes.tsx    # Routes SUPERADMIN
├── components/
│   ├── layout/
│   │   └── SuperAdminLayout.tsx # Layout SUPERADMIN
│   ├── auth/
│   │   └── ProtectedRoute.tsx   # Protection routes
│   └── ui/superadmin/          # Composants UI SUPERADMIN
└── App.tsx                     # Configuration routes principales
```

### Système de Design SUPERADMIN
Tous les composants utilisent le système de design unifié :
```typescript
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminStats,
  SuperAdminBadge,
  SuperAdminInput,
  SuperAdminAlert
} from '../../components/ui/superadmin';
```

## 🚀 Comment Naviguer

### 1. **Accès Initial**
1. Se connecter avec un compte SUPERADMIN
2. Naviguer vers `/superadmin` ou `/superadmin/dashboard/global`
3. Le système redirige automatiquement vers le dashboard

### 2. **Navigation via Menu**
Le `SuperAdminLayout` fournit un menu de navigation avec :
- Dashboard Global
- Gestion des Écoles
- Gestion des Admins
- Monitoring Système
- Rapports
- Configuration

### 3. **Navigation Programmatique**
```typescript
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();

// Naviguer vers une page SUPERADMIN
navigate('/superadmin/schools');
navigate('/superadmin/monitoring/logs');
navigate('/superadmin/rapports/analytics');
```

## 🛠️ Développement en Équipe

### Bonnes Pratiques

#### 1. **Structure des Composants**
```typescript
// Template standard pour une page SUPERADMIN
import React, { useState, useEffect } from 'react';
import { [Icons] } from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  // ... autres composants
} from '../../components/ui/superadmin';

const PageName: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    // Logique de récupération des données
    setLoading(false);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1>Titre de la Page</h1>
        {/* Actions */}
      </div>
      
      {/* Contenu */}
      <SuperAdminCard>
        {/* Contenu de la carte */}
      </SuperAdminCard>
    </div>
  );
};

export default PageName;
```

#### 2. **Gestion des États**
- Utiliser `useState` pour l'état local
- Implémenter des états de chargement
- Gérer les erreurs avec des try/catch
- Utiliser des données mock pour le développement

#### 3. **Conventions de Nommage**
- **Fichiers**: PascalCase (ex: `GlobalDashboard.tsx`)
- **Composants**: PascalCase (ex: `const GlobalDashboard`)
- **URLs**: kebab-case (ex: `/admins-ecoles`)
- **Variables**: camelCase (ex: `const userData`)

### Ajout de Nouvelles Pages

#### 1. **Créer le Composant**
```typescript
// src/pages/superadmin/NouvellePage.tsx
import React from 'react';
import { SuperAdminCard } from '../../components/ui/superadmin';

const NouvellePage: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1>Nouvelle Page</h1>
      <SuperAdminCard>
        <p>Contenu de la nouvelle page</p>
      </SuperAdminCard>
    </div>
  );
};

export default NouvellePage;
```

#### 2. **Ajouter la Route**
```typescript
// src/routes/SuperAdminRoutes.tsx
const NouvellePage = lazy(() => import('../pages/superadmin/NouvellePage'));

// Dans le composant Routes
<Route path="/nouvelle-page" element={<NouvellePage />} />
```

#### 3. **Mettre à Jour la Navigation**
Ajouter le lien dans `SuperAdminLayout.tsx` si nécessaire.

## 🔧 Débogage et Tests

### URLs de Test
- **Dashboard**: http://localhost:5174/superadmin/dashboard/global
- **Écoles**: http://localhost:5174/superadmin/schools
- **Monitoring**: http://localhost:5174/superadmin/monitoring
- **Rapports**: http://localhost:5174/superadmin/rapports

### Problèmes Courants

#### 1. **Erreur 404 sur les Routes SUPERADMIN**
- Vérifier que l'utilisateur a le niveau SUPERADMIN (12)
- Vérifier que la route est bien définie dans `SuperAdminRoutes.tsx`

#### 2. **Composants Non Trouvés**
- Vérifier les imports lazy dans `SuperAdminRoutes.tsx`
- S'assurer que le fichier existe dans `src/pages/superadmin/`

#### 3. **Problèmes d'Authentification**
- Vérifier le token dans localStorage
- Vérifier le niveau de rôle de l'utilisateur
- Utiliser `/debug` pour diagnostiquer l'authentification

## 📝 Données Mock

Toutes les pages utilisent des données mock pour le développement :
- **Écoles**: 156 écoles simulées
- **Étudiants**: 45,678 étudiants simulés
- **Revenus**: 2.45 milliards CDF simulés
- **Logs**: Entrées de log réalistes
- **Métriques**: KPIs et statistiques simulés

## 🚦 État Actuel du Projet

### ✅ Pages Fonctionnelles
- GlobalDashboard
- SchoolsManagement
- SchoolDetails
- SchoolsStats
- AdminsManagement
- AdminCreate
- SystemMonitoring
- SystemLogs
- ConsolidatedReports
- AnalyticsReports
- GlobalSettings

### 🚧 Pages à Développer (Commentées)
- SchoolCreate
- SchoolEdit
- AdminEdit
- AdminsPermissions
- SystemPerformance
- GlobalConfiguration
- ExternalServices
- CommunicationTemplates

Ces pages peuvent être activées en décommentant les imports et routes correspondants dans `SuperAdminRoutes.tsx`.
