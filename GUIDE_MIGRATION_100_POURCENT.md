# 🚀 GUIDE DE MIGRATION - PASSAGE À 100% FONCTIONNEL

**Date:** 25 octobre 2025  
**Objectif:** Remplacer tous les mocks par de vraies APIs pour atteindre 100% de fonctionnalités

---

## 📊 SITUATION ACTUELLE

### ✅ CE QUI A ÉTÉ CRÉÉ (NOUVEAU)

1. **`SuperAdminService.ts`** - Service API complet
   - SchoolService (CRUD écoles)
   - AdminService (CRUD admins)
   - SystemService (monitoring, logs, health)
   - ReportService (génération rapports)
   - ConfigService (configuration globale)

2. **`useSuperAdmin.ts`** - Hooks TanStack Query
   - 30+ hooks personnalisés
   - Gestion automatique du cache
   - Loading & error states intégrés
   - Notifications toast automatiques

3. **`GlobalDashboard.REAL_API.tsx`** - Exemple d'intégration
   - Remplace les mocks par vrais appels API
   - Gestion complète des états (loading, error, success)
   - Pattern à suivre pour toutes les pages

---

## 🎯 PLAN D'ACTION PAR ÉTAPES

### **PHASE 1: Migration des Pages Principales** 🔴 PRIORITÉ MAX

#### **1.1 - GlobalDashboard** ✅ FAIT

**Fichier:** `GlobalDashboard.tsx`

**Changements:**

```typescript
// ❌ AVANT (avec mock)
const [globalStats, setGlobalStats] = useState({
  totalSchools: 47,
  activeSchools: 45,
  // ...
});

// ✅ APRÈS (avec vraie API)
import { useGlobalStats, useSystemMetrics, useSystemHealth } from '../../hooks/superadmin/useSuperAdmin';

const { 
  data: globalStats, 
  isLoading, 
  error,
  refetch 
} = useGlobalStats();
```

**Résultat:** Dashboard avec données réelles + auto-refresh toutes les 30s

---

#### **1.2 - SchoolsManagement** ⚠️ À FAIRE

**Fichier:** `pages/superadmin/SchoolsManagement.tsx`

**Étapes:**

1. **Importer les hooks**

```typescript
import { 
  useSchools, 
  useDeleteSchool, 
  useArchiveSchool 
} from '../../hooks/superadmin/useSuperAdmin';
```

2. **Remplacer le mock data**

```typescript
// ❌ AVANT
const [schools, setSchools] = useState(mockSchools);
const [loading, setLoading] = useState(false);

// ✅ APRÈS
const { 
  data: schoolsData, 
  isLoading, 
  error 
} = useSchools({ 
  page: currentPage, 
  limit: itemsPerPage,
  search: searchTerm,
  status: filterStatus 
});

const schools = schoolsData?.schools || [];
const totalPages = schoolsData?.totalPages || 1;
```

3. **Ajouter handlers avec mutations**

```typescript
const deleteSchoolMutation = useDeleteSchool();
const archiveSchoolMutation = useArchiveSchool();

const handleDeleteSchool = async (school: School) => {
  if (confirm(`Voulez-vous vraiment supprimer ${school.name} ?`)) {
    await deleteSchoolMutation.mutateAsync(school.id);
  }
};

const handleArchiveSchool = async (school: School) => {
  await archiveSchoolMutation.mutateAsync(school.id);
};
```

4. **Gérer les états**

```typescript
if (isLoading) return <LoadingSpinner />;
if (error) return <ErrorAlert error={error} />;
```

**Résultat:** Liste d'écoles avec vraies données, suppression et archivage fonctionnels

---

#### **1.3 - SchoolCreate** ⚠️ À FAIRE

**Fichier:** `pages/superadmin/SchoolCreate.tsx`

**Étapes:**

1. **Importer le hook**

```typescript
import { useCreateSchool } from '../../hooks/superadmin/useSuperAdmin';
```

2. **Utiliser la mutation**

```typescript
const createSchoolMutation = useCreateSchool();
const navigate = useNavigate();

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    const newSchool = await createSchoolMutation.mutateAsync(formData);
    navigate(`/superadmin/ecoles/${newSchool.id}`);
  } catch (error) {
    // Erreur déjà gérée par le hook (toast)
  }
};
```

3. **Afficher le loading**

