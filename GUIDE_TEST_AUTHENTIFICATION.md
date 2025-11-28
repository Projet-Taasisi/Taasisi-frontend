# 🧪 GUIDE DE TEST - AUTHENTIFICATION PAR RÔLE

**Date:** 25 octobre 2025  
**Objectif:** Tester le système d'authentification et les redirections par rôle

---

## 🚀 LANCEMENT DE L'APPLICATION

### **1. Démarrer le serveur de développement**

```bash
cd c:/Users/VMT/Projet_Taasisi/Ecole/frontend/web-admin
npm run dev
```

L'application sera accessible sur: **http://localhost:5173**

---

## 🎯 TESTS À EFFECTUER

### **TEST 1: Accès Page de Login**

**Action:**
1. Ouvrir le navigateur: `http://localhost:5173`
2. Vous devriez être **automatiquement redirigé** vers `/login`

**Résultat attendu:**
✅ Page de login moderne s'affiche
✅ 2 panneaux: Formulaire à gauche, Connexion rapide à droite
✅ 4 boutons de test visibles (SuperAdmin, Admin École, Directeur, Enseignant)

---

### **TEST 2: Connexion SuperAdmin (Niveau 12)**

**Action:**
1. Sur la page de login
2. Cliquer sur le bouton **violet "SuperAdmin"**

**Console logs attendus:**
```
🎯 Redirection automatique vers dashboard de 12: /superadmin/dashboard/global
✅ Déjà connecté, redirection vers: /superadmin/dashboard/global
```

**Résultat attendu:**
✅ Redirection vers `/superadmin/dashboard/global`
✅ Interface SuperAdmin s'affiche avec sidebar violette
✅ Texte "Dashboard Global" visible
✅ Navigation SuperAdmin accessible

**Vérifications supplémentaires:**
- Essayer d'accéder à `/admin-ecole/dashboard` → ✅ Devrait fonctionner (SuperAdmin peut tout voir)
- Essayer d'accéder à `/directeur/dashboard` → ✅ Devrait fonctionner
- SuperAdmin a **accès total** à toutes les interfaces

---

### **TEST 3: Connexion Admin École (Niveau 11)**

**Action:**
1. Déconnectez-vous (bouton dans le header)
2. Retour à `/login`
3. Cliquer sur le bouton **bleu "Admin École"**

**Console logs attendus:**
```
🎯 Redirection automatique vers dashboard de 11: /admin-ecole/dashboard
✅ Déjà connecté, redirection vers: /admin-ecole/dashboard
```

**Résultat attendu:**
✅ Redirection vers `/admin-ecole/dashboard`
✅ Interface Admin École s'affiche avec sidebar bleue
✅ Menu Admin École visible (Élèves, Enseignants, Classes, etc.)

**Vérifications supplémentaires:**
- Essayer d'accéder à `/superadmin/dashboard/global` → ❌ **Devrait être BLOQUÉ**
- Console devrait afficher: `⚠️ Accès refusé: 11 essaie d'accéder à /superadmin/dashboard/global`
- Redirection automatique vers `/admin-ecole/dashboard`

---

### **TEST 4: Connexion Directeur (Niveau 10)**

**Action:**
1. Déconnectez-vous
2. Retour à `/login`
3. Cliquer sur le bouton **vert "Directeur"**

**Résultat attendu:**
⚠️ **Interface pas encore créée** - Vous verrez une erreur 404 ou redirection

**Comportement temporaire:**
- Soit message "Page en construction"
- Soit redirection vers login
- **C'est normal** - Cette interface sera créée dans votre plan collaboratif

---

### **TEST 5: Protection des Routes**

**Action après connexion Admin École:**
1. Dans la barre d'adresse, taper manuellement: `http://localhost:5173/superadmin/dashboard/global`
2. Appuyer sur Entrée

**Console logs attendus:**
```
🚫 ProtectedRoute: Utilisateur non authentifié
OU
⚠️ Accès refusé: 11 essaie d'accéder à /superadmin/dashboard/global
```

**Résultat attendu:**
✅ **ACCÈS BLOQUÉ**
✅ Redirection automatique vers `/admin-ecole/dashboard`
✅ Message dans la console confirmant le blocage

