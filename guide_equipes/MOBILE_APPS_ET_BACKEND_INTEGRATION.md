# 📱 APPLICATIONS MOBILES & INTÉGRATION BACKEND

**Date d'analyse :** 13 décembre 2025  
**Projet :** Taasisi - Écosystème Frontends Complet

---

## 🏗️ ARCHITECTURE GLOBALE DU PROJET

```
┌─────────────────────────────────────────────────────────────┐
│                    APPLICATIONS FRONTEND                    │
├───────────────────┬──────────────────┬─────────────────────┤
│   WEB ADMIN       │   MOBILE APP     │    DESKTOP APP      │
│   (React/TS)      │   (Flutter)      │    (Flutter)        │
│   ✅ 40% fait     │   ❌ 0% fait     │    ❌ 0% fait       │
├───────────────────┴──────────────────┴─────────────────────┤
│                      API GATEWAY                            │
│                    (Port 8000)                              │
├─────────────────────────────────────────────────────────────┤
│                    MICROSERVICES BACKEND                    │
├─────────┬─────────┬──────────┬────────┬─────────┬─────────┤
│  AUTH   │ SCHOOL  │  EVAL    │ COMM   │ COMPTA  │ REPORT  │
│  8001   │  8002   │  8004    │  8006  │  8007   │  8009   │
│  ✅ OK  │  ✅ OK  │  ✅ OK   │  ✅ OK │  ✅ OK  │  ✅ OK  │
└─────────┴─────────┴──────────┴────────┴─────────┴─────────┘
```

---

## 📱 APPLICATION MOBILE (FLUTTER)

### **Informations Générales**

| Aspect | Détail |
|--------|--------|
| **Plateforme** | iOS + Android |
| **Technologie** | Flutter 3.16+ |
| **Utilisateurs cibles** | Parents (80%), Enseignants (20%) |
| **Priorité** | Phase 2 (après Web Admin) |
| **Durée estimée** | 4-6 semaines |
| **Status actuel** | ❌ Non commencé |

### **Stack Technique Recommandé**

```dart
// Core
- Flutter 3.16+
- Dart 3.2+

// State Management
- Riverpod (recommandé) ou Bloc

// Navigation
- Go Router (navigation déclarative)

// Réseau & API
- Dio (HTTP client avec intercepteurs)
- Retrofit (génération client API)

// Stockage Local
- Hive (NoSQL rapide)
- Flutter Secure Storage (tokens)

// Notifications
- Firebase Cloud Messaging (FCM)
- flutter_local_notifications

// UI/UX
- Material 3 / Cupertino adaptive
- Animations Flutter natives

// Tests
- flutter_test
- integration_test
- mockito
```

### **Fonctionnalités à Développer**

#### **Module 1: Authentification OTP (1 semaine)**
- [ ] Login par numéro de téléphone
- [ ] Vérification OTP Firebase
- [ ] Stockage sécurisé des tokens
- [ ] Gestion du refresh token
- [ ] Déconnexion sécurisée
- [ ] Biométrie (optionnel)

#### **Module 2: Dashboard Parent/Enseignant (1 semaine)**
- [ ] Dashboard Parent - Vue multi-enfants
- [ ] Dashboard Enseignant - Vue mes cours
- [ ] Sélecteur d'enfant (Parent)
- [ ] Indicateurs rapides (notes, présences)
- [ ] Notifications récentes
- [ ] Actions rapides

#### **Module 3: Consultation Notes & Bulletins (1 semaine)**
- [ ] Liste des notes par matière
- [ ] Graphiques d'évolution
- [ ] Téléchargement bulletins PDF
- [ ] Historique académique
- [ ] Comparaison avec moyenne classe
- [ ] Notifications nouvelles notes

#### **Module 4: Présences & Justifications (1 semaine)**
- [ ] Consultation présences enfant
- [ ] Formulaire justification absence
- [ ] Upload documents justificatifs
- [ ] Historique absences/retards
- [ ] Statistiques de présence
- [ ] Alertes absences répétées

#### **Module 5: Communications & Notifications (1 semaine)**
- [ ] Centre de messages
- [ ] Messagerie enseignant-parent
- [ ] Notifications push temps réel
- [ ] Préférences de notifications
- [ ] Historique communications
- [ ] Accusés de lecture

