import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getDashboardForRole } from '../utils/roleRedirection';
import { Mail, Lock, LogIn, AlertCircle, Users, Crown, GraduationCap, School } from 'lucide-react';
import type { UserRoleType } from '../types/auth';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, quickLogin, user, isAuthenticated, error: authError, clearError } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Rediriger si déjà connecté (DÉSACTIVÉ TEMPORAIREMENT POUR DEBUG)
  // useEffect(() => {
  //   if (isAuthenticated && user) {
  //     const from = (location.state as { from?: { pathname: string } })?.from?.pathname || getDashboardForRole(user.role);
  //     console.log('✅ Déjà connecté, redirection vers:', from);
  //     navigate(from, { replace: true });
  //   }
  // }, [isAuthenticated, user, navigate, location]);

  // Afficher les erreurs du contexte auth
  useEffect(() => {
    if (authError) {
      setError(authError);
    }
  }, [authError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    clearError();
    setLoading(true);

    try {
      await login(email, password);
      
      // La redirection se fera automatiquement via useEffect
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de connexion');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async (role: UserRoleType) => {
    setError(null);
    clearError();
    setLoading(true);

    try {
      await quickLogin(role);
      
      // La redirection se fera automatiquement via useEffect
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de connexion rapide');
    } finally {
      setLoading(false);
    }
  };

  // Comptes de test disponibles
  const testAccounts = [
    { 
      role: 12 as UserRoleType, 
      name: 'SuperAdmin', 
      icon: Crown, 
      color: 'purple',
      email: 'superadmin@eduempower.com' 
    },
    { 
      role: 11 as UserRoleType, 
      name: 'Admin École', 
      icon: School, 
      color: 'blue',
      email: 'admin@ecole.com' 
    },
    { 
      role: 10 as UserRoleType, 
      name: 'Directeur', 
      icon: Users, 
      color: 'green',
      email: 'directeur@ecole.com' 
    },
    { 
      role: 3 as UserRoleType, 
      name: 'Enseignant', 
      icon: GraduationCap, 
      color: 'orange',
      email: 'enseignant@ecole.com' 
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8">
        {/* Panneau de gauche - Formulaire de connexion */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          <div className="mb-8">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                <School className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
              Bienvenue sur EduEmpower
            </h1>
            <p className="text-center text-gray-600">
              Connectez-vous pour accéder à votre espace
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Adresse email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="votre.email@exemple.com"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="••••••••"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* Erreur */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-800">{error}</p>
              </div>
            )}

            {/* Bouton de connexion */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Connexion en cours...
                </>
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  Se connecter
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <a href="#" className="text-sm text-blue-600 hover:text-blue-700 hover:underline">
              Mot de passe oublié ?
            </a>
          </div>
        </div>

        {/* Panneau de droite - Connexion rapide pour tests */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              🧪 Mode Test
            </h2>
            <p className="text-gray-600">
              Connexion rapide pour tester les différents rôles
            </p>
          </div>

          <div className="space-y-4">
            {testAccounts.map((account) => {
              const Icon = account.icon;
              const colorClasses = {
                purple: 'from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700',
                blue: 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
                green: 'from-green-500 to-green-600 hover:from-green-600 hover:to-green-700',
                orange: 'from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700',
              }[account.color];

              return (
                <button
                  key={account.role}
                  onClick={() => handleQuickLogin(account.role)}
                  disabled={loading}
                  className={`w-full bg-gradient-to-r ${colorClasses} text-white py-4 px-6 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-4 group`}
                >
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center group-hover:bg-white/30 transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold">{account.name}</div>
                    <div className="text-sm opacity-90">{account.email}</div>
                  </div>
                  <LogIn className="w-5 h-5 opacity-75 group-hover:opacity-100 transition-opacity" />
                </button>
              );
            })}
          </div>

          <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-900">
              <strong>ℹ️ Note:</strong> Ces comptes sont pour les tests uniquement. 
              Chaque rôle sera automatiquement redirigé vers son interface spécifique.
            </p>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              Hiérarchie des rôles testés:
            </h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                <span><strong>Niveau 12:</strong> SuperAdmin (accès global)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span><strong>Niveau 11:</strong> Admin École (gestion école)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span><strong>Niveau 10:</strong> Directeur (supervision)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                <span><strong>Niveau 3:</strong> Enseignant (pédagogie)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
