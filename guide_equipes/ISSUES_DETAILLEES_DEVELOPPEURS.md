# 📝 ISSUES DÉTAILLÉES POUR DÉVELOPPEURS - FRONTEND TAASISI

**Date de création :** 12 décembre 2025  
**Format :** Prêt pour import GitHub Issues

---

## 📋 LÉGENDE DES LABELS

| Label | Description |
|-------|-------------|
| `priority:critical` | 🔴 Bloquant pour la suite |
| `priority:high` | 🟠 Très important |
| `priority:medium` | 🟡 Important |
| `priority:low` | 🟢 Peut attendre |
| `role:*` | Rôle utilisateur concerné |
| `sprint-*` | Numéro du sprint |
| `feature:*` | Type de fonctionnalité |
| `type:integration` | Intégration backend |
| `type:testing` | Tests automatisés |

---

## 🔴 ISSUES CRITIQUES - INTÉGRATION BACKEND

### Issue #1: Génération Client API OpenAPI

**Titre:** `[TASK-18] Génération Client API TypeScript depuis OpenAPI Backend`

**Labels:** `priority:critical` `sprint-1` `type:integration` `devops`

**Description:**
Générer automatiquement un client API TypeScript à partir de la spécification OpenAPI du backend pour assurer une intégration type-safe avec tous les microservices.

**Critères d'Acceptation:**
- [ ] Configuration openapi-typescript-codegen installée
- [ ] Script npm `generate:api` fonctionnel
- [ ] Client généré dans `src/api/generated/`
- [ ] Types TypeScript pour tous les endpoints
- [ ] Intercepteurs Axios configurés (auth, tenant)
- [ ] Documentation d'utilisation ajoutée

**Étapes:**
1. Installer `openapi-typescript-codegen` comme dev dependency
2. Créer le script de génération
3. Tester la connexion avec le gateway backend (port 8000)
4. Générer le client complet
5. Créer les wrappers de services

**Commandes:**
```bash
npm install -D openapi-typescript-codegen
npx openapi-typescript-codegen --input http://localhost:8000/api/openapi.json --output ./src/api/generated --client axios
```

**Fichiers à créer:**
- [ ] `src/api/generated/` (auto-généré)
- [ ] `src/api/client.ts` (configuration)
- [ ] `src/api/index.ts` (exports)

**Dépendances:** Aucune (première tâche)

**Estimation:** 3 jours

---

### Issue #2: Remplacement Mocks par API Réelle - AuthService

**Titre:** `[TASK-19a] Migration AuthService - Remplacement Mock Data par API Réelle`

**Labels:** `priority:critical` `sprint-1` `type:integration` `feature:auth`

**Description:**
Remplacer toutes les données mock du service d'authentification par des appels API réels vers le backend Auth Service (port 8001).

**Critères d'Acceptation:**
- [ ] Login avec email/password via API réelle
- [ ] Gestion du refresh token
- [ ] Logout avec invalidation token côté serveur
- [ ] Récupération profil utilisateur `/auth/me`
- [ ] Gestion des erreurs d'authentification
- [ ] Redirection automatique si token expiré

**Endpoints Backend Concernés:**
- `POST /api/auth/login` - Connexion
- `POST /api/auth/logout` - Déconnexion
- `GET /api/auth/me` - Profil utilisateur
- `POST /api/auth/refresh` - Refresh token

**Fichiers à Modifier:**
- [ ] `src/contexts/AuthContext.tsx`
- [ ] `src/services/api.ts`
- [ ] `src/hooks/useAuth.ts` (si existant)

**Dépendances:** Issue #1 (Client API généré)

**Estimation:** 2 jours

---

### Issue #3: Remplacement Mocks - SchoolService

**Titre:** `[TASK-19b] Migration SchoolService - Gestion Écoles API Réelle`

**Labels:** `priority:critical` `sprint-1` `type:integration` `feature:schools`

**Description:**
Migrer toutes les pages SuperAdmin de gestion des écoles vers les APIs réelles du School Service.

**Critères d'Acceptation:**
- [ ] Liste des écoles depuis API réelle
- [ ] Création d'école fonctionnelle
- [ ] Modification d'école fonctionnelle
- [ ] Suppression/désactivation d'école
- [ ] Filtres et recherche côté serveur
- [ ] Pagination serveur

**Endpoints Backend Concernés:**
- `GET /api/ecoles/` - Liste écoles
- `POST /api/ecoles/` - Création
- `GET /api/ecoles/{id}` - Détails
- `PUT /api/ecoles/{id}` - Modification
- `DELETE /api/ecoles/{id}` - Suppression

**Pages à Modifier:**
- [ ] `SchoolsManagement.tsx` (16 mocks à remplacer)
- [ ] `SchoolCreate.tsx`
- [ ] `SchoolDetails.tsx`
- [ ] `SchoolEdit.tsx`
- [ ] `SchoolStats.tsx`
- [ ] `SchoolsStats.tsx`

**Dépendances:** Issue #1, Issue #2

**Estimation:** 3 jours

---

### Issue #4: Remplacement Mocks - AdminService

**Titre:** `[TASK-19c] Migration AdminService - Gestion Admins API Réelle`

