import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInWithPhoneNumber,
  RecaptchaVerifier,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import type { ConfirmationResult, User } from 'firebase/auth';

// Configuration Firebase - À remplacer par vos vraies clés
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "demo-api-key",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "eduempower-demo.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "eduempower-demo",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "eduempower-demo.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "123456789",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:123456789:web:abcdef"
};

// Initialiser Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Types pour l'authentification
export interface AuthUser {
  uid: string;
  phoneNumber: string | null;
  token: string;
}

export interface OTPResult {
  success: boolean;
  confirmationResult?: ConfirmationResult;
  error?: string;
}

export interface VerifyOTPResult {
  success: boolean;
  user?: AuthUser;
  error?: string;
}

class FirebaseAuthService {
  private recaptchaVerifier: RecaptchaVerifier | null = null;

  /**
   * Initialise le reCAPTCHA pour la vérification SMS
   */
  initRecaptcha(containerId: string = 'recaptcha-container'): void {
    if (!this.recaptchaVerifier) {
      this.recaptchaVerifier = new RecaptchaVerifier(auth, containerId, {
        size: 'invisible',
        callback: () => {
          console.log('reCAPTCHA résolu');
        },
        'expired-callback': () => {
          console.log('reCAPTCHA expiré');
          this.recaptchaVerifier = null;
        }
      });
    }
  }

  /**
   * Envoie un code OTP au numéro de téléphone
   */
  async sendOTP(phoneNumber: string): Promise<OTPResult> {
    try {
      if (!this.recaptchaVerifier) {
        this.initRecaptcha();
      }

      // Format du numéro pour la RDC: +243XXXXXXXXX
      const formattedPhone = phoneNumber.startsWith('+') 
        ? phoneNumber 
        : `+243${phoneNumber.replace(/^0/, '')}`;

      const confirmationResult = await signInWithPhoneNumber(
        auth, 
        formattedPhone, 
        this.recaptchaVerifier!
      );

      return {
        success: true,
        confirmationResult
      };
    } catch (error: any) {
      console.error('Erreur envoi OTP:', error);
      
      // Reset reCAPTCHA en cas d'erreur
      if (this.recaptchaVerifier) {
        this.recaptchaVerifier.clear();
        this.recaptchaVerifier = null;
      }

      return {
        success: false,
        error: this.getErrorMessage(error.code)
      };
    }
  }

  /**
   * Vérifie le code OTP et connecte l'utilisateur
   */
  async verifyOTP(confirmationResult: ConfirmationResult, code: string): Promise<VerifyOTPResult> {
    try {
      const result = await confirmationResult.confirm(code);
      const token = await result.user.getIdToken();

      const authUser: AuthUser = {
        uid: result.user.uid,
        phoneNumber: result.user.phoneNumber,
        token
      };

      return {
        success: true,
        user: authUser
      };
    } catch (error: any) {
      console.error('Erreur vérification OTP:', error);
      return {
        success: false,
        error: this.getErrorMessage(error.code)
      };
    }
  }

  /**
   * Déconnecte l'utilisateur
   */
  async signOut(): Promise<void> {
    try {
      await signOut(auth);
      if (this.recaptchaVerifier) {
        this.recaptchaVerifier.clear();
        this.recaptchaVerifier = null;
      }
    } catch (error) {
      console.error('Erreur déconnexion:', error);
      throw error;
    }
  }

  /**
   * Écoute les changements d'état d'authentification
   */
  onAuthStateChanged(callback: (user: User | null) => void): () => void {
    return onAuthStateChanged(auth, callback);
  }

  /**
   * Obtient le token ID de l'utilisateur actuel
   */
  async getCurrentUserToken(): Promise<string | null> {
    const user = auth.currentUser;
    if (user) {
      return await user.getIdToken();
    }
    return null;
  }

  /**
   * Traduit les codes d'erreur Firebase en messages français
   */
  private getErrorMessage(errorCode: string): string {
    const errorMessages: Record<string, string> = {
      'auth/invalid-phone-number': 'Numéro de téléphone invalide',
      'auth/missing-phone-number': 'Numéro de téléphone requis',
      'auth/quota-exceeded': 'Quota SMS dépassé, réessayez plus tard',
      'auth/user-disabled': 'Compte utilisateur désactivé',
      'auth/invalid-verification-code': 'Code de vérification invalide',
      'auth/invalid-verification-id': 'ID de vérification invalide',
      'auth/code-expired': 'Code de vérification expiré',
      'auth/too-many-requests': 'Trop de tentatives, réessayez plus tard',
      'auth/network-request-failed': 'Erreur réseau, vérifiez votre connexion'
    };

    return errorMessages[errorCode] || 'Une erreur inattendue s\'est produite';
  }
}

// Instance singleton
export const firebaseAuth = new FirebaseAuthService();
export { auth };
