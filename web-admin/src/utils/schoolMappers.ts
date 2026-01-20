/**
 * School Mappers
 * 
 * Utility functions to map between backend (French) and frontend (English) schemas.
 * Backend uses: nom, code, adresse, ville, province, telephone, email, est_active, cree_le, modifie_le
 * Frontend uses: name, code, address, city, province, phone, email, status, createdAt, updatedAt
 */

// ============================================================================
// Types
// ============================================================================

/** Backend Ecole response schema (French fields) */
export interface BackendEcole {
  id: number;
  uuid: string;
  nom: string;
  code: string;
  type: 'generale' | 'technique' | 'professionnelle' | 'mixte';
  adresse?: string | null;
  ville: string;
  province: string;
  telephone?: string | null;
  email?: string | null;
  est_active: boolean;
  cree_le: string;
  modifie_le: string;
}

/** Backend Ecole create/update schema */
export interface BackendEcoleCreate {
  nom: string;
  code: string;
  type?: 'generale' | 'technique' | 'professionnelle' | 'mixte';
  adresse?: string;
  ville: string;
  province: string;
  telephone?: string;
  email?: string;
}

/** Frontend School interface (English fields) */
export interface FrontendSchool {
  id: string;
  name: string;
  code: string;
  type: 'primaire' | 'secondaire' | 'technique' | 'universitaire';
  address: string;
  city: string;
  province: string;
  phone: string;
  email: string;
  status: 'active' | 'inactive' | 'pending';
  totalStudents: number;
  totalTeachers: number;
  totalStaff: number;
  createdAt: string;
  lastActivity: string;
  director: {
    name: string;
    email: string;
    phone: string;
  };
}

/** Frontend form data for create/edit */
export interface SchoolFormData {
  name: string;
  code: string;
  type: 'primaire' | 'secondaire' | 'superieur' | 'maternelle';
  address: string;
  city: string;
  province: string;
  postalCode?: string;
  phone: string;
  email: string;
  website?: string;
  description?: string;
  director: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  capacity: {
    maxStudents: number;
    maxTeachers: number;
    classrooms: number;
  };
}

// ============================================================================
// Mapping Functions
// ============================================================================

/**
 * Maps backend school type to frontend type
 */
function mapSchoolType(backendType: BackendEcole['type']): FrontendSchool['type'] {
  const typeMap: Record<BackendEcole['type'], FrontendSchool['type']> = {
    'generale': 'secondaire',
    'technique': 'technique',
    'professionnelle': 'technique',
    'mixte': 'secondaire',
  };
  return typeMap[backendType] || 'secondaire';
}

/**
 * Maps frontend school type to backend type
 */
function mapSchoolTypeReverse(frontendType: SchoolFormData['type']): BackendEcole['type'] {
  const typeMap: Record<SchoolFormData['type'], BackendEcole['type']> = {
    'primaire': 'generale',
    'secondaire': 'generale',
    'superieur': 'generale',
    'maternelle': 'generale',
  };
  return typeMap[frontendType] || 'generale';
}

/**
 * Maps backend Ecole (French) to frontend School (English)
 */
export function mapBackendToFrontend(ecole: BackendEcole): FrontendSchool {
  return {
    id: String(ecole.id),
    name: ecole.nom,
    code: ecole.code,
    type: mapSchoolType(ecole.type),
    address: ecole.adresse || '',
    city: ecole.ville,
    province: ecole.province,
    phone: ecole.telephone || '',
    email: ecole.email || '',
    status: ecole.est_active ? 'active' : 'inactive',
    createdAt: ecole.cree_le,
    lastActivity: ecole.modifie_le,
    // These fields are not available from basic backend response
    // They would come from separate stats endpoints
    totalStudents: 0,
    totalTeachers: 0,
    totalStaff: 0,
    director: {
      name: '',
      email: '',
      phone: '',
    },
  };
}

/**
 * Maps frontend form data to backend create schema
 */
export function mapFrontendToBackend(school: SchoolFormData): BackendEcoleCreate {
  return {
    nom: school.name,
    code: school.code,
    type: mapSchoolTypeReverse(school.type),
    adresse: school.address,
    ville: school.city,
    province: school.province,
    telephone: school.phone,
    email: school.email,
  };
}

/**
 * Maps partial frontend update data to backend update schema
 */
export function mapUpdateToBackend(data: Partial<SchoolFormData>): Partial<BackendEcoleCreate> & { est_active?: boolean } {
  const result: Partial<BackendEcoleCreate> & { est_active?: boolean } = {};
  
  if (data.name !== undefined) result.nom = data.name;
  if (data.code !== undefined) result.code = data.code;
  if (data.type !== undefined) result.type = mapSchoolTypeReverse(data.type);
  if (data.address !== undefined) result.adresse = data.address;
  if (data.city !== undefined) result.ville = data.city;
  if (data.province !== undefined) result.province = data.province;
  if (data.phone !== undefined) result.telephone = data.phone;
  if (data.email !== undefined) result.email = data.email;
  
  return result;
}