#### **Module 6: Signature Électronique (1 semaine)**
- [ ] Visualisation documents à signer
- [ ] Signature tactile
- [ ] Validation et envoi
- [ ] Historique des signatures
- [ ] Notifications documents en attente

---

## 🖥️ APPLICATION DESKTOP (FLUTTER)

### **Informations Générales**

| Aspect | Détail |
|--------|--------|
| **Plateformes** | Windows, macOS, Linux |
| **Technologie** | Flutter Desktop |
| **Utilisateurs cibles** | Directeurs, Secrétaires |
| **Priorité** | Phase 3 (après Mobile) |
| **Durée estimée** | 3-4 semaines |
| **Status actuel** | ❌ Non commencé |

### **Stack Technique Spécifique Desktop**

```dart
// Base Flutter partagée avec Mobile
+ Window Manager (gestion multi-fenêtres)
+ File Picker (import/export fichiers)
+ Printing (génération PDF)
+ Desktop specific widgets
+ Keyboard shortcuts
+ System tray integration
```

### **Fonctionnalités à Développer**

#### **Module 1: Interface Saisie Massive (1.5 semaines)**
- [ ] Tableaux optimisés grande quantité
- [ ] Saisie notes par lot (Excel-like)
- [ ] Import/Export Excel natif
- [ ] Raccourcis clavier complets
- [ ] Validation en temps réel
- [ ] Undo/Redo multi-niveaux

#### **Module 2: Rapports Complexes (1 semaine)**
- [ ] Générateur de rapports avancé
- [ ] Export PDF haute qualité
- [ ] Graphiques interactifs
- [ ] Impression directe
- [ ] Templates personnalisables
- [ ] Planification rapports

#### **Module 3: Synchronisation & Offline (1 semaine)**
- [ ] Mode offline complet
- [ ] Synchronisation différée
- [ ] Résolution conflits
- [ ] Queue de modifications
- [ ] Indicateur état connexion

---

## 🔗 INTÉGRATION BACKEND

### **Architecture Microservices Backend**

Le backend est composé de 6 microservices + 1 API Gateway :

| Service | Port | Status | Fonctionnalités |
|---------|------|--------|-----------------|
| **API Gateway** | 8000 | ✅ 67% | Routage, Auth, Rate limiting |
| **Auth Service** | 8001 | ✅ 100% | JWT, OTP, Utilisateurs, Rôles |
| **School Service** | 8002 | ✅ 100% | Écoles, Élèves, Classes, Présence, Discipline |
| **Evaluation Service** | 8004 | ✅ 100% | Évaluations, Notes, Bulletins, Périodes |
| **Communication Service** | 8006 | ✅ 100% | Messages, Communiqués, Événements, Notifications |
| **Comptabilité Service** | 8007 | ✅ 100% | Frais, Factures, Paiements, Approbations |
| **Reporting Service** | 8009 | ✅ 100% | Rapports, Analytics, Exports |

### **Endpoints Principaux par Service**

#### Auth Service (8001)
```
POST /api/auth/login              # Connexion email/password
POST /api/auth/firebase-login     # Connexion OTP Firebase
POST /api/auth/logout             # Déconnexion
POST /api/auth/refresh            # Refresh token
GET  /api/auth/me                 # Profil utilisateur
GET  /api/users/                  # Liste utilisateurs
POST /api/users/                  # Créer utilisateur
PUT  /api/users/{id}              # Modifier utilisateur
GET  /api/users/{id}/permissions  # Permissions utilisateur
```

#### School Service (8002)
```
# Écoles
GET  /api/ecoles/                 # Liste écoles
POST /api/ecoles/                 # Créer école
GET  /api/ecoles/{id}             # Détails école

# Élèves
GET  /api/eleves/                 # Liste élèves
POST /api/eleves/                 # Inscrire élève
GET  /api/eleves/{id}             # Profil élève

# Classes
GET  /api/classes/                # Liste classes
POST /api/classes/                # Créer classe
GET  /api/classes/{id}/students   # Élèves de la classe

# Présence
GET  /api/attendance/class/{id}   # Présences du jour
POST /api/attendance/             # Enregistrer présence
POST /api/attendance/justify      # Justifier absence

# Discipline
GET  /api/discipline/incidents    # Liste incidents
POST /api/discipline/incidents    # Créer incident
POST /api/discipline/sanctions    # Appliquer sanction
```

