import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  User, 
  Lock, 
  ArrowRight, 
  AlertCircle, 
  Eye, 
  EyeOff,
  Check
} from 'lucide-react';
import { clsx } from 'clsx';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated, user, error: authError, clearError, loading: authLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Redirection si déjà connecté
  useEffect(() => {
    if (isAuthenticated && user) {
      const from = (location.state as { from?: { pathname: string } })?.from?.pathname;
      const redirectPath = from || (user.role === 12 ? '/superadmin/dashboard/global' : '/admin-ecole/dashboard');
      navigate(redirectPath, { replace: true });
    }
  }, [isAuthenticated, user, navigate, location]);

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
    } catch (err: unknown) {
      const axiosErr = err as { response?: { status?: number; headers?: Record<string, string>; data?: { detail?: string } } };
      if (axiosErr?.response?.status === 429) {
        const retryAfter = axiosErr.response.headers?.['retry-after'];
        const minutes = retryAfter ? Math.ceil(Number(retryAfter) / 60) : 5;
        setError(`Trop de tentatives de connexion. Veuillez réessayer dans ${minutes} minute(s).`);
      } else {
        setError(err instanceof Error ? err.message : 'Erreur de connexion. Veuillez réessayer.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Primary blue color
  const primaryBlue = '#0091ff';

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: '#cfcfcf' }}>
      {/* Compact Square Login Card */}
      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-[0_25px_60px_-15px_rgba(0,100,180,0.2)] p-8 md:p-10 border border-slate-100">
          
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-slate-800 mb-2" style={{ fontFamily: 'Georgia, serif' }}>
              Se connecter
            </h1>
            <p className="text-slate-500 text-base">
              Accédez à votre espace Taasisi
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email/Username Field */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block">
                Identifiant
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <User className="w-5 h-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-slate-100 rounded-xl text-slate-800 text-base placeholder-slate-400 transition-all outline-none font-medium"
                  style={{ 
                    '--focus-color': primaryBlue 
                  } as React.CSSProperties}
                  onFocus={(e) => {
                    e.target.style.borderColor = primaryBlue;
                    e.target.style.backgroundColor = 'white';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#f1f5f9';
                    e.target.style.backgroundColor = '#f8fafc';
                  }}
                  placeholder="Email ou utilisateur"
                  required
                  disabled={loading || authLoading}
                  autoComplete="username"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block">
                Mot de passe
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <Lock className="w-5 h-5 text-slate-400" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-12 py-3.5 bg-slate-50 border-2 border-slate-100 rounded-xl text-slate-800 text-base placeholder-slate-400 transition-all outline-none font-medium"
                  onFocus={(e) => {
                    e.target.style.borderColor = primaryBlue;
                    e.target.style.backgroundColor = 'white';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#f1f5f9';
                    e.target.style.backgroundColor = '#f8fafc';
                  }}
                  placeholder="••••••••"
                  required
                  disabled={loading || authLoading}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors p-1"
                  style={{ color: primaryBlue }}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label 
                className="flex items-center gap-2 cursor-pointer group select-none"
                onClick={() => setRememberMe(!rememberMe)}
              >
                <div 
                  className="w-5 h-5 rounded-md border-2 transition-all flex items-center justify-center"
                  style={{ 
                    backgroundColor: rememberMe ? primaryBlue : 'transparent',
                    borderColor: rememberMe ? primaryBlue : '#cbd5e1'
                  }}
                >
                  {rememberMe && <Check className="w-3 h-3 text-white" />}
                </div>
                <span className="text-sm font-medium text-slate-600">
                  Se souvenir de moi
                </span>
              </label>
              <a 
                href="#" 
                className="text-sm font-semibold hover:underline transition-colors"
                style={{ color: primaryBlue }}
              >
                Mot de passe oublié?
              </a>
            </div>

            {/* Error Display */}
            {error && (
              <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700 font-medium">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p>{error}</p>
              </div>
            )}

            {/* Submit Button - Always visible with primary blue */}
            <button
              type="submit"
              disabled={loading || authLoading}
              aria-label="Connexion"
              className={clsx(
                "w-full py-4 px-6 rounded-xl font-bold text-base text-white transition-all duration-300 flex items-center justify-center gap-2 mt-4 shadow-lg hover:shadow-xl active:scale-[0.98]",
                (loading || authLoading) && "opacity-70 cursor-wait"
              )}
              style={{ 
                backgroundColor: primaryBlue,
                boxShadow: `0 10px 30px -5px ${primaryBlue}40`
              }}
            >
              {loading || authLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Connexion</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 pt-5 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400 font-medium">
              © 2026 Taasisi • Excellence Éducative
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
