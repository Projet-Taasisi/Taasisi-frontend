# 📝 TEMPLATES ISSUES GITHUB - FRONTEND ECOLE

## 🎯 STRUCTURE TYPE D'UNE ISSUE

```markdown
## Description

[Description claire de la fonctionnalité ou du bug]

## Rôle Concerné

[DIRECTEUR/ENSEIGNANT/PARENT/etc.]

## Critères d'Acceptation

- [ ] Critère 1
- [ ] Critère 2
- [ ] Tests unitaires ajoutés
- [ ] Documentation mise à jour

## Endpoints Backend

- GET /api/xxx
- POST /api/yyy

## Composants à Créer/Modifier

- [ ] Component1.tsx
- [ ] Component2.tsx

## Estimation

[X jours]

## Dépendances

- Issue #XX doit être terminée avant

## Labels

`role:directeur` `priority:high` `sprint-1`
```

---

## 📋 ISSUES PAR DÉVELOPPEUR

### **DÉVELOPPEUR 1: Rôles Direction**

#### **Issue #1: Interface Dashboard DIRECTEUR**

```markdown
## Description

Créer le dashboard complet pour le rôle DIRECTEUR avec vue d'ensemble de l'école

## Rôle Concerné

DIRECTEUR (Niveau 10)

## Critères d'Acceptation

- [ ] Dashboard avec statistiques globales école
- [ ] Indicateurs de performance (académique, discipline, finances)
- [ ] Alertes importantes et notifications
- [ ] Actions rapides contextuelles
- [ ] Graphiques de tendances
- [ ] Widget calendrier événements

## Endpoints Backend

- GET /api/dashboard/directeur/stats
- GET /api/dashboard/directeur/alerts
- GET /api/dashboard/directeur/activities

## Composants à Créer

- [ ] DirecteurDashboard.tsx
- [ ] DirecteurStatsCards.tsx
- [ ] DirecteurAlertsPanel.tsx
- [ ] DirecteurQuickActions.tsx
- [ ] DirecteurPerformanceChart.tsx

## Estimation

5-6 jours

## Labels

`role:directeur` `priority:critical` `sprint-1` `feature:dashboard`
```

#### **Issue #2: Module Supervision Pédagogique DIRECTEUR**

```markdown
## Description

Interface de supervision pédagogique pour le directeur

## Critères d'Acceptation

- [ ] Vue des évaluations en attente de validation
- [ ] Statistiques de performance par classe
- [ ] Liste des enseignants et leurs performances
- [ ] Rapports académiques consolidés
- [ ] Validation des bulletins

## Endpoints Backend

- GET /api/evaluations/pending-validation
- GET /api/performance/by-class
- GET /api/teachers/performance
- POST /api/bulletins/validate/{id}

## Composants

- [ ] SupervisionPedagogique.tsx
- [ ] EvaluationsValidation.tsx
- [ ] PerformanceClasses.tsx

## Estimation

4-5 jours

## Dépendances

Issue #1 complétée

## Labels

`role:directeur` `priority:high` `sprint-1` `feature:pedagogie`
```

#### **Issue #3: Module Discipline DIRECTEUR_DISCIPLINE**

```markdown
## Description

Interface complète de gestion de la discipline scolaire

## Rôle Concerné

DIRECTEUR_DISCIPLINE (Niveau 7)

## Critères d'Acceptation

- [ ] Dashboard incidents disciplinaires
- [ ] Enregistrement nouveaux incidents
- [ ] Gestion des sanctions
- [ ] Suivi des récidives
- [ ] Notifications automatiques aux parents
- [ ] Rapports disciplinaires

## Endpoints Backend

- GET /api/discipline/incidents
- POST /api/discipline/incidents
- GET /api/discipline/sanctions
- POST /api/discipline/sanctions
- GET /api/discipline/reports

## Composants à Créer

- [ ] DisciplineDashboard.tsx
- [ ] IncidentForm.tsx
- [ ] IncidentsList.tsx
- [ ] SanctionForm.tsx
- [ ] DisciplineReports.tsx
- [ ] ParentNotification.tsx

## Estimation

6-7 jours

## Labels

`role:directeur-discipline` `priority:high` `sprint-1` `feature:discipline`
```

---

### **DÉVELOPPEUR 2: Administration & Finances**

#### **Issue #4: Finalisation Interface COMPTABLE**

```markdown
## Description

Compléter et finaliser l'interface comptable existante

## Rôle Concerné

COMPTABLE (Niveau 9)

## Critères d'Acceptation

- [ ] Dashboard financier complet
- [ ] Module de facturation automatique
- [ ] Suivi des paiements en temps réel
- [ ] Rapprochements bancaires
- [ ] Génération rapports financiers (PDF/Excel)
- [ ] Workflow d'approbation des dépenses

## Endpoints Backend

- GET /api/comptabilite/dashboard
- POST /api/factures/generate-bulk
- GET /api/paiements/pending
- POST /api/approbations/workflow

## Composants à Finaliser/Créer

- [ ] ComptabiliteDashboard.tsx (compléter)
- [ ] FacturationAutomatique.tsx
- [ ] SuiviPaiements.tsx
- [ ] RapprochementBancaire.tsx
- [ ] WorkflowApprobation.tsx

## Estimation

5-6 jours

## Labels

`role:comptable` `priority:critical` `sprint-1` `feature:finances`
```

#### **Issue #5: Interface SECRETAIRE - Gestion Administrative**

```markdown
## Description

Créer l'interface complète pour le secrétariat

## Rôle Concerné

SECRETAIRE (Niveau 8)

## Critères d'Acceptation

- [ ] Dashboard secrétariat avec tâches du jour
- [ ] Gestion complète des inscriptions
- [ ] Module de correspondances officielles
- [ ] Génération certificats et attestations
- [ ] Archivage des documents
- [ ] Gestion des rendez-vous

## Endpoints Backend

- GET /api/secretariat/dashboard
- POST /api/inscriptions
- GET /api/inscriptions/pending
- POST /api/documents/generate
- GET /api/documents/archives

## Composants à Créer

- [ ] SecretariatDashboard.tsx
- [ ] InscriptionsManagement.tsx
- [ ] CorrespondancesOfficiel
```