#### Evaluation Service (8004)
```
# Évaluations
GET  /api/evaluations/            # Liste évaluations
POST /api/evaluations/            # Créer évaluation
GET  /api/evaluations/{id}        # Détails évaluation

# Notes
POST /api/notes/                  # Saisir notes
PUT  /api/notes/{id}              # Modifier note
GET  /api/notes/class/{id}        # Notes de la classe

# Bulletins
GET  /api/bulletins/              # Liste bulletins
POST /api/bulletins/generate      # Générer bulletins
POST /api/bulletins/validate/{id} # Valider bulletin
GET  /api/bulletins/student/{id}  # Bulletins élève

# Périodes
GET  /api/periodes/               # Périodes académiques
POST /api/periodes/               # Créer période
PUT  /api/periodes/{id}/close     # Clôturer période
```

#### Communication Service (8006)
```
GET  /api/messages/               # Liste messages
POST /api/messages/               # Envoyer message
GET  /api/communiques/            # Communiqués officiels
GET  /api/evenements/             # Événements scolaires
GET  /api/notifications/          # Notifications
PUT  /api/notifications/preferences # Préférences
```

#### Comptabilité Service (8007)
```
GET  /api/categories-frais/       # Catégories frais
GET  /api/factures/               # Liste factures
POST /api/factures/generate-bulk  # Facturation groupée
GET  /api/paiements/              # Liste paiements
POST /api/paiements/              # Enregistrer paiement
GET  /api/approbations/           # Approbations en attente
```

#### Reporting Service (8009)
```
GET  /api/reports/                # Liste rapports
POST /api/reports/generate        # Générer rapport
GET  /api/analytics/              # Analytics
GET  /api/exports/{type}          # Export données
```

---

## 🔧 CONFIGURATION INTÉGRATION

### **Variables d'Environnement**

#### Web Admin (.env.local)
```bash
VITE_API_URL=http://localhost:8000
VITE_API_BASE_URL=http://localhost:8000/api
VITE_GATEWAY_URL=http://localhost:8000
VITE_USE_MOCK_DATA=false
VITE_NODE_ENV=development

# Firebase (pour auth OTP)
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_PROJECT_ID=your-project-id
```

#### Mobile Flutter (config.dart)
```dart
class AppConfig {
  static const String apiBaseUrl = 'http://localhost:8000/api';
  static const String gatewayUrl = 'http://localhost:8000';
  
  // Firebase
  static const String firebaseProjectId = 'your-project-id';
  
  // Timeouts
  static const int connectTimeout = 30000;
  static const int receiveTimeout = 30000;
}
```

### **Headers HTTP Obligatoires**

```typescript
// Tous les frontends doivent envoyer ces headers
{
  'Authorization': 'Bearer {access_token}',
  'X-Tenant-ID': '{tenant_id}',           // ID de l'école
  'Content-Type': 'application/json',
  'Accept': 'application/json'
}
```

### **Gestion des Erreurs API**

```typescript
// Codes d'erreur standard
401 - Non authentifié → Redirection login
403 - Non autorisé → Afficher message
404 - Ressource non trouvée
422 - Erreur validation → Afficher erreurs champs
500 - Erreur serveur → Message générique + retry
```

---

## 📋 ISSUES BACKEND INTEGRATION

### Issue #27: Configuration Client API Flutter

**Titre:** `[MOBILE-01] Setup Client API Dio + Retrofit pour Flutter`

**Labels:** `priority:critical` `mobile` `flutter` `type:integration` `sprint-mobile-1`

**Description:**
Configurer le client API pour l'application mobile Flutter avec Dio et génération automatique des modèles.

**Critères d'Acceptation:**
- [ ] Dio configuré avec intercepteurs (auth, logging, errors)
- [ ] Retrofit configuré pour génération client API
- [ ] Gestion automatique du refresh token
- [ ] Header X-Tenant-ID automatique
- [ ] Gestion erreurs centralisée
- [ ] Mode offline basique

**Fichiers à Créer:**
```
lib/
├── core/
│   ├── network/
│   │   ├── api_client.dart
│   │   ├── dio_client.dart
│   │   ├── api_interceptors.dart
│   │   └── api_exceptions.dart
│   └── config/
│       └── app_config.dart
```

