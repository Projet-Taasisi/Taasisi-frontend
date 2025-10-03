// Script de debug pour analyser le problème d'authentification
console.log('=== DEBUG AUTHENTIFICATION ===');

// 1. Vérifier le localStorage
console.log('1. Contenu du localStorage:');
console.log('Token:', localStorage.getItem('eduempower_access_token'));
console.log('Refresh Token:', localStorage.getItem('eduempower_refresh_token'));
console.log('User:', localStorage.getItem('eduempower_user'));

// 2. Tester AuthService.isAuthenticated()
try {
  // Simuler la logique d'AuthService.isAuthenticated()
  const token = localStorage.getItem('eduempower_access_token');
  const user = localStorage.getItem('eduempower_user');
  const isAuth = !!(token && user);
  console.log('2. AuthService.isAuthenticated() simulé:', isAuth);
} catch (error) {
  console.error('Erreur AuthService.isAuthenticated():', error);
}

// 3. Tester AuthService.getStoredUser()
try {
  const userStr = localStorage.getItem('eduempower_user');
  const storedUser = userStr ? JSON.parse(userStr) : null;
  console.log('3. AuthService.getStoredUser() simulé:', storedUser);
} catch (error) {
  console.error('Erreur AuthService.getStoredUser():', error);
}

// 4. Vérifier l'état du hook useAuth
console.log('4. État actuel du hook useAuth (à vérifier dans React DevTools)');

// 5. Nettoyer le localStorage pour test
console.log('5. Nettoyage du localStorage...');
localStorage.removeItem('eduempower_access_token');
localStorage.removeItem('eduempower_refresh_token');
localStorage.removeItem('eduempower_user');
console.log('localStorage nettoyé. Rechargez la page pour tester.');
