# 🚀 GUIDE DE DÉMARRAGE RAPIDE - ÉQUIPE FRONTEND

**Date:** 25 octobre 2025  
**Objectif:** Onboarder rapidement l'équipe de développement  
**Durée:** 1-2 heures par développeur

---

## ✅ PRÉ-REQUIS

### **Outils Requis**
- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- **Git** >= 2.30
- **VS Code** (recommandé) avec extensions:
  - ESLint
  - Prettier
  - TypeScript + React
  - Tailwind CSS IntelliSense

### **Compétences Minimales**
- JavaScript/TypeScript (niveau intermédiaire)
- React 18 + Hooks
- CSS/Tailwind (base)
- Git/GitHub (branches, PRs)

---

## 📥 INSTALLATION INITIALE

### **1. Cloner le Repository**
```bash
# Cloner le projet
git clone <URL_DU_REPOSITORY>
cd Projet_Taasisi/Ecole/frontend/web-admin

# Vérifier la branche
git branch
# Devrait afficher: * main (ou master)
```

### **2. Installer les Dépendances**
```bash
# Installer toutes les dépendances npm
npm install

# Vérifier l'installation
npm list --depth=0
```

### **3. Configuration Environnement**
```bash
# Copier le fichier d'exemple
cp .env.example .env.local

# Éditer .env.local avec vos paramètres
nano .env.local  # ou votre éditeur préféré
```

**Contenu `.env.local` minimal:**
```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_GATEWAY_URL=http://localhost:8000
VITE_USE_MOCK_DATA=true
VITE_NODE_ENV=development
```

### **4. Démarrer l'Application**
```bash
# Mode développement avec hot reload
npm run dev

# L'app sera disponible sur: http://localhost:5173
```

### **5. Vérifier le Setup**
- Ouvrir http://localhost:5173 dans votre navigateur
- Vous devriez voir la page de connexion
- Essayer de se connecter avec un compte de test
- Le dashboard devrait s'afficher

---

## 🌳 WORKFLOW GIT

### **Créer une Nouvelle Branche**
```bash
# Toujours partir de main à jour
git checkout main
git pull origin main

# Créer votre branche feature
git checkout -b feature/TASK-XX-description-courte

# Exemples de noms de branches:
# feature/TASK-01-dashboard-directeur
# fix/TASK-15-correction-notifications
# refactor/TASK-20-optimisation-forms
```

### **Workflow Quotidien**
```bash
# 1. Mettre à jour votre branche locale
git checkout main
git pull origin main
git checkout votre-branche
git rebase main  # ou git merge main

# 2. Faire vos modifications
# ... coder ...

# 3. Commit régulièrement (au moins 1x par jour)
git add .
git commit -m "[TASK-XX] Description concise du changement"

# 4. Push vers GitHub
git push origin votre-branche

# 5. Créer une Pull Request sur GitHub
```

### **Convention de Commits**
```bash
# Format
[TYPE] Brief description

# Types
feat: Nouvelle fonctionnalité
fix: Correction de bug
refactor: Refactoring (pas de nouvelle feature)
style: Changements de style/format
docs: Documentation
test: Ajout/modification de tests
chore: Maintenance (config, deps, etc.)

# Exemples
[feat] TASK-01: Ajout dashboard directeur avec statistiques
[fix] TASK-15: Correction du système de notifications
[refactor] TASK-20: Optimisation des formulaires
[test] TASK-21: Ajout tests E2E pour présences
```

---

## 📝 CRÉER UNE PULL REQUEST

### **Checklist Avant PR**
- [ ] Code compilé sans erreur TypeScript
- [ ] ESLint passé sans erreur critique
- [ ] Tests locaux passent (`npm run test`)
- [ ] Application démarre correctement
- [ ] Testé manuellement la feature
- [ ] Code documenté (commentaires si complexe)
- [ ] Commit message clairs

### **Template de PR**
```markdown
## Description
[Description claire de ce que fait cette PR]

## Issue Liée
Closes #TASK-XX

## Type de Changement
- [ ] Nouvelle fonctionnalité
- [ ] Correction de bug
- [ ] Refactoring
- [ ] Documentation

## Tests Effectués
- [ ] Tests unitaires ajoutés/modifiés
- [ ] Tests manuels réussis
- [ ] Tests E2E (si applicable)

## Screenshots (si UI)
[Ajouter captures d'écran si changements visuels]

## Checklist
- [ ] Code self-reviewed
- [ ] Commentaires ajoutés pour code complexe
- [ ] Documentation mise à jour
- [ ] Pas de console.log() oublié
- [ ] Performance vérifiée
```

---

## 🛠️ COMMANDES UTILES

### **Développement**
```bash
# Démarrer en mode dev
npm run dev

# Build pour production
npm run build

# Prévisualiser le build
npm run preview

# Vérifier TypeScript
npm run type-check
# ou: npx tsc --noEmit

# Linter le code
npm run lint

# Formater le code
npm run format  # si configuré
```

### **Tests**
```bash
# Lancer tous les tests
npm run test

# Tests avec UI
npm run test:ui

# Tests avec coverage
npm run test:coverage

# Tests E2E (si Playwright installé)
npm run test:e2e
```

### **Outils de Debug**
```bash
# Analyser la taille du bundle
npm run build -- --stats
# Puis: npx vite-bundle-visualizer

# Vérifier les dépendances obsolètes
npm outdated

# Nettoyer node_modules et reinstaller
rm -rf node_modules package-lock.json
npm install
```

---

## 📂 STRUCTURE DU PROJET