**Labels:** `priority:high` `sprint-1` `type:integration` `feature:admins`

**Description:**
Migrer les pages de gestion des administrateurs d'école vers les APIs réelles.

**Critères d'Acceptation:**
- [ ] Liste des admins depuis API
- [ ] Création admin avec email de bienvenue
- [ ] Modification des permissions
- [ ] Attribution des écoles aux admins
- [ ] Validation email existant côté serveur

**Endpoints Backend Concernés:**
- `GET /api/users/` - Liste utilisateurs (filtré par rôle)
- `POST /api/users/` - Création utilisateur
- `PUT /api/users/{id}` - Modification
- `GET /api/users/{id}/permissions` - Permissions
- `PUT /api/users/{id}/permissions` - Modification permissions

**Pages à Modifier:**
- [ ] `AdminsManagement.tsx` (6 mocks)
- [ ] `AdminCreate.tsx` (9 mocks)
- [ ] `AdminEdit.tsx`
- [ ] `AdminsPermissions.tsx` (3 mocks)

**Dépendances:** Issue #1, Issue #2

**Estimation:** 2 jours

---

### Issue #5: Remplacement Mocks - MonitoringService

**Titre:** `[TASK-19d] Migration Monitoring - Métriques Système Temps Réel`

**Labels:** `priority:medium` `sprint-1` `type:integration` `feature:monitoring`

**Description:**
Connecter les pages de monitoring système aux APIs réelles et implémenter WebSockets pour les données temps réel.

**Critères d'Acceptation:**
- [ ] Métriques système depuis API
- [ ] Logs système avec filtres serveur
- [ ] Performance des services en temps réel
- [ ] WebSocket pour mise à jour live (optionnel phase 1)
- [ ] Alertes système configurables

**Endpoints Backend Concernés:**
- `GET /api/monitoring/metrics` - Métriques
- `GET /api/monitoring/logs` - Logs système
- `GET /api/monitoring/performance` - Performance
- `WS /api/monitoring/realtime` - WebSocket (si implémenté)

**Pages à Modifier:**
- [ ] `SystemMonitoring.tsx` (7 mocks)
- [ ] `SystemLogs.tsx` (6 mocks)
- [ ] `SystemPerformance.tsx`

**Dépendances:** Issue #1, Issue #2

**Estimation:** 3 jours

---

## 🟠 ISSUES HAUTE PRIORITÉ - RÔLES DIRECTION

### Issue #6: Interface Dashboard DIRECTEUR

**Titre:** `[TASK-01] Création Dashboard Complet DIRECTEUR (Niveau 10)`

**Labels:** `priority:high` `role:directeur` `sprint-1` `feature:dashboard`

**Description:**
Créer le dashboard complet pour le rôle DIRECTEUR avec vue d'ensemble globale de l'école, indicateurs de performance et alertes importantes.

**Critères d'Acceptation:**
- [ ] Dashboard avec statistiques globales école
- [ ] Indicateurs de performance (académique, discipline, finances)
- [ ] Alertes importantes et notifications prioritaires
- [ ] Actions rapides contextuelles
- [ ] Graphiques de tendances (Recharts)
- [ ] Widget calendrier événements
- [ ] Responsive design

**Endpoints Backend Requis:**
- `GET /api/dashboard/directeur/stats` - Statistiques globales
- `GET /api/dashboard/directeur/alerts` - Alertes
- `GET /api/dashboard/directeur/activities` - Activités récentes
- `GET /api/dashboard/directeur/performance` - Indicateurs KPI

**Composants à Créer:**
- [ ] `src/pages/directeur/DirecteurDashboard.tsx`
- [ ] `src/components/directeur/DirecteurStatsCards.tsx`
- [ ] `src/components/directeur/DirecteurAlertsPanel.tsx`
- [ ] `src/components/directeur/DirecteurQuickActions.tsx`
- [ ] `src/components/directeur/DirecteurPerformanceChart.tsx`
- [ ] `src/components/directeur/DirecteurCalendarWidget.tsx`

**Tests Requis:**
- [ ] Tests unitaires pour chaque composant
- [ ] Test E2E du flux dashboard

**Dépendances:** Issues #1-4 (API client fonctionnel)

**Estimation:** 5-6 jours

---

### Issue #7: Module Supervision Pédagogique DIRECTEUR

**Titre:** `[TASK-02] Module Supervision Pédagogique pour DIRECTEUR`

**Labels:** `priority:high` `role:directeur` `sprint-1` `feature:pedagogie`

**Description:**
Créer l'interface de supervision pédagogique permettant au directeur de valider les évaluations, consulter les performances et approuver les bulletins.

**Critères d'Acceptation:**
- [ ] Vue des évaluations en attente de validation
- [ ] Statistiques de performance par classe
- [ ] Liste des enseignants et leurs performances
- [ ] Rapports académiques consolidés
- [ ] Workflow de validation des bulletins
- [ ] Filtres par période, classe, matière

**Endpoints Backend Requis:**
- `GET /api/evaluations/pending-validation` - Évaluations en attente
- `GET /api/performance/by-class` - Performance par classe
- `GET /api/teachers/performance` - Performance enseignants
- `POST /api/bulletins/validate/{id}` - Validation bulletin
- `GET /api/bulletins/pending` - Bulletins en attente

