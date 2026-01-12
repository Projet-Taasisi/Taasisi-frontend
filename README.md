# 🎓 Taasisi Frontend - Plateforme de Gestion Scolaire

[![React](https://img.shields.io/badge/React-19.1-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.1-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-12.2-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com/)

> Plateforme d'administration moderne pour la gestion complète d'établissements scolaires avec authentification par rôles et tableaux de bord analytiques.

---

## 📋 Table des Matières

- [Aperçu](#aperçu)
- [Stack Technique](#stack-technique)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Configuration](#configuration)
- [Démarrage](#démarrage)
- [Structure du Projet](#structure-du-projet)
- [Espaces Utilisateur](#espaces-utilisateur)
- [Scripts Disponibles](#scripts-disponibles)
- [Tests](#tests)
- [Contribution](#contribution)

---

## Aperçu

**Taasisi** est une plateforme SaaS de gestion scolaire complète qui permet aux établissements de gérer :

- 👥 **Élèves & Enseignants** - Inscriptions, profils, affectations
- 📚 **Classes & Cours** - Niveaux, matières, programmes
- 📊 **Évaluations & Notes** - Bulletins, moyennes, statistiques
- 📅 **Emplois du temps** - Planning, absences, présences
- 💰 **Comptabilité** - Frais scolaires, paiements, factures
- 📢 **Communications** - Annonces, messages, notifications
- 📈 **Rapports** - Analytics, exports, tableaux de bord

---

## Stack Technique

| Catégorie | Technologies |
| :--- | :--- |
| **Framework** | React 19.1 avec TypeScript 5.8 |
| **Build Tool** | Vite 7.1 |
| **Routage** | React Router DOM 7.8 |
| **State Management** | TanStack Query 5.85 |
| **Authentification** | Firebase Auth |
| **UI Components** | Radix UI (Dropdown, Tabs, Progress) |
| **Styling** | Tailwind CSS 3.4 |
| **Icons** | Lucide React |
| **HTTP Client** | Axios 1.11 |
| **Tests** | Vitest + Testing Library |

---

## Prérequis

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0 ou **yarn** >= 1.22.0
- **Git** >= 2.30.0
- Compte **Firebase** avec projet configuré

---

## Installation

### 1. Cloner le repository

```bash
git clone https://github.com/Projet-Taasisi/Taasisi-frontend.git
cd Taasisi-frontend
```

### 2. Installer les dépendances

```bash
cd web-admin
npm install
```

### 3. Créer le fichier de configuration

```bash
cp .env.example .env
```

---

## Configuration

Éditez le fichier `web-admin/.env` avec vos valeurs :

```env
# 🔥 Firebase Configuration
VITE_FIREBASE_API_KEY=votre_api_key
VITE_FIREBASE_AUTH_DOMAIN=votre_projet.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=votre_project_id
VITE_FIREBASE_STORAGE_BUCKET=votre_projet.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef

# 🌐 API Backend
VITE_API_BASE_URL=http://localhost:8000/api
VITE_GATEWAY_URL=http://localhost:8000

# 🔧 Environnement
VITE_NODE_ENV=development
VITE_USE_MOCK_DATA=true
```

> ⚠️ **Important** : Ne jamais commiter le fichier `.env` ! Il est déjà dans le `.gitignore`.

---

## Démarrage

### Mode Développement

```bash
cd web-admin
npm run dev
```

L'application sera accessible sur <http://localhost:5173>

### Mode Production (Preview)

```bash
npm run build
npm run preview
```

---

## Structure du Projet

```text
Taasisi-frontend/
├── 📄 README.md                    # Ce fichier
├── 📄 .gitignore                   # Fichiers ignorés par Git
│
└── 📂 web-admin/                   # Application principale
    ├── 📂 public/                  # Assets statiques
    ├── 📂 src/
    │   ├── 📂 components/          # Composants réutilisables
    │   │   ├── 📂 ui/              # Composants UI de base (Button, Card, Modal...)
    │   │   ├── 📂 layout/          # Layouts (Sidebar, Header, Footer)
    │   │   ├── 📂 auth/            # Composants d'authentification
    │   │   ├── 📂 dashboard/       # Widgets du tableau de bord
    │   │   ├── 📂 grades/          # Composants de notation
    │   │   └── 📂 ...              # Autres catégories
    │   │
    │   ├── 📂 pages/               # Pages de l'application
    │   │   ├── 📄 LoginPage.tsx    # Page de connexion
    │   │   ├── 📂 admin-ecole/     # Espace Admin École
    │   │   └── 📂 superadmin/      # Espace Super Admin
    │   │
    │   ├── 📂 contexts/            # Contextes React
    │   │   ├── 📄 AuthContext.tsx
    │   │   ├── 📄 ThemeContext.tsx
    │   │   └── 📄 NotificationContext.tsx
    │   │
    │   ├── 📂 hooks/               # Hooks personnalisés
    │   │   ├── 📄 useAuth.ts
    │   │   └── 📄 useNotifications.ts
    │   │
    │   ├── 📂 services/            # Services API
    │   │   ├── 📄 AuthService.ts
    │   │   └── 📄 SuperAdminService.ts
    │   │
    │   ├── 📂 routes/              # Configuration des routes
    │   │   ├── 📄 AdminEcoleRoutes.tsx
    │   │   └── 📄 SuperAdminRoutes.tsx
    │   │
    │   ├── 📂 types/               # Types TypeScript
    │   ├── 📂 lib/                 # Utilitaires et API
    │   ├── 📂 styles/              # Styles globaux
    │   │
    │   ├── 📄 App.tsx              # Composant racine
    │   ├── 📄 main.tsx             # Point d'entrée
    │   └── 📄 index.css            # Styles globaux
    │
    ├── 📄 package.json
    ├── 📄 vite.config.ts
    ├── 📄 tailwind.config.js
    ├── 📄 tsconfig.json
    └── 📄 vitest.config.ts
```

---

## Espaces Utilisateur

### 🏫 Admin École (`/admin-ecole/`)

Espace dédié aux administrateurs d'établissement :

| Module | Description |
| :--- | :--- |
| **Dashboard** | Vue d'ensemble et statistiques |
| **Élèves** | Gestion des inscriptions et profils |
| **Enseignants** | Affectations et emplois du temps |
| **Classes** | Niveaux, sections, effectifs |
| **Évaluations** | Notes, bulletins, moyennes |
| **Présences** | Suivi des absences |
| **Comptabilité** | Frais scolaires, paiements |
| **Communications** | Annonces et messagerie |
| **Ressources** | Documents et bibliothèque |
| **Paramètres** | Configuration de l'école |

### ⚡ Super Admin (`/superadmin/`)

Espace de gestion globale de la plateforme :

| Module | Description |
| :--- | :--- |
| **Global Dashboard** | Vue multi-écoles |
| **Écoles** | Création et gestion des établissements |
| **Administrateurs** | Gestion des comptes admin |
| **Permissions** | Rôles et droits d'accès |
| **Monitoring** | Surveillance système |
| **Logs** | Journaux d'activité |
| **Maintenance** | Sauvegardes et mises à jour |
| **Rapports** | Analytics consolidés |

---

## Scripts Disponibles

```bash
# Développement
npm run dev           # Démarrer le serveur de développement

# Build
npm run build         # Compiler pour la production
npm run preview       # Prévisualiser le build

# Qualité de code
npm run lint          # Exécuter ESLint

# Tests
npm run test          # Lancer les tests
npm run test:ui       # Tests avec interface graphique
npm run test:coverage # Couverture de code
```

---

## Tests

Le projet utilise **Vitest** avec **Testing Library** pour les tests.

### Lancer les tests

```bash
# Tests en mode watch
npm run test

# Interface graphique
npm run test:ui

# Rapport de couverture
npm run test:coverage
```

### Structure des tests

```text
src/
├── components/
│   └── ui/
│       └── __tests__/
│           └── Button.test.tsx
├── hooks/
│   └── __tests__/
└── services/
    └── __tests__/
```

---

## Contribution

### Workflow Git

1. **Créer une branche** depuis `develop`

   ```bash
   git checkout -b feature/nom-de-la-feature
   ```

2. **Développer** et commiter

   ```bash
   git add .
   git commit -m "feat: description de la feature"
   ```

3. **Pousser** et créer une PR

   ```bash
   git push origin feature/nom-de-la-feature
   ```

### Convention de commits

Suivre [Conventional Commits](https://www.conventionalcommits.org/) :

- `feat:` Nouvelle fonctionnalité
- `fix:` Correction de bug
- `docs:` Documentation
- `style:` Formatage, pas de changement de code
- `refactor:` Refactorisation
- `test:` Ajout/modification de tests
- `chore:` Maintenance

---

## 📞 Support

Pour toute question ou problème :

- 📧 Créer une [Issue GitHub](../../issues)
- 💬 Contacter l'équipe technique

---

## 📄 Licence

Ce projet est propriétaire. Tous droits réservés.

---

---

Développé avec ❤️ par l'équipe Taasisi