**Dépendances:** Aucune

**Estimation:** 3 jours

---

### Issue #28: Authentification Firebase OTP Mobile

**Titre:** `[MOBILE-02] Authentification OTP Firebase pour Mobile`

**Labels:** `priority:critical` `mobile` `flutter` `feature:auth` `sprint-mobile-1`

**Description:**
Implémenter l'authentification par numéro de téléphone avec OTP Firebase pour l'application mobile.

**Critères d'Acceptation:**
- [ ] Écran de login par téléphone
- [ ] Envoi OTP via Firebase
- [ ] Vérification OTP
- [ ] Échange token Firebase → JWT backend
- [ ] Stockage sécurisé des tokens
- [ ] Auto-login si token valide
- [ ] Déconnexion

**Endpoints Backend:**
```
POST /api/auth/firebase-login
  Body: { id_token: "firebase-id-token" }
  Response: { access_token, refresh_token, user }
```

**Fichiers à Créer:**
```
lib/
├── features/
│   └── auth/
│       ├── data/
│       │   ├── auth_repository.dart
│       │   └── auth_remote_source.dart
│       ├── domain/
│       │   └── auth_service.dart
│       └── presentation/
│           ├── login_screen.dart
│           ├── otp_verification_screen.dart
│           └── auth_controller.dart
```

**Dépendances:** Issue #27

**Estimation:** 4 jours

---

### Issue #29: Dashboard Parent Mobile

**Titre:** `[MOBILE-03] Dashboard Parent Multi-Enfants`

**Labels:** `priority:high` `mobile` `flutter` `role:parent` `sprint-mobile-1`

**Description:**
Créer le dashboard principal pour les parents avec vue multi-enfants et indicateurs clés.

**Critères d'Acceptation:**
- [ ] Sélecteur d'enfants (si plusieurs)
- [ ] Résumé notes récentes
- [ ] Indicateur présence du jour
- [ ] Notifications non lues
- [ ] Factures en attente
- [ ] Événements à venir
- [ ] Navigation vers détails

**Endpoints Backend:**
```
GET /api/parent/children
GET /api/bulletins/student/{id}/recent
GET /api/attendance/student/{id}/today
GET /api/notifications/unread
GET /api/factures/pending
GET /api/evenements/upcoming
```

**Estimation:** 5 jours

---

### Issue #30: Consultation Notes Mobile

**Titre:** `[MOBILE-04] Écran Notes et Bulletins Mobile`

**Labels:** `priority:high` `mobile` `flutter` `role:parent` `sprint-mobile-1`

**Description:**
Créer les écrans de consultation des notes et bulletins pour les parents.

**Critères d'Acceptation:**
- [ ] Liste notes par matière
- [ ] Graphique évolution notes
- [ ] Comparaison moyenne classe
- [ ] Liste bulletins disponibles
- [ ] Téléchargement PDF bulletin
- [ ] Détails notes par évaluation

**Endpoints Backend:**
```
GET /api/notes/student/{id}
GET /api/notes/student/{id}/evolution
GET /api/bulletins/student/{id}
GET /api/bulletins/{id}/download
```

**Estimation:** 4 jours

---

### Issue #31: Module Présences Mobile

**Titre:** `[MOBILE-05] Consultation et Justification Présences Mobile`

**Labels:** `priority:high` `mobile` `flutter` `role:parent` `sprint-mobile-2`

**Description:**
Créer les écrans de consultation des présences et justification d'absences.

**Critères d'Acceptation:**
- [ ] Calendrier présences (vue mois)
- [ ] Détails jour par jour
- [ ] Statistiques présence
- [ ] Formulaire justification absence
- [ ] Upload document justificatif
- [ ] Historique justifications

**Endpoints Backend:**
```
GET /api/attendance/student/{id}/calendar
GET /api/attendance/student/{id}/stats
POST /api/attendance/justify
POST /api/documents/upload
```

**Estimation:** 4 jours

---

### Issue #32: Centre Notifications Mobile

**Titre:** `[MOBILE-06] Centre de Notifications et Push`

**Labels:** `priority:high` `mobile` `flutter` `feature:notifications` `sprint-mobile-2`

**Description:**
Implémenter le centre de notifications avec push notifications Firebase.