**Composants à Créer:**
- [ ] `src/pages/directeur/SupervisionPedagogique.tsx`
- [ ] `src/components/directeur/EvaluationsValidation.tsx`
- [ ] `src/components/directeur/PerformanceClasses.tsx`
- [ ] `src/components/directeur/TeachersPerformanceTable.tsx`
- [ ] `src/components/directeur/BulletinValidationModal.tsx`

**Dépendances:** Issue #6 (Dashboard Directeur)

**Estimation:** 4-5 jours

---

### Issue #8: Interface DIRECTEUR_DISCIPLINE

**Titre:** `[TASK-03] Interface Complète DIRECTEUR_DISCIPLINE (Niveau 7)`

**Labels:** `priority:high` `role:directeur-discipline` `sprint-1` `feature:discipline`

**Description:**
Créer l'interface complète de gestion de la discipline scolaire incluant le suivi des incidents, la gestion des sanctions et les notifications aux parents.

**Critères d'Acceptation:**
- [ ] Dashboard incidents disciplinaires avec statistiques
- [ ] Formulaire d'enregistrement de nouveaux incidents
- [ ] Système de gestion des sanctions gradué
- [ ] Suivi des récidives par élève
- [ ] Notifications automatiques aux parents
- [ ] Génération de rapports disciplinaires (PDF/Excel)
- [ ] Historique complet par élève

**Endpoints Backend Requis:**
- `GET /api/discipline/incidents` - Liste incidents
- `POST /api/discipline/incidents` - Créer incident
- `GET /api/discipline/sanctions` - Liste sanctions
- `POST /api/discipline/sanctions` - Appliquer sanction
- `GET /api/discipline/reports` - Rapports
- `GET /api/discipline/student/{id}/history` - Historique élève

**Composants à Créer:**
- [ ] `src/pages/discipline/DisciplineDashboard.tsx`
- [ ] `src/components/discipline/IncidentForm.tsx`
- [ ] `src/components/discipline/IncidentsList.tsx`
- [ ] `src/components/discipline/SanctionForm.tsx`
- [ ] `src/components/discipline/SanctionGradeSelector.tsx`
- [ ] `src/components/discipline/DisciplineReports.tsx`
- [ ] `src/components/discipline/ParentNotification.tsx`
- [ ] `src/components/discipline/StudentDisciplineHistory.tsx`

**Dépendances:** Issues #1-4

**Estimation:** 6-7 jours

---

### Issue #9: Module DIRECTEUR_ETUDES

**Titre:** `[TASK-04] Dashboard Académique DIRECTEUR_ETUDES (Niveau 6)`

**Labels:** `priority:high` `role:directeur-etudes` `sprint-2` `feature:academique`

**Description:**
Créer le dashboard et les outils de gestion académique pour le directeur des études.

**Critères d'Acceptation:**
- [ ] Dashboard académique global avec KPIs
- [ ] Gestion des périodes académiques (création, clôture)
- [ ] Validation des programmes de cours
- [ ] Supervision des emplois du temps
- [ ] Statistiques de réussite par niveau
- [ ] Comparaisons inter-classes

**Endpoints Backend Requis:**
- `GET /api/periodes/` - Périodes académiques
- `POST /api/periodes/` - Créer période
- `PUT /api/periodes/{id}/close` - Clôturer période
- `GET /api/performance/` - Performance globale
- `GET /api/emplois-temps/` - Emplois du temps

**Composants à Créer:**
- [ ] `src/pages/directeur-etudes/AcademicDashboard.tsx`
- [ ] `src/components/directeur-etudes/PeriodManager.tsx`
- [ ] `src/components/directeur-etudes/ProgramValidation.tsx`
- [ ] `src/components/directeur-etudes/ScheduleOverview.tsx`
- [ ] `src/components/directeur-etudes/SuccessRateCharts.tsx`

**Dépendances:** Issues #1-4

**Estimation:** 5-6 jours

---

## 🟠 ISSUES HAUTE PRIORITÉ - ADMINISTRATION & FINANCES

### Issue #10: Finalisation Interface COMPTABLE

**Titre:** `[TASK-05] Finalisation Dashboard et Modules COMPTABLE (Niveau 9)`

**Labels:** `priority:critical` `role:comptable` `sprint-1` `feature:finances`

**Description:**
Compléter et finaliser l'interface comptable existante avec tous les modules de gestion financière.

**Critères d'Acceptation:**
- [ ] Dashboard financier complet avec KPIs
- [ ] Module de facturation automatique (bulk)
- [ ] Suivi des paiements en temps réel
- [ ] Rapprochements bancaires
- [ ] Génération rapports financiers (PDF/Excel)
- [ ] Workflow d'approbation des dépenses complet

**Endpoints Backend Requis:**
- `GET /api/comptabilite/dashboard` - Dashboard financier
- `POST /api/factures/generate-bulk` - Facturation bulk
- `GET /api/paiements/pending` - Paiements en attente
- `GET /api/paiements/` - Liste paiements
- `POST /api/approbations/workflow` - Workflow approbation
- `GET /api/rapports/financiers` - Rapports

