# 🎯 GUIDE COMPLET DE DÉVELOPPEMENT FRONTEND - PROJET ÉCOLE
  
## 1. 📋 BACKLOG PRIORISÉ MVP

### **🔴 PHASE 1 - MVP CRITIQUE (4-6 semaines)**

| P | Page/Feature | Rôle | Endpoints | Complexité | Mock Data |
|---|--------------|------|-----------|------------|-----------|
| **1** | **Authentification** | Tous | `POST /auth/login`, `GET /auth/me` | **M** | `{email: "admin@ecole.com", password: "test123"}` |
| **2** | **Dashboard** | ADMIN+ | `GET /dashboard/stats` | **L** | `{students: 150, teachers: 12, classes: 8}` |
| **3** | **Prise Présence** | ENSEIGNANT+ | `POST /attendance/`, `GET /attendance/class/{id}` | **M** | `{student_id: "1", status: "PRESENT", date: "2024-01-15"}` |
| **4** | **Saisie Notes** | ENSEIGNANT+ | `POST /evaluations/`, `GET /evaluations/` | **M** | `{student_id: "1", subject: "Math", grade: 15.5, max: 20}` |
| **5** | **Gestion Classes** | ADMIN+ | `GET /classes/`, `POST /classes/` | **M** | `{name: "6ème A", level: "SIXIEME", students_count: 25}` |

### **🟡 PHASE 2 - FONCTIONNALITÉS AVANCÉES (3-4 semaines)**

| P | Page/Feature | Rôle | Endpoints | Complexité |
|---|--------------|------|-----------|------------|
| **6** | **Bulletins** | TITULAIRE+ | `GET /bulletins/`, `POST /bulletins/generate` | **L** |
| **7** | **Communications** | ADMIN+ | `POST /communications/`, `GET /communications/` | **M** |
| **8** | **Comptabilité** | COMPTABLE+ | `GET /accounting/`, `POST /payments/` | **L** |

## 2. 🗺️ MAPPING FONCTIONNALITÉS ↔ ENDPOINTS

| Fonctionnalité | Endpoints | Pages | Composants |
|----------------|-----------|-------|------------|
| **Auth** | `POST /auth/login`, `GET /auth/me` | `/login`, `/dashboard` | `LoginForm`, `AuthGuard` |
| **Présences** | `GET /attendance/class/{id}`, `POST /attendance/` | `/attendance` | `AttendanceGrid`, `StudentRow` |
| **Notes** | `GET /evaluations/student/{id}`, `POST /evaluations/` | `/grades` | `GradeInput`, `GradeTable` |

## 3. 🏗️ ARCHITECTURE FRONTEND

```
src/
├── api/                    # Client API généré
├── components/ui/          # Composants base (Button, Table, Modal)
├── features/              # Features par domaine
│   ├── auth/
│   ├── attendance/
│   └── grades/
├── hooks/                 # Hooks globaux
├── pages/                 # Pages principales
└── stores/               # State management
```

## 4. 🔧 GÉNÉRATION CLIENT API

```bash
# Installation
npm install -D openapi-typescript-codegen

# Génération depuis backend local
npx openapi-typescript-codegen --input http://localhost:8000/api/openapi.json --output ./src/api --client axios

# Script package.json
"generate:api": "openapi-typescript-codegen --input http://localhost:8000/api/openapi.json --output ./src/api --client axios"
```

## 5. 🔐 AUTHENTIFICATION FIREBASE OTP

```typescript
// Hook d'authentification
export const useAuth = () => {
  const sendOTP = async (phoneNumber: string) => {
    const confirmation = await signInWithPhoneNumber(auth, phoneNumber, recaptchaVerifier);
    return confirmation;
  };

  const verifyOTP = async (otpCode: string) => {
    const result = await confirmationResult.confirm(otpCode);
    const idToken = await result.user.getIdToken();
    
    // Envoyer au backend
    const response = await apiClient.post('/auth/firebase-login', { id_token: idToken });
    setToken(response.access_token);
  };
};
```

## 6. 📊 DATA FETCHING (React Query)

```typescript
// Hook pour les présences
export const useAttendance = (classId: string, date: string) => {
  return useQuery({
    queryKey: ['attendance', classId, date],
    queryFn: () => apiClient.get(`/attendance/class/${classId}?date=${date}`),
  });
};

// Hook pour créer présence
export const useCreateAttendance = () => {
  return useMutation({
    mutationFn: (data) => apiClient.post('/attendance/', data),
    onSuccess: () => queryClient.invalidateQueries(['attendance']),
  });
};
```