```typescript
<SuperAdminButton 
  type="submit" 
  disabled={createSchoolMutation.isPending}
  loading={createSchoolMutation.isPending}
>
  {createSchoolMutation.isPending ? 'Création...' : 'Créer l\'école'}
</SuperAdminButton>
```

**Résultat:** Création d'école fonctionnelle avec validation et feedback

---

#### **1.4 - AdminsManagement** ⚠️ À FAIRE

**Fichier:** `pages/superadmin/AdminsManagement.tsx`

**Même pattern que SchoolsManagement:**

```typescript
import { 
  useAdmins, 
  useDeleteAdmin, 
  useToggleAdminStatus 
} from '../../hooks/superadmin/useSuperAdmin';

const { data: adminsData, isLoading } = useAdmins({ page, limit, search });
const deleteAdminMutation = useDeleteAdmin();
const toggleStatusMutation = useToggleAdminStatus();

// ...handlers similaires
```

---

#### **1.5 - AdminCreate** ⚠️ À FAIRE

**Fichier:** `pages/superadmin/AdminCreate.tsx`

```typescript
import { useCreateAdmin } from '../../hooks/superadmin/useSuperAdmin';

const createAdminMutation = useCreateAdmin();

const handleSubmit = async (formData: AdminCreateInput) => {
  await createAdminMutation.mutateAsync(formData);
  navigate('/superadmin/admins-ecoles');
};
```

---

#### **1.6 - SystemMonitoring** ⚠️ À FAIRE

**Fichier:** `pages/superadmin/SystemMonitoring.tsx`

```typescript
import { 
  useSystemMetrics, 
  useSystemHealth 
} from '../../hooks/superadmin/useSuperAdmin';

// Refresh automatique toutes les 10 secondes
const { data: metrics } = useSystemMetrics(); // refetchInterval déjà configuré
const { data: health } = useSystemHealth();   // refetchInterval déjà configuré
```

---

#### **1.7 - SystemLogs** ⚠️ À FAIRE

**Fichier:** `pages/superadmin/SystemLogs.tsx`

```typescript
import { useSystemLogs } from '../../hooks/superadmin/useSuperAdmin';

const { data: logsData, isLoading } = useSystemLogs({
  page,
  limit,
  level: selectedLevel,
  service: selectedService,
  startDate,
  endDate
});

const logs = logsData?.logs || [];
```

---

### **PHASE 2: Pages Secondaires** 🟠

#### **2.1 - ConsolidatedReports**

```typescript
import { useReports, useGenerateReport } from '../../hooks/superadmin/useSuperAdmin';

const { data: reportsData } = useReports({ type, status });
const generateMutation = useGenerateReport();
```

#### **2.2 - BackupManager**

```typescript
import { useBackups, useCreateBackup } from '../../hooks/superadmin/useSuperAdmin';

const { data: backups } = useBackups();
const createBackupMutation = useCreateBackup();

const handleCreateBackup = () => {
  createBackupMutation.mutate('full');
};
```

#### **2.3 - GlobalConfiguration**

```typescript
import { useGlobalConfig, useUpdateGlobalConfig } from '../../hooks/superadmin/useSuperAdmin';

const { data: config } = useGlobalConfig();
const updateMutation = useUpdateGlobalConfig();
```

#### **2.4 - CommunicationTemplates**

```typescript
import { useCommunicationTemplates, useUpdateTemplate } from '../../hooks/superadmin/useSuperAdmin';

const { data: templates } = useCommunicationTemplates();
const updateMutation = useUpdateTemplate();
```

---

## 📝 PATTERN DE MIGRATION STANDARD

### **Pour une page LISTE (Schools, Admins, etc.)**

```typescript
// 1. Imports
import { useSchools, useDeleteSchool } from '../../hooks/superadmin/useSuperAdmin';

// 2. Dans le composant
const [filters, setFilters] = useState({ page: 1, limit: 20, search: '' });

// 3. Query avec filters
const { data, isLoading, error } = useSchools(filters);

// 4. Mutations
const deleteMutation = useDeleteSchool();

// 5. Handlers
const handleDelete = (id: number) => {
  if (confirm('Confirmer ?')) {
    deleteMutation.mutate(id);
  }
};

// 6. Render avec états
if (isLoading) return <LoadingSpinner />;
if (error) return <ErrorAlert error={error} />;

return (
  <div>
    {data?.items.map(item => (
      <ItemCard 
        key={item.id} 
        item={item}
        onDelete={() => handleDelete(item.id)}
      />
    ))}
  </div>
);
```

