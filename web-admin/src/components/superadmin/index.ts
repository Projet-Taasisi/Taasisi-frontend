/**
 * 📦 INDEX - Export des composants SuperAdmin
 * 
 * Point d'entrée centralisé pour tous les composants du module SuperAdmin.
 * 
 * @author Taasisi Team
 */

// =============================================================================
// MODALS
// =============================================================================

export { SuspendReactivateModal } from './SuspendReactivateModal';
export { default as PromotionModal } from './PromotionModal';

// =============================================================================
// IMPERSONATION (Log-in As)
// =============================================================================

export { ImpersonationBanner } from './ImpersonationBanner';
export { ImpersonationPanel } from './ImpersonationPanel';

// =============================================================================
// FORM COMPONENTS
// =============================================================================

export { ProvinceSelect } from './ProvinceSelect';
export { PackSelect } from './PackSelect';
export { PhoneInputRDC } from './PhoneInputRDC';

// =============================================================================
// RE-EXPORTS TYPES
// =============================================================================

export type {
  Ecole,
  EcoleCreateInput,
  EcoleFilters,
  ProvinceRDC,
  PackAbonnement,
  StatutEcole,
  ImpersonationState,
  DashboardSuperAdmin,
} from '../../types/superadmin';

export {
  PROVINCES_RDC,
  PACKS_CONFIG,
  validatePhoneRDC,
  formatPhoneRDC,
  getStatutColor,
  getStatutLabel,
  getPackLabel,
} from '../../types/superadmin';