**Composants à Finaliser/Créer:**
- [ ] `src/pages/comptabilite/ComptabiliteDashboard.tsx` (compléter)
- [ ] `src/components/comptabilite/FacturationAutomatique.tsx`
- [ ] `src/components/comptabilite/SuiviPaiements.tsx`
- [ ] `src/components/comptabilite/RapprochementBancaire.tsx`
- [ ] `src/components/comptabilite/WorkflowApprobation.tsx`
- [ ] `src/components/comptabilite/ReportGenerator.tsx`

**Dépendances:** Issues #1-4

**Estimation:** 5-6 jours

---

### Issue #11: Module Recouvrement Avancé

**Titre:** `[TASK-06] Module Recouvrement et Relances Automatiques`

**Labels:** `priority:high` `role:comptable` `sprint-1` `feature:finances`

**Description:**
Créer le module de recouvrement avec alertes de paiements en retard et système de relances automatiques.

**Critères d'Acceptation:**
- [ ] Tableau de bord recouvrement avec indicateurs
- [ ] Alertes paiements en retard (configurable)
- [ ] Système de relances automatiques (SMS/Email)
- [ ] Statistiques de recouvrement
- [ ] Plans de paiement personnalisés par élève
- [ ] Historique des relances

**Endpoints Backend Requis:**
- `GET /api/recouvrement/dashboard` - Dashboard
- `GET /api/recouvrement/retards` - Liste retards
- `POST /api/relances/send` - Envoyer relance
- `POST /api/relances/bulk` - Relances bulk
- `POST /api/plans-paiement/` - Créer plan

**Composants à Créer:**
- [ ] `src/pages/comptabilite/RecouvrementDashboard.tsx`
- [ ] `src/components/comptabilite/LatePaiementsList.tsx`
- [ ] `src/components/comptabilite/RelanceManager.tsx`
- [ ] `src/components/comptabilite/PlanPaiementForm.tsx`
- [ ] `src/components/comptabilite/RecouvrementStats.tsx`

**Dépendances:** Issue #10

**Estimation:** 4 jours

---

### Issue #12: Interface SECRETAIRE Complète

**Titre:** `[TASK-07] Interface Complète SECRETAIRE (Niveau 8)`

**Labels:** `priority:high` `role:secretaire` `sprint-2` `feature:administration`

**Description:**
Créer l'interface complète pour le secrétariat avec gestion des inscriptions, documents et correspondances.

**Critères d'Acceptation:**
- [ ] Dashboard secrétariat avec tâches du jour
- [ ] Module inscriptions élèves complet
- [ ] Gestion des transferts entre écoles
- [ ] Génération certificats et attestations (PDF)
- [ ] Module correspondances officielles
- [ ] Archivage documents numérique
- [ ] Statistiques scolaires

**Endpoints Backend Requis:**
- `GET /api/secretariat/dashboard` - Dashboard
- `POST /api/inscriptions/` - Nouvelle inscription
- `GET /api/inscriptions/pending` - En attente
- `POST /api/documents/generate` - Générer document
- `GET /api/documents/archives` - Archives
- `POST /api/correspondances/` - Correspondance

**Composants à Créer:**
- [ ] `src/pages/secretariat/SecretariatDashboard.tsx`
- [ ] `src/components/secretariat/InscriptionsManagement.tsx`
- [ ] `src/components/secretariat/InscriptionForm.tsx`
- [ ] `src/components/secretariat/TransfertManager.tsx`
- [ ] `src/components/secretariat/DocumentGenerator.tsx`
- [ ] `src/components/secretariat/CorrespondancesOfficielles.tsx`
- [ ] `src/components/secretariat/ArchivesManager.tsx`

**Dépendances:** Issues #1-4

**Estimation:** 6-7 jours

---

### Issue #13: Module Rendez-vous & Planning

**Titre:** `[TASK-08] Module Rendez-vous Parents et Planning`

**Labels:** `priority:medium` `role:secretaire` `sprint-2` `feature:administration`

**Description:**
Créer le système de gestion des rendez-vous parents avec réservation en ligne.

**Critères d'Acceptation:**
- [ ] Calendrier rendez-vous parents
- [ ] Système de réservation en ligne
- [ ] Notifications automatiques (confirmation, rappel)
- [ ] Gestion des annulations
- [ ] Vue planning par jour/semaine
- [ ] Créneaux configurables

**Endpoints Backend Requis:**
- `GET /api/appointments/` - Liste RDV
- `POST /api/appointments/` - Créer RDV
- `PUT /api/appointments/{id}` - Modifier
- `DELETE /api/appointments/{id}` - Annuler
- `GET /api/appointments/slots` - Créneaux disponibles

**Composants à Créer:**
- [ ] `src/pages/secretariat/AppointmentsCalendar.tsx`
- [ ] `src/components/secretariat/AppointmentForm.tsx`
- [ ] `src/components/secretariat/SlotSelector.tsx`
- [ ] `src/components/secretariat/AppointmentsList.tsx`

**Dépendances:** Issue #12

**Estimation:** 3-4 jours

---

## 🔴 ISSUES CRITIQUES - RÔLES PÉDAGOGIQUES

### Issue #14: Interface ENSEIGNANT Complète