### **Pour une page FORMULAIRE (Create, Edit)**

```typescript
// 1. Import
import { useCreateSchool } from '../../hooks/superadmin/useSuperAdmin';

// 2. Mutation
const createMutation = useCreateSchool();

// 3. Handler
const handleSubmit = async (formData: SchoolCreateInput) => {
  try {
    const newItem = await createMutation.mutateAsync(formData);
    navigate(`/superadmin/ecoles/${newItem.id}`);
  } catch (error) {
    // Erreur déjà affichée par le hook
  }
};

// 4. Form avec loading
return (
  <form onSubmit={handleSubmit}>
    {/* champs */}
    <button 
      disabled={createMutation.isPending}
      type="submit"
    >
      {createMutation.isPending ? 'Création...' : 'Créer'}
    </button>
  </form>
);
```

---

## 🔧 CONFIGURATION BACKEND NÉCESSAIRE

### **Variables d'environnement**

Créer `.env` à la racine du projet web-admin:

```env
# API Configuration
VITE_API_URL=http://localhost:8000

# Ou en production
VITE_API_URL=https://api.eduempower.cd
```

### **Endpoints Backend Attendus**

Le backend doit exposer ces endpoints (selon `SuperAdminService.ts`):

```
GET    /api/superadmin/schools                     # Liste écoles
GET    /api/superadmin/schools/:id                 # Détail école
POST   /api/superadmin/schools                     # Créer école
PUT    /api/superadmin/schools/:id                 # Modifier école
DELETE /api/superadmin/schools/:id                 # Supprimer école
POST   /api/superadmin/schools/:id/archive         # Archiver école
GET    /api/superadmin/schools/statistics          # Stats écoles

GET    /api/superadmin/admins                      # Liste admins
POST   /api/superadmin/admins                      # Créer admin
PUT    /api/superadmin/admins/:id                  # Modifier admin
DELETE /api/superadmin/admins/:id                  # Supprimer admin
POST   /api/superadmin/admins/:id/toggle-status    # Activer/Désactiver
PUT    /api/superadmin/admins/:id/permissions      # Permissions

GET    /api/superadmin/system/stats                # Stats globales
GET    /api/superadmin/system/metrics              # Métriques système
GET    /api/superadmin/system/logs                 # Logs système
GET    /api/superadmin/system/health               # Santé système
GET    /api/superadmin/system/backups              # Liste sauvegardes
POST   /api/superadmin/system/backups              # Créer sauvegarde

GET    /api/superadmin/reports                     # Liste rapports
POST   /api/superadmin/reports/generate            # Générer rapport
GET    /api/superadmin/reports/:id/download        # Télécharger rapport

GET    /api/superadmin/config                      # Config globale
PUT    /api/superadmin/config                      # Modifier config
GET    /api/superadmin/config/templates            # Templates comm
PUT    /api/superadmin/config/templates/:id        # Modifier template
```

---

## ✅ CHECKLIST DE MIGRATION

### **Par page à migrer:**

- [ ] Supprimer les `useState` avec mock data
- [ ] Importer les hooks appropriés de `useSuperAdmin.ts`
- [ ] Remplacer les fetches manuels par les hooks
- [ ] Ajouter gestion loading (`isLoading`)
- [ ] Ajouter gestion erreurs (`error`)
- [ ] Utiliser mutations pour les actions (create, update, delete)
- [ ] Tester la page avec backend connecté
- [ ] Vérifier que les toasts notifications fonctionnent
- [ ] Vérifier que le cache TanStack Query se met à jour

### **Globalement:**

- [ ] Configurer `.env` avec `VITE_API_URL`
- [ ] Vérifier que le backend expose tous les endpoints nécessaires
- [ ] Tester l'authentification et les tokens JWT
- [ ] Vérifier les CORS si backend sur autre domaine
- [ ] Tester en mode développement
- [ ] Tester en mode production (build)
- [ ] Ajouter error boundaries si nécessaire
- [ ] Documenter les changements

---

## 🎯 ORDRE DE MIGRATION RECOMMANDÉ

### **Semaine 1: Pages Critiques**

1. **GlobalDashboard** ✅ FAIT (exemple)
2. **SchoolsManagement** - 1 jour
3. **SchoolCreate** - 0.5 jour
4. **AdminsManagement** - 1 jour
5. **AdminCreate** - 0.5 jour