**Critères d'Acceptation:**
- [ ] Configuration FCM
- [ ] Réception notifications push
- [ ] Liste notifications in-app
- [ ] Marquage lu/non lu
- [ ] Deep linking depuis notification
- [ ] Préférences notifications

**Configuration Firebase:**
```dart
// Firebase Cloud Messaging
- Enregistrement token device
- Handler foreground/background
- Navigation depuis notification
```

**Estimation:** 4 jours

---

### Issue #33: Messagerie Parent-Enseignant

**Titre:** `[MOBILE-07] Messagerie Directe Parent-Enseignant`

**Labels:** `priority:medium` `mobile` `flutter` `feature:communication` `sprint-mobile-2`

**Description:**
Créer le système de messagerie entre parents et enseignants.

**Critères d'Acceptation:**
- [ ] Liste conversations
- [ ] Écran chat
- [ ] Envoi message texte
- [ ] Pièces jointes (images)
- [ ] Indicateur messages non lus
- [ ] Notifications nouveaux messages

**Endpoints Backend:**
```
GET /api/messages/conversations
GET /api/messages/conversation/{id}
POST /api/messages/send
POST /api/messages/read/{id}
```

**Estimation:** 4 jours

---

### Issue #34: Dashboard Enseignant Mobile

**Titre:** `[MOBILE-08] Dashboard Enseignant Mobile`

**Labels:** `priority:high` `mobile` `flutter` `role:enseignant` `sprint-mobile-2`

**Description:**
Créer le dashboard pour les enseignants sur mobile.

**Critères d'Acceptation:**
- [ ] Cours du jour
- [ ] Présences à saisir
- [ ] Notes à saisir
- [ ] Messages parents
- [ ] Emploi du temps semaine
- [ ] Actions rapides

**Endpoints Backend:**
```
GET /api/cours/enseignant/{id}/today
GET /api/attendance/pending
GET /api/evaluations/pending
GET /api/messages/unread
GET /api/emplois-temps/enseignant/{id}
```

**Estimation:** 5 jours

---

### Issue #35: Signature Électronique Mobile

**Titre:** `[MOBILE-09] Signature Électronique Documents`

**Labels:** `priority:medium` `mobile` `flutter` `feature:signature` `sprint-mobile-3`

**Description:**
Implémenter la signature électronique des documents sur mobile.

**Critères d'Acceptation:**
- [ ] Liste documents à signer
- [ ] Visualisation document
- [ ] Zone signature tactile
- [ ] Enregistrement signature
- [ ] Confirmation envoi
- [ ] Historique documents signés

**Endpoints Backend:**
```
GET /api/documents/pending-signature
GET /api/documents/{id}
POST /api/documents/{id}/sign
GET /api/documents/signed
```

**Estimation:** 4 jours

---

## 📅 PLANNING DÉVELOPPEMENT MOBILE

### Sprint Mobile 1 (Semaines 1-2)
| Issue | Titre | Estimation |
|-------|-------|------------|
| #27 | Setup Client API Flutter | 3j |
| #28 | Auth Firebase OTP | 4j |
| #29 | Dashboard Parent | 5j |
| #30 | Notes et Bulletins | 4j |

### Sprint Mobile 2 (Semaines 3-4)
| Issue | Titre | Estimation |
|-------|-------|------------|
| #31 | Présences | 4j |
| #32 | Notifications Push | 4j |
| #33 | Messagerie | 4j |
| #34 | Dashboard Enseignant | 5j |

### Sprint Mobile 3 (Semaines 5-6)
| Issue | Titre | Estimation |
|-------|-------|------------|
| #35 | Signature Électronique | 4j |
| - | Tests & Corrections | 5j |
| - | Publication stores | 3j |

---

## ✅ CHECKLIST PRÉ-DÉVELOPPEMENT MOBILE

### **Avant de Commencer**
- [ ] Backend déployé et accessible
- [ ] Firebase project créé
- [ ] FCM configuré (iOS + Android)
- [ ] Certificats iOS (push + signing)
- [ ] Keystore Android
- [ ] Comptes stores (Apple + Google)
- [ ] Web Admin fonctionnel (données test)

### **Environnement Flutter**
- [ ] Flutter 3.16+ installé
- [ ] Android Studio / Xcode configurés
- [ ] Émulateurs disponibles
- [ ] Devices physiques pour tests

---

*Document généré le 13 décembre 2025*
