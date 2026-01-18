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

export { default as SuspendReactivateModal } from './SuspendReactivateModal';

// =============================================================================
// IMPERSONATION (Log-in As)
// =============================================================================

export { default as ImpersonationBanner } from './ImpersonationBanner';
export { default as ImpersonationPanel } from './ImpersonationPanel';

// =============================================================================
// FORM COMPONENTS
// =============================================================================

export { default as ProvinceSelect } from './ProvinceSelect';
export { default as PackSelect } from './PackSelect';
export { default as PhoneInputRDC } from './PhoneInputRDC';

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