---

### **TEST 6: Redirection Après Déconnexion**

**Action:**
1. Connecté en tant qu'Admin École
2. Cliquer sur "Déconnexion" dans le header

**Résultat attendu:**
✅ Redirection automatique vers `/login`
✅ Tokens supprimés du localStorage
✅ Console log: `🚫 Utilisateur non authentifié`

---

### **TEST 7: Connexion avec Formulaire Email/Password**

**Action:**
1. Sur la page de login (panneau de gauche)
2. Entrer:
   - Email: `admin@ecole.com`
   - Password: `password`
3. Cliquer sur "Se connecter"

**Résultat attendu:**
✅ Connexion réussie
✅ Redirection vers `/admin-ecole/dashboard`
✅ Interface Admin École s'affiche

**Note:** Si le backend n'est pas démarré, cela utilisera les mocks

---

### **TEST 8: Persistance de Session (Refresh)**

**Action:**
1. Connecté en tant qu'Admin École
2. Sur `/admin-ecole/dashboard`
3. **Rafraîchir la page** (F5 ou Ctrl+R)

**Résultat attendu:**
✅ **Reste connecté**
✅ Pas de redirection vers `/login`
✅ Dashboard Admin École se recharge
✅ Console log: `✅ Déjà connecté`

---

## 🔍 VÉRIFICATIONS DANS LA CONSOLE NAVIGATEUR

### **Ouvrir les DevTools**
- Chrome/Edge: F12
- Firefox: F12

### **Onglet Console - Messages attendus**

**Au chargement:**
```
🚀 ProtectedRoute: Authentification désactivée pour le développement
```

**Après connexion SuperAdmin:**
```
🎯 Redirection automatique vers dashboard de 12: /superadmin/dashboard/global
✅ ProtectedRoute: Accès autorisé
```

**Tentative d'accès non autorisé:**
```
⚠️ ProtectedRoute: Rôle insuffisant. Requis: 12, Actuel: 11
⚠️ Accès refusé: 11 essaie d'accéder à /superadmin/dashboard/global
```

### **Onglet Application (ou Storage) - localStorage**

Vérifier la présence de:
```
eduempower_access_token: "mock_token_12_..."
eduempower_refresh_token: "refresh_mock_token_..."
eduempower_user: "{...}" (objet JSON avec role, email, etc.)
```

---

## 📊 TABLEAU RÉCAPITULATIF DES TESTS

| Test | Rôle | URL Cible | Accès | Statut |
|------|------|-----------|-------|--------|
| 1 | - | `/` | Public | ✅ Redirect `/login` |
| 2 | SuperAdmin (12) | `/superadmin/dashboard/global` | Autorisé | ✅ À tester |
| 3 | SuperAdmin (12) | `/admin-ecole/dashboard` | Autorisé | ✅ À tester |
| 4 | Admin École (11) | `/admin-ecole/dashboard` | Autorisé | ✅ À tester |
| 5 | Admin École (11) | `/superadmin/*` | **BLOQUÉ** | ✅ À tester |
| 6 | Directeur (10) | `/directeur/dashboard` | Pas encore créé | ⚠️ 404 |
| 7 | Déconnecté | `/admin-ecole/*` | **BLOQUÉ** | ✅ À tester |

---

## ❌ PROBLÈMES POSSIBLES ET SOLUTIONS

### **Problème 1: "Cannot find module RoleBasedNavigator"**

**Solution:**
```bash
# Vérifier que le fichier existe
ls src/components/auth/RoleBasedNavigator.tsx

# Si manquant, il a été créé précédemment
# Redémarrer le serveur
npm run dev
```

### **Problème 2: "Cannot find module roleRedirection"**

**Solution:**
```bash
# Vérifier que le fichier existe
ls src/utils/roleRedirection.ts

# Si manquant, le créer (voir ANALYSE_AUTHENTIFICATION_PAR_ROLE.md)
```

### **Problème 3: Boucle de redirection infinie**

**Symptôme:** L'application continue de se recharger

