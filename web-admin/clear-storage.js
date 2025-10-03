// Script pour nettoyer le localStorage et forcer l'utilisation d'ADMIN_ECOLE
console.log('🧹 Nettoyage du localStorage...');

// Supprimer toutes les données d'authentification
localStorage.removeItem('eduempower_access_token');
localStorage.removeItem('eduempower_refresh_token');
localStorage.removeItem('eduempower_user');

// Supprimer autres données potentielles
localStorage.clear();

console.log('✅ localStorage nettoyé');
console.log('🔄 Rechargement de la page...');

// Recharger la page
window.location.reload();