## 7. 🎭 MOCKS & TESTS

```typescript
// MSW Handlers
export const handlers = [
  rest.post('/api/auth/login', (req, res, ctx) => {
    return res(ctx.json({
      access_token: 'mock-token',
      user: { id: '1', email: 'admin@ecole.com', role: 'ADMIN_ECOLE' }
    }));
  }),
];

// Test unitaire
describe('AttendanceForm', () => {
  it('submits attendance correctly', async () => {
    render(<AttendanceForm classId="1" date={new Date()} />);
    // Test logic
  });
});
```

## 8. 🚀 CI/CD WORKFLOW

```yaml
# .github/workflows/frontend-ci.yml
name: Frontend CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run test
      - run: npm run build
      - name: Deploy Preview
        if: github.event_name == 'pull_request'
        run: npx vercel --token=${{ secrets.VERCEL_TOKEN }}
```

## 9. 📝 ONBOARDING CHECKLIST

### **Setup Initial (10 minutes)**
1. `git clone` du repository
2. `cd frontend/web-admin && npm install`
3. Copier `.env.example` vers `.env.local`
4. `docker compose -f ../backend/docker/docker-compose.yml up -d`
5. `npm run generate:api`
6. `npm run dev`

### **Variables d'Environnement**
```bash
VITE_API_URL=http://localhost:8000
VITE_USE_MOCKS=false
VITE_FIREBASE_API_KEY=your-key
VITE_FIREBASE_PROJECT_ID=your-project
```

## 10. 🛠️ SNIPPETS PRÊTS À UTILISER

### **Client API**
```typescript
// src/api/client.ts
import axios from 'axios';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL + '/api',
  timeout: 10000,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
```

### **Page Présence**
```typescript
// src/pages/Attendance/AttendancePage.tsx
export default function AttendancePage() {
  const { data: attendance, isLoading } = useAttendance(classId, date);
  const createAttendance = useCreateAttendance();

  const handleSubmit = async (data) => {
    await createAttendance.mutateAsync(data);
  };

  if (isLoading) return <LoadingSpinner />;

  return (
    <div>
      <PageHeader title="Prise de Présence" />
      <AttendanceForm onSubmit={handleSubmit} students={students} />
    </div>
  );
}
```

### **Test E2E Playwright**
```typescript
// tests/e2e/attendance.spec.ts
test('teacher can take attendance', async ({ page }) => {
  await page.goto('/login');
  await page.fill('[data-testid="email"]', 'teacher@ecole.com');
  await page.fill('[data-testid="password"]', 'password');
  await page.click('[data-testid="login-button"]');
  
  await page.goto('/attendance');
  await page.click('[data-testid="student-1-present"]');
  await page.click('[data-testid="submit-attendance"]');
  
  await expect(page.locator('[data-testid="success-message"]')).toBeVisible();
});
```

## 11. 🎯 PREMIÈRE TÂCHE - TICKET GITHUB

### **Issue: Implémentation Page de Prise de Présence**

**Description:**
Créer l'interface de prise de présence quotidienne pour les enseignants.

**Critères d'acceptation:**
- [ ] Page accessible via `/attendance`
- [ ] Liste des élèves de la classe
- [ ] Boutons Présent/Absent/Retard pour chaque élève
- [ ] Sauvegarde via API `POST /attendance/`
- [ ] Gestion des erreurs et loading states
- [ ] Tests unitaires et E2E

**Endpoints requis:**
- `GET /attendance/class/{classId}?date={date}`
- `POST /attendance/`

**Estimation:** 3-5 jours

**Composants à créer:**
- `AttendancePage.tsx`
- `AttendanceForm.tsx`
- `StudentAttendanceRow.tsx`
- `useAttendance.ts` hook

---

## 🚀 PROCHAINES ÉTAPES IMMÉDIATES

1. **Initialiser le projet React + Vite + TypeScript**
2. **Configurer l'authentification Firebase**
3. **Générer le client API depuis OpenAPI**
4. **Implémenter la première page (Présence)**
5. **Tester avec le backend opérationnel**

Le backend étant 100% fonctionnel, vous pouvez commencer le développement frontend immédiatement avec des données réelles !