**Solution:**
1. Ouvrir la console
2. Vérifier les logs de redirection
3. Vérifier `localStorage.eduempower_user` existe
4. Si problème persiste, supprimer le localStorage:
```javascript
// Dans la console navigateur:
localStorage.clear();
location.reload();
```

### **Problème 4: Page blanche après connexion**

**Solution:**
1. Ouvrir la console (F12)
2. Chercher les erreurs en rouge
3. Vérifier que `ProtectedRoute` est bien corrigé
4. Vérifier que le rôle de l'utilisateur est valide (1-12)

### **Problème 5: Interface Directeur/Enseignant/Parent n'existe pas**

**C'est normal !** Ces interfaces seront créées selon votre `REPARTITION_TACHES_DETAILLEE.md`

**Action temporaire:**
- Ces rôles seront redirigés vers `/login` ou erreur 404
- À implémenter dans les prochains sprints

---

## ✅ CRITÈRES DE SUCCÈS

### **Test RÉUSSI si:**
- [x] Page de login s'affiche correctement
- [x] SuperAdmin peut se connecter et accéder à `/superadmin/*`
- [x] Admin École peut se connecter et accéder à `/admin-ecole/*`
- [x] Admin École **NE PEUT PAS** accéder à `/superadmin/*`
- [x] Redirection automatique vers dashboard du rôle
- [x] Session persiste après refresh
- [x] Déconnexion fonctionne
- [x] Protection des routes active

### **Test ÉCHOUÉ si:**
- [ ] Admin École peut accéder à `/superadmin/*`
- [ ] Pas de redirection après connexion
- [ ] Erreur console permanente
- [ ] Boucle de redirection infinie
- [ ] Session perdue après refresh

---

## 📸 CAPTURES ATTENDUES

### **1. Page de Login**
- Design moderne avec 2 panneaux
- Formulaire email/password à gauche
- 4 boutons de test à droite (violet, bleu, vert, orange)

### **2. Dashboard SuperAdmin**
- Header avec logo et profil
- Sidebar violette sur la gauche
- Contenu "Dashboard Global"
- Menu avec toutes les options (Écoles, Admins, Monitoring, etc.)

### **3. Dashboard Admin École**
- Header avec logo et profil
- Sidebar bleue sur la gauche
- Contenu "Dashboard Admin École"
- Menu avec options limitées (Élèves, Enseignants, Classes, etc.)

---

## 🎯 PROCHAINES ÉTAPES APRÈS TESTS

### **Si tous les tests passent ✅**
1. Créer les interfaces manquantes (Directeur, Enseignant, Parent, Élève)
2. Suivre le `REPARTITION_TACHES_DETAILLEE.md`
3. Implémenter les dashboards par rôle

### **Si des tests échouent ❌**
1. Noter les erreurs dans la console
2. Vérifier les fichiers créés (`RoleBasedNavigator`, `roleRedirection`, `ProtectedRoute`)
3. Lire `ANALYSE_AUTHENTIFICATION_PAR_ROLE.md` pour le debug
4. Corriger et re-tester

---

## 💡 CONSEILS DE TEST

1. **Toujours ouvrir la console** (F12) pour voir les logs
2. **Tester dans l'ordre** (du plus haut niveau au plus bas)
3. **Vider le cache** si comportement étrange (Ctrl+Shift+Del)
4. **Tester la persistance** en rafraîchissant la page
5. **Noter les comportements** inattendus

---

## 📞 AIDE SUPPLÉMENTAIRE

**Documentation complète:**
- `ANALYSE_AUTHENTIFICATION_PAR_ROLE.md` - Explication détaillée du système
- `README_FINALISATION.md` - Vue d'ensemble du projet

**En cas de problème:**
1. Vérifier la console navigateur
2. Vérifier la console terminal (npm run dev)
3. Relire ce guide
4. Consulter les fichiers de documentation

---

**Bon test ! 🚀**

*N'oubliez pas: SuperAdmin (12) peut tout voir, les autres rôles sont limités à leur interface.*

---

*Guide créé pour tester le système d'authentification par rôle*  
*Mise à jour: 25 octobre 2025*