**Titre:** `[TASK-09] Dashboard et Interface ENSEIGNANT (Niveau 3)`

**Labels:** `priority:critical` `role:enseignant` `sprint-1` `feature:pedagogie`

**Description:**
Créer l'interface complète pour les enseignants incluant dashboard, planning et communication avec les parents.

**Critères d'Acceptation:**
- [ ] Dashboard enseignant personnalisé
- [ ] Liste "Mes Cours" avec plannings
- [ ] Vue emploi du temps semaine
- [ ] Communication directe avec parents
- [ ] Accès ressources pédagogiques personnelles
- [ ] Notifications des tâches en attente

**Endpoints Backend Requis:**
- `GET /api/cours/enseignant/{id}` - Mes cours
- `GET /api/emplois-temps/enseignant/{id}` - Mon planning
- `GET /api/messages/` - Messages
- `POST /api/messages/` - Envoyer message
- `GET /api/ressources/` - Ressources

**Composants à Créer:**
- [ ] `src/pages/enseignant/EnseignantDashboard.tsx`
- [ ] `src/components/enseignant/MesCoursList.tsx`
- [ ] `src/components/enseignant/WeekSchedule.tsx`
- [ ] `src/components/enseignant/ParentMessaging.tsx`
- [ ] `src/components/enseignant/ResourcesPanel.tsx`

**Dépendances:** Issues #1-4

**Estimation:** 6 jours

---

### Issue #15: Module Prise de Présence (PRIORITÉ MAX)

**Titre:** `[TASK-10] Module Prise de Présence Quotidienne - CRITIQUE`

**Labels:** `priority:critical` `role:enseignant` `sprint-1` `feature:presence`

**Description:**
Créer le module de prise de présence quotidienne, fonctionnalité critique du système éducatif.

**Critères d'Acceptation:**
- [ ] Interface appel quotidien intuitive
- [ ] Sélection date et classe
- [ ] Statuts: Présent, Absent, Retard, Justifié
- [ ] Upload justificatifs (documents)
- [ ] Statistiques présence en temps réel
- [ ] Historique par élève
- [ ] Sauvegarde automatique (draft)
- [ ] Mode offline (PWA)

**Endpoints Backend Requis:**
- `GET /api/attendance/class/{classId}?date={date}` - Présences du jour
- `POST /api/attendance/` - Enregistrer présence
- `PUT /api/attendance/{id}` - Modifier présence
- `POST /api/attendance/justify/{id}` - Justifier absence
- `GET /api/attendance/stats/class/{id}` - Statistiques

**Composants à Créer:**
- [ ] `src/pages/enseignant/AttendancePage.tsx`
- [ ] `src/components/attendance/AttendanceForm.tsx`
- [ ] `src/components/attendance/StudentAttendanceRow.tsx`
- [ ] `src/components/attendance/AttendanceStats.tsx`
- [ ] `src/components/attendance/JustificationUpload.tsx`
- [ ] `src/components/attendance/AttendanceHistory.tsx`
- [ ] `src/hooks/useAttendance.ts`

**Tests Requis:**
- [ ] Tests unitaires complets
- [ ] Test E2E du flux de présence

**Dépendances:** Issue #14

**Estimation:** 4-5 jours

---

### Issue #16: Module Saisie Notes Avancé (PRIORITÉ MAX)

**Titre:** `[TASK-11] Module Saisie et Gestion des Notes - CRITIQUE`

**Labels:** `priority:critical` `role:enseignant` `sprint-2` `feature:evaluations`

**Description:**
Créer le module complet de saisie des notes avec support pour différents types d'évaluations et calcul automatique des moyennes.

**Critères d'Acceptation:**
- [ ] Interface saisie notes par matière
- [ ] Types évaluations: Interro, Devoir, Examen, TP
- [ ] Coefficients configurables
- [ ] Calcul automatique moyennes
- [ ] Workflow validation par titulaire
- [ ] Historique des corrections avec justification
- [ ] Export notes (Excel)
- [ ] Import notes depuis Excel (optionnel)

**Endpoints Backend Requis:**
- `GET /api/evaluations/` - Liste évaluations
- `POST /api/evaluations/` - Créer évaluation
- `POST /api/notes/` - Saisir notes
- `PUT /api/notes/{id}` - Modifier note
- `GET /api/notes/class/{id}` - Notes de la classe
- `POST /api/notes/export` - Export Excel
- `GET /api/moyennes/class/{id}` - Moyennes

**Composants à Créer:**
- [ ] `src/pages/enseignant/GradesPage.tsx`
- [ ] `src/components/grades/EvaluationForm.tsx`
- [ ] `src/components/grades/GradeInput.tsx`
- [ ] `src/components/grades/GradeTable.tsx`
- [ ] `src/components/grades/GradeStats.tsx`
- [ ] `src/components/grades/CorrectionHistory.tsx`
- [ ] `src/components/grades/ExportModal.tsx`
- [ ] `src/hooks/useGrades.ts`

**Tests Requis:**
- [ ] Tests unitaires calcul moyennes
- [ ] Tests validation notes
- [ ] Test E2E saisie complète

**Dépendances:** Issue #14, Issue #15

**Estimation:** 5-6 jours

---

### Issue #17: Interface TITULAIRE