**Total:** 3 jours

### **Semaine 2: Monitoring & Système**

6. **SystemMonitoring** - 1 jour
7. **SystemLogs** - 1 jour
8. **BackupManager** - 0.5 jour
9. **UpdateManager** - 0.5 jour

**Total:** 3 jours

### **Semaine 3: Configuration & Rapports**

10. **GlobalConfiguration** - 1 jour
11. **CommunicationTemplates** - 1 jour
12. **ConsolidatedReports** - 1 jour
13. **AnalyticsReports** - 1 jour

**Total:** 4 jours

### **Semaine 4: Tests & Corrections**

14. Tests d'intégration - 2 jours
15. Corrections bugs - 2 jours
16. Optimisations - 1 jour

**Total:** 5 jours

---

## 🚦 AVANCEMENT EN TEMPS RÉEL

### **Progression actuelle:**

```
Infrastructure:    ████████████████████ 100% ✅
GlobalDashboard:   ████████████████████ 100% ✅
SchoolsManagement: ░░░░░░░░░░░░░░░░░░░░   0% ⚠️
SchoolCreate:      ░░░░░░░░░░░░░░░░░░░░   0% ⚠️
AdminsManagement:  ░░░░░░░░░░░░░░░░░░░░   0% ⚠️
AdminCreate:       ░░░░░░░░░░░░░░░░░░░░   0% ⚠️
SystemMonitoring:  ░░░░░░░░░░░░░░░░░░░░   0% ⚠️
SystemLogs:        ░░░░░░░░░░░░░░░░░░░░   0% ⚠️
Autres pages:      ░░░░░░░░░░░░░░░░░░░░   0% ⚠️

TOTAL GLOBAL:      █████░░░░░░░░░░░░░░░ 25% ⚠️
```

---

## 🛠️ OUTILS DE DÉVELOPPEMENT

### **React Query Devtools**

Ajouté dans `App.tsx` pour debug:

```typescript
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

{import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
```

**Usage:**
- Ouvrir l'application en dev
- Voir toutes les queries en cours
- Inspecter le cache
- Forcer refetch manuel
- Voir les mutations

### **Commandes utiles**

```bash
# Lancer en dev avec API locale
npm run dev

# Build production
npm run build

# Preview build
npm run preview

# Linter
npm run lint

# Type check
npm run type-check
```

---

## 📚 RESSOURCES

### **Documentation créée:**

- `SuperAdminService.ts` - Service API complet avec JSDoc
- `useSuperAdmin.ts` - Hooks avec commentaires détaillés
- `GlobalDashboard.REAL_API.tsx` - Exemple complet d'intégration
- `GUIDE_MIGRATION_100_POURCENT.md` - Ce document

### **Liens utiles:**

- [TanStack Query Docs](https://tanstack.com/query/latest/docs/react/overview)
- [Axios Docs](https://axios-http.com/docs/intro)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)

---

## ❓ FAQ & TROUBLESHOOTING

### **Q: Comment tester sans backend ?**

**R:** Utilisez MSW (Mock Service Worker):

```bash
npm install -D msw
```

Puis créer des handlers mock pour intercepter les appels API.

### **Q: Erreur CORS ?**

**R:** Configurer le backend pour accepter les requêtes du frontend:

```python
# FastAPI
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### **Q: Token expiré ?**

**R:** Le refresh automatique est déjà géré dans `SuperAdminService.ts` (interceptor).

### **Q: Cache pas à jour ?**

**R:** Les mutations invalident automatiquement le cache. Forcer avec:

```typescript
queryClient.invalidateQueries({ queryKey: QUERY_KEYS.schools.all });
```

---

## 🎉 OBJECTIF FINAL

**100% Fonctionnel signifie:**

✅ Toutes les pages utilisent de vraies APIs  
✅ Zéro mock data en production  
✅ Gestion complète des erreurs  
✅ Loading states partout  
✅ Notifications toast fonctionnelles  
✅ Cache TanStack Query optimisé  
✅ Refresh automatique sur données temps réel  
✅ Mutations avec feedback immédiat  
✅ Backend 100% connecté  
✅ Tests d'intégration passants  

**ETA: 3-4 semaines avec 1 développeur full-time**

---

**🚀 Bon courage pour la migration ! Vous avez tous les outils nécessaires.**

*Créé le 25 octobre 2025*