### **Arborescence Principale**
```
web-admin/
├── src/
│   ├── components/          # Composants réutilisables
│   │   ├── ui/             # Composants UI de base (Shadcn)
│   │   ├── layout/         # Layouts (Header, Sidebar)
│   │   └── ...             # Composants spécifiques
│   ├── pages/              # Pages principales
│   │   ├── superadmin/     # Pages SuperAdmin
│   │   └── admin-ecole/    # Pages Admin École
│   ├── contexts/           # React Contexts
│   ├── hooks/              # Hooks personnalisés
│   ├── services/           # Services API
│   ├── types/              # Types TypeScript
│   ├── lib/                # Utilitaires
│   └── routes/             # Configuration routing
├── public/                 # Fichiers statiques
└── tests/                  # Tests (si configuré)
```

### **Où Créer Vos Nouveaux Fichiers**

#### **Pour une nouvelle page:**
```
src/pages/{role}/
└── NomDeLaPage.tsx
```

#### **Pour un composant réutilisable:**
```
src/components/{categorie}/
└── NomDuComposant.tsx
```

#### **Pour un hook personnalisé:**
```
src/hooks/
└── useNomDuHook.ts
```

#### **Pour un service API:**
```
src/services/
└── NomDuService.ts
```

---

## 🎨 CONVENTIONS DE CODE

### **Nommage**
```typescript
// Composants React
PascalCase: UserProfile.tsx, AttendanceForm.tsx

// Hooks
camelCase avec 'use': useAuth.ts, useAttendance.ts

// Types/Interfaces
PascalCase: User, AttendanceRecord

// Constantes
UPPER_SNAKE_CASE: API_BASE_URL, MAX_RETRY

// Variables/fonctions
camelCase: userData, handleSubmit
```

### **Import Order**
```typescript
// 1. React imports
import React, { useState, useEffect } from 'react';

// 2. External libraries
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';

// 3. Internal utilities/types
import { User } from '@/types/auth';
import { apiClient } from '@/services/api';

// 4. Components
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

// 5. Styles (si nécessaire)
import './styles.css';
```

### **Composant Type**
```typescript
import React from 'react';
import { Button } from '@/components/ui/button';

interface MyComponentProps {
  title: string;
  onSubmit: (data: any) => void;
  isLoading?: boolean;
}

export const MyComponent: React.FC<MyComponentProps> = ({ 
  title, 
  onSubmit, 
  isLoading = false 
}) => {
  const [data, setData] = useState<any>(null);

  const handleClick = () => {
    // Logic here
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">{title}</h1>
      <Button onClick={handleClick} disabled={isLoading}>
        {isLoading ? 'Loading...' : 'Submit'}
      </Button>
    </div>
  );
};

export default MyComponent;
```

---

## 🐛 DEBUGGING

### **Problèmes Courants**

#### **1. Application ne démarre pas**
```bash
# Vérifier les erreurs
npm run dev

# Solutions:
# - Supprimer node_modules et reinstaller
rm -rf node_modules package-lock.json && npm install

# - Vérifier la version de Node
node --version  # Doit être >= 18

# - Vérifier le port 5173 est libre
netstat -an | grep 5173
```

#### **2. Erreurs TypeScript**
```bash
# Vérifier les erreurs TS
npx tsc --noEmit

# Solutions:
# - Vérifier les imports
# - Ajouter les types manquants
# - Relancer VS Code
```

#### **3. Styles Tailwind ne s'appliquent pas**
```bash
# Vérifier la configuration
cat tailwind.config.js

# Redémarrer le serveur
npm run dev
```

#### **4. Module not found**
```bash
# Réinstaller les dépendances
npm install

# Vérifier package.json
cat package.json
```

---

## 📞 SUPPORT & COMMUNICATION

### **Canaux de Communication**
- **Questions techniques:** GitHub Discussions
- **Bugs:** GitHub Issues
- **Code review:** Pull Requests
- **Daily stand-up:** [Plateforme à définir]

### **Personnes Ressources**
- **Chef de projet:** [Nom]
- **Lead Dev:** [Nom]
- **Backend contact:** [Nom]

### **Documentation**
- **README principal:** `/frontend/README.md`
- **Plan de développement:** `/frontend/PLAN_FINALISATION_COLLABORATIVE.md`
- **Répartition tâches:** `/frontend/REPARTITION_TACHES_DETAILLEE.md`
- **Issues GitHub:** `/frontend/GITHUB_ISSUES_TEMPLATES.md`

---

## ✅ CHECKLIST PREMIER JOUR

### **Setup (1-2 heures)**
- [ ] Cloner le repository
- [ ] Installer les dépendances
- [ ] Configurer l'environnement (.env.local)
- [ ] Lancer l'application
- [ ] Tester la connexion
- [ ] Explorer le code existant

### **Git & GitHub (30 min)**
- [ ] Configurer Git local
- [ ] Créer une branche de test
- [ ] Faire un commit de test
- [ ] Push vers GitHub
- [ ] Créer une PR de test (optionnel)

### **Familiarisation (1 heure)**
- [ ] Lire la documentation
- [ ] Explorer les pages existantes
- [ ] Comprendre l'architecture
- [ ] Identifier sa première tâche

### **Premier Ticket (Jour 1-2)**
- [ ] Lire l'issue assignée
- [ ] Créer sa branche feature
- [ ] Commencer le développement
- [ ] Demander de l'aide si bloqué

---

## 🎯 OBJECTIFS PREMIÈRE SEMAINE

- [ ] Setup complet fonctionnel
- [ ] Première PR mergée
- [ ] Compréhension de l'architecture
- [ ] Autonomie sur le workflow Git
- [ ] Participation aux daily stand-ups

---

**Bienvenue dans l'équipe ! 🎉**

*En cas de problème, n'hésitez pas à demander de l'aide sur les canaux de communication.*

---

*Document créé pour faciliter l'onboarding de l'équipe*  
*Mise à jour: 25 octobre 2025*