**Titre:** `[TASK-12] Dashboard et Outils TITULAIRE de Classe (Niveau 4)`

**Labels:** `priority:high` `role:titulaire` `sprint-2` `feature:pedagogie`

**Description:**
Créer l'interface spécifique au titulaire de classe avec validation des notes et génération des bulletins.

**Critères d'Acceptation:**
- [ ] Dashboard "Ma Classe" personnalisé
- [ ] Validation des notes soumises par les enseignants
- [ ] Génération bulletins de la classe
- [ ] Communications spécifiques aux parents de la classe
- [ ] Suivi individuel des élèves
- [ ] Alertes élèves en difficulté

**Endpoints Backend Requis:**
- `GET /api/classes/{id}/students` - Élèves de ma classe
- `GET /api/classes/{id}/notes/pending` - Notes à valider
- `POST /api/notes/validate` - Valider notes
- `POST /api/bulletins/generate/class/{id}` - Générer bulletins
- `GET /api/classes/{id}/alerts` - Alertes

**Composants à Créer:**
- [ ] `src/pages/titulaire/TitulaireDashboard.tsx`
- [ ] `src/components/titulaire/ClassStudentsList.tsx`
- [ ] `src/components/titulaire/NotesValidation.tsx`
- [ ] `src/components/titulaire/BulletinGenerator.tsx`
- [ ] `src/components/titulaire/StudentFollowUp.tsx`
- [ ] `src/components/titulaire/ClassCommunications.tsx`

**Dépendances:** Issues #14-16

**Estimation:** 4-5 jours

---

### Issue #18: Interface PREFET

**Titre:** `[TASK-13] Dashboard PREFET de Supervision (Niveau 5)`

**Labels:** `priority:medium` `role:prefet` `sprint-3` `feature:supervision`

**Description:**
Créer l'interface de supervision générale pour le préfet avec coordination des équipes pédagogiques.

**Critères d'Acceptation:**
- [ ] Dashboard supervision générale
- [ ] Coordination équipes pédagogiques
- [ ] Planning réunions et conseils
- [ ] Suivi projets pédagogiques
- [ ] Vue d'ensemble performance école

**Endpoints Backend Requis:**
- `GET /api/prefet/dashboard` - Dashboard
- `GET /api/prefet/equipes` - Équipes
- `GET /api/reunions/` - Réunions
- `GET /api/projets/` - Projets pédagogiques

**Composants à Créer:**
- [ ] `src/pages/prefet/PrefetDashboard.tsx`
- [ ] `src/components/prefet/TeamsCoordination.tsx`
- [ ] `src/components/prefet/MeetingsPlanner.tsx`
- [ ] `src/components/prefet/ProjectsTracking.tsx`

**Dépendances:** Issues #14-17

**Estimation:** 3-4 jours

---

## 🟡 ISSUES PRIORITÉ MOYENNE - UTILISATEURS FINAUX

### Issue #19: Interface PARENT Complète

**Titre:** `[TASK-14] Interface PARENT Multi-Enfants (Niveau 2)`

**Labels:** `priority:medium` `role:parent` `sprint-1` `feature:parent`

**Description:**
Créer l'interface complète pour les parents avec gestion multi-enfants et toutes les fonctionnalités de suivi.

**Critères d'Acceptation:**
- [ ] Dashboard "Mes Enfants" multi-profils
- [ ] Sélecteur d'enfant actif
- [ ] Consultation notes et bulletins
- [ ] Suivi présences et absences
- [ ] Justification absences en ligne (upload)
- [ ] Messages avec école/enseignants
- [ ] Consultation factures et paiements
- [ ] Calendrier événements scolaires
- [ ] Signature électronique documents

**Endpoints Backend Requis:**
- `GET /api/parent/children` - Mes enfants
- `GET /api/bulletins/student/{id}` - Bulletins enfant
- `GET /api/attendance/student/{id}` - Présences
- `POST /api/attendance/justify` - Justifier
- `GET /api/factures/parent` - Mes factures
- `GET /api/messages/` - Messages

**Composants à Créer:**
- [ ] `src/pages/parent/ParentDashboard.tsx`
- [ ] `src/components/parent/ChildSelector.tsx`
- [ ] `src/components/parent/GradesView.tsx`
- [ ] `src/components/parent/BulletinView.tsx`
- [ ] `src/components/parent/AttendanceView.tsx`
- [ ] `src/components/parent/JustificationForm.tsx`
- [ ] `src/components/parent/InvoicesView.tsx`
- [ ] `src/components/parent/MessagesCenter.tsx`
- [ ] `src/components/parent/SchoolCalendar.tsx`
- [ ] `src/components/parent/DocumentSignature.tsx`

**Dépendances:** Issues #1-4

**Estimation:** 6-7 jours

---

### Issue #20: Module Notifications Parent

**Titre:** `[TASK-15] Centre de Notifications et Préférences Parent`

**Labels:** `priority:medium` `role:parent` `sprint-1` `feature:notifications`

**Description:**
Créer le centre de notifications avec préférences configurables pour les parents.

