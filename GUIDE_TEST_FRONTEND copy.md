# 🧪 Guide de Test - Frontend Web Admin

## 📋 Étapes de Test Complètes

### 1. **Démarrage de l'Application**

```bash
cd /home/guelor/Projets/Ecole/frontend/web-admin
npm run dev
```

L'application sera accessible sur: **http://localhost:5173**

### 2. **Comptes de Test Disponibles**

| Rôle | Email | Mot de passe | Accès |
|------|-------|--------------|-------|
| **Super Admin** | `superadmin@test.com` | `password` | Toutes les pages |
| **Directeur** | `admin@ecole1.com` | `password` | Dashboard, Utilisateurs, Classes |
| **Secrétaire** | `secretaire@ecole1.com` | `password` | Dashboard, Classes |
| **Enseignant** | `enseignant@ecole1.com` | `password` | Dashboard uniquement |

### 3. **Pages à Tester**

#### 🔐 **Page de Connexion**
- **URL**: `http://localhost:5173/login`
- **Tests**:
  - Interface moderne avec gradients
  - Formulaire de connexion fonctionnel
  - Validation des champs email/mot de passe
  - Affichage des erreurs de connexion
  - Comptes de test visibles dans l'encadré bleu

#### 📊 **Dashboard (Tableau de Bord)**
- **URL**: `http://localhost:5173/dashboard`
- **Tests**:
  - Statistiques avec animations
  - Cartes colorées avec gradients
  - Actions rapides selon le rôle
  - Activités récentes
  - Alertes système

#### 👥 **Gestion des Utilisateurs**
- **URL**: `http://localhost:5173/users`
- **Accès**: Super Admin, Directeur
- **Tests**:
  - Liste des utilisateurs avec badges de rôles
  - Recherche par nom/email
  - Filtres par rôle
  - Statistiques des utilisateurs
  - Actions (voir, modifier, supprimer)

#### 🏫 **Gestion des Écoles**
- **URL**: `http://localhost:5173/schools`
- **Accès**: Super Admin uniquement
- **Tests**:
  - Liste des écoles avec informations complètes
  - Recherche par nom d'école
  - Filtre par ville
  - Statistiques des établissements
  - Cartes d'écoles avec statuts

#### 🎓 **Classes & Élèves**
- **URL**: `http://localhost:5173/classes`
- **Accès**: Super Admin, Directeur, Secrétaire
- **Tests**:
  - Liste des classes par niveau
  - Recherche par classe/titulaire
  - Filtres Primaire/Secondaire
  - Statistiques des classes
  - Informations détaillées par classe

### 4. **Scénarios de Test Détaillés**

#### **Scénario 1: Test Super Admin**
1. Se connecter avec `superadmin@test.com` / `password`
2. Vérifier l'accès au Dashboard
3. Naviguer vers "Écoles" dans le menu latéral
4. Tester la recherche et les filtres
5. Accéder à "Utilisateurs" et "Classes"
6. Se déconnecter

#### **Scénario 2: Test Directeur d'École**
1. Se connecter avec `admin@ecole1.com` / `password`
2. Vérifier que "Écoles" n'apparaît pas dans le menu
3. Tester "Utilisateurs" et "Classes"
4. Vérifier les permissions d'accès

#### **Scénario 3: Test Enseignant**
1. Se connecter avec `enseignant@ecole1.com` / `password`
2. Vérifier l'accès limité au Dashboard uniquement
3. Tenter d'accéder à `/users` directement → Redirection vers "Non autorisé"

### 5. **Éléments de Design à Vérifier**

#### ✅ **Design Moderne Tailwind CSS**
- Gradients sur les headers et cartes
- Animations hover sur les boutons
- Couleurs cohérentes (bleu, violet, vert)
- Typographie claire et lisible
- Responsive design
- Ombres et effets de profondeur

#### ✅ **Interface Française**
- Tous les textes en français
- Messages d'erreur localisés
- Navigation traduite
- Formats de date français

#### ✅ **Expérience Utilisateur**
- Navigation fluide
- Feedback visuel des actions
- Loading states
- Messages d'erreur clairs
- Sidebar collapsible

### 6. **Tests de Fonctionnalité**

#### **Navigation**
- Menu latéral fonctionnel
- Liens actifs selon la page
- Contrôle d'accès par rôle
- Déconnexion

#### **Authentification**
- Connexion avec différents comptes
- Gestion des erreurs de login
- Redirection après connexion
- Protection des routes

#### **Interface Responsive**
- Test sur différentes tailles d'écran
- Menu mobile
- Cartes adaptatives

### 7. **Problèmes Connus Résolus**

✅ **Erreurs TypeScript corrigées**
✅ **Imports Tailwind CSS configurés**
✅ **Système d'authentification fonctionnel**
✅ **Design moderne appliqué**
✅ **Données de démonstration ajoutées**

### 8. **Commandes Utiles**

```bash
# Démarrer le serveur de développement
npm run dev

# Construire pour la production
npm run build

# Prévisualiser la build
npm run preview

# Vérifier les erreurs TypeScript
npm run type-check
```

---

## 🎯 **Résultat Attendu**

Après avoir suivi ce guide, vous devriez avoir:
- ✅ Une interface moderne et attrayante
- ✅ Toutes les pages fonctionnelles
- ✅ Système d'authentification opérationnel
- ✅ Navigation fluide entre les pages
- ✅ Design responsive et professionnel

**L'application est maintenant prête pour la démonstration et les tests utilisateurs!**