**Critères d'Acceptation:**
- [ ] Centre de notifications unifié
- [ ] Préférences notifications (Email/SMS/Push)
- [ ] Historique communications
- [ ] Accusés de réception
- [ ] Filtres par type de notification
- [ ] Marquage lu/non lu

**Endpoints Backend Requis:**
- `GET /api/notifications/` - Liste notifications
- `PUT /api/notifications/{id}/read` - Marquer lu
- `GET /api/notifications/preferences` - Préférences
- `PUT /api/notifications/preferences` - Modifier préférences

**Composants à Créer:**
- [ ] `src/pages/parent/NotificationsCenter.tsx`
- [ ] `src/components/notifications/NotificationsList.tsx`
- [ ] `src/components/notifications/NotificationItem.tsx`
- [ ] `src/components/notifications/NotificationPreferences.tsx`

**Dépendances:** Issue #19

**Estimation:** 3 jours

---

### Issue #21: Interface ÉLÈVE

**Titre:** `[TASK-16] Interface Simplifiée ÉLÈVE (Niveau 1)`

**Labels:** `priority:medium` `role:eleve` `sprint-2` `feature:eleve`

**Description:**
Créer l'interface simplifiée et intuitive pour les élèves.

**Critères d'Acceptation:**
- [ ] Dashboard élève simplifié
- [ ] "Mes Notes" par matière avec graphiques
- [ ] Mes présences et historique
- [ ] Calendrier événements et examens
- [ ] Ressources de cours partagées
- [ ] Interface adaptée mobile

**Endpoints Backend Requis:**
- `GET /api/eleve/dashboard` - Dashboard
- `GET /api/eleve/notes` - Mes notes
- `GET /api/eleve/attendance` - Mes présences
- `GET /api/evenements/` - Événements
- `GET /api/ressources/student` - Ressources

**Composants à Créer:**
- [ ] `src/pages/eleve/EleveDashboard.tsx`
- [ ] `src/components/eleve/MyGrades.tsx`
- [ ] `src/components/eleve/MyAttendance.tsx`
- [ ] `src/components/eleve/EventsCalendar.tsx`
- [ ] `src/components/eleve/CourseResources.tsx`

**Dépendances:** Issues #1-4

**Estimation:** 4-5 jours

---

### Issue #22: Module Emploi du Temps Interactif

**Titre:** `[TASK-17] Emploi du Temps Interactif Élève`

**Labels:** `priority:low` `role:eleve` `sprint-2` `feature:planning`

**Description:**
Créer le module d'emploi du temps interactif avec notifications de changements.

**Critères d'Acceptation:**
- [ ] Vue semaine/jour calendrier
- [ ] Notifications changements emploi temps
- [ ] Informations salles et enseignants
- [ ] Export PDF emploi du temps
- [ ] Synchronisation avec calendrier système (optionnel)

**Endpoints Backend Requis:**
- `GET /api/emplois-temps/eleve/{id}` - Mon emploi du temps
- `GET /api/emplois-temps/changes` - Changements récents

**Composants à Créer:**
- [ ] `src/pages/eleve/SchedulePage.tsx`
- [ ] `src/components/schedule/WeekView.tsx`
- [ ] `src/components/schedule/DayView.tsx`
- [ ] `src/components/schedule/ScheduleExport.tsx`

**Dépendances:** Issue #21

**Estimation:** 2-3 jours

---

## 🟢 ISSUES PRIORITÉ BASSE - TESTS & CI/CD

### Issue #23: Setup Tests Unitaires

**Titre:** `[TASK-20] Configuration Jest + React Testing Library`

**Labels:** `priority:high` `sprint-2` `type:testing` `devops`

**Description:**
Configurer l'environnement de tests unitaires et créer les premiers tests pour les composants critiques.

**Critères d'Acceptation:**
- [ ] Jest configuré avec TypeScript
- [ ] React Testing Library intégré
- [ ] Tests composants UI de base
- [ ] Tests hooks personnalisés
- [ ] Tests services API (avec mocks)
- [ ] Coverage > 70%
- [ ] Script npm `test` et `test:coverage`

**Fichiers de Configuration:**
- [ ] `jest.config.js`
- [ ] `jest.setup.ts`
- [ ] `src/test/utils.tsx` (render helpers)
- [ ] `src/test/mocks/` (handlers MSW)

**Tests à Créer (prioritaires):**
- [ ] `AuthContext.test.tsx`
- [ ] `AttendanceForm.test.tsx`
- [ ] `GradeInput.test.tsx`
- [ ] `useAttendance.test.ts`
- [ ] `useGrades.test.ts`

**Dépendances:** Issues #15-16

**Estimation:** 4-5 jours

---

### Issue #24: Setup Tests E2E Playwright

**Titre:** `[TASK-21] Configuration Playwright et Scénarios E2E`

**Labels:** `priority:high` `sprint-2` `type:testing` `devops`

**Description:**
Configurer Playwright et créer les scénarios de test E2E pour les flux critiques.

**Critères d'Acceptation:**
- [ ] Playwright configuré
- [ ] 20+ scénarios E2E
- [ ] Tests login multi-rôles
- [ ] Tests prise de présence
- [ ] Tests saisie des notes
- [ ] Tests génération bulletins
- [ ] Script npm `test:e2e`
- [ ] Rapports HTML de tests

**Scénarios E2E Critiques:**
- [ ] Login/Logout tous rôles
- [ ] Navigation dashboard par rôle
- [ ] Enseignant: prise de présence complète
- [ ] Enseignant: saisie notes
- [ ] Titulaire: validation notes
- [ ] Parent: consultation bulletins
- [ ] Comptable: génération factures
- [ ] Admin: création utilisateur

**Fichiers à Créer:**
- [ ] `playwright.config.ts`
- [ ] `tests/e2e/auth.spec.ts`
- [ ] `tests/e2e/attendance.spec.ts`
- [ ] `tests/e2e/grades.spec.ts`
- [ ] `tests/e2e/bulletins.spec.ts`

**Dépendances:** Issue #23

**Estimation:** 4 jours

---

### Issue #25: Configuration CI/CD GitHub Actions

**Titre:** `[TASK-22] Pipeline CI/CD avec GitHub Actions`

**Labels:** `priority:medium` `sprint-3` `type:devops`

**Description:**
Configurer le pipeline CI/CD complet avec tests automatiques et déploiement.

**Critères d'Acceptation:**
- [ ] Workflow GitHub Actions configuré
- [ ] Tests automatiques sur chaque PR
- [ ] Build automatique
- [ ] Preview deployments (Vercel/Netlify)
- [ ] Quality gates (ESLint, TypeScript, Tests)
- [ ] Notifications Slack/Discord (optionnel)

**Fichiers à Créer:**
- [ ] `.github/workflows/ci.yml`
- [ ] `.github/workflows/deploy.yml`
- [ ] `.github/workflows/preview.yml`

**Jobs CI:**
```yaml
- lint: ESLint + Prettier check
- typecheck: TypeScript compilation
- test: Jest unit tests
- test-e2e: Playwright tests
- build: Production build
- deploy-preview: Sur PR
- deploy-prod: Sur merge main
```

**Dépendances:** Issues #23-24

**Estimation:** 3-4 jours

---

### Issue #26: Monitoring & Performance

**Titre:** `[TASK-23] Setup Sentry, Lighthouse CI et Monitoring`

**Labels:** `priority:low` `sprint-3` `type:devops`

**Description:**
Configurer les outils de monitoring d'erreurs et de performance.

**Critères d'Acceptation:**
- [ ] Sentry configuré pour error tracking
- [ ] Lighthouse CI pour audits performance
- [ ] Bundle size monitoring
- [ ] Alertes sur erreurs critiques
- [ ] Dashboard de monitoring

**Outils à Configurer:**
- [ ] Sentry (erreurs runtime)
- [ ] Lighthouse CI (performance)
- [ ] Bundlesize (taille bundle)
- [ ] Web Vitals reporting

**Fichiers à Créer:**
- [ ] `sentry.client.config.ts`
- [ ] `.lighthouserc.js`
- [ ] `bundlesize.config.json`

**Dépendances:** Issue #25

**Estimation:** 3 jours

---

## 📊 RÉCAPITULATIF PAR SPRINT

### Sprint 1 (Semaines 1-2) - 13 Issues
| Issue | Titre | DEV | Estimation |
|-------|-------|-----|------------|
| #1 | Génération Client API | DEV 5 | 3j |
| #2 | Migration AuthService | DEV 5 | 2j |
| #3 | Migration SchoolService | DEV 5 | 3j |
| #4 | Migration AdminService | DEV 5 | 2j |
| #5 | Migration MonitoringService | DEV 5 | 3j |
| #6 | Dashboard Directeur | DEV 1 | 5j |
| #7 | Supervision Pédagogique | DEV 1 | 4j |
| #10 | Finalisation Comptable | DEV 2 | 5j |
| #11 | Module Recouvrement | DEV 2 | 4j |
| #14 | Interface Enseignant | DEV 3 | 6j |
| #15 | Prise de Présence | DEV 3 | 5j |
| #19 | Interface Parent | DEV 4 | 6j |
| #20 | Notifications Parent | DEV 4 | 3j |

### Sprint 2 (Semaines 3-4) - 9 Issues
| Issue | Titre | DEV | Estimation |
|-------|-------|-----|------------|
| #8 | Directeur Discipline | DEV 1 | 7j |
| #9 | Directeur Études | DEV 1 | 5j |
| #12 | Secrétaire Complète | DEV 2 | 7j |
| #13 | Module Rendez-vous | DEV 2 | 4j |
| #16 | Saisie Notes | DEV 3 | 6j |
| #17 | Interface Titulaire | DEV 3 | 5j |
| #21 | Interface Élève | DEV 4 | 5j |
| #22 | Emploi du Temps | DEV 4 | 3j |
| #23 | Tests Unitaires | DEV 5 | 5j |
| #24 | Tests E2E | DEV 5 | 4j |

### Sprint 3 (Semaines 5-6) - 3 Issues
| Issue | Titre | DEV | Estimation |
|-------|-------|-----|------------|
| #18 | Interface Préfet | DEV 3 | 4j |
| #25 | CI/CD GitHub Actions | DEV 5 | 4j |
| #26 | Monitoring & Performance | DEV 5 | 3j |

---

*Document généré le 12 décembre 2025 - Prêt pour import GitHub*
