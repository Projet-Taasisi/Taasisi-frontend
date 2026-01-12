import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios';

// Types pour l'API EduEmpower
export interface LoginRequest {
  phoneNumber: string;
  verificationCode: string;
}

export interface User {
  id: string;
  lastName: string;
  firstName: string;
  telephone: string;
  role: 'ADMINISTRATEUR' | 'ENSEIGNANT' | 'PARENT';
  schoolId: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface School {
  id: string;
  nom: string;
  adresse: string;
  telephone: string;
  email: string;
}

export interface Student {
  id: string;
  lastName: string;
  firstName: string;
  dateNaissance: string;
  classeId: string;
  schoolId: string;
}

export interface Attendance {
  id: string;
  studentId: string;
  date: string;
  present: boolean;
  justification?: string;
}

export interface AttendanceRequest {
  studentId: string;
  date: string;
  present: boolean;
  justification?: string;
}

// Configuration de l'API client
class ApiClient {
  private client: AxiosInstance;
  private useMockData: boolean;

  constructor() {
    // Utiliser les mocks si l'API n'est pas disponible
    this.useMockData = import.meta.env.VITE_USE_MOCK_DATA === 'true' || false;
    
    this.client = axios.create({
      baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Intercepteur pour ajouter le token d'authentification
    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem('auth_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      
      // Ajouter l'en-tête tenant pour multi-tenancy
      const schoolId = localStorage.getItem('school_id');
      if (schoolId) {
        config.headers['X-Tenant-Id'] = schoolId;
      }
      
      return config;
    });

    // Intercepteur pour gérer les erreurs d'authentification
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Token expiré ou invalide
          localStorage.removeItem('auth_token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Méthodes d'authentification
  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/auth/login', data);
    return response.data;
  }

  // Méthodes pour les écoles
  async getSchools(): Promise<School[]> {
    if (this.useMockData) {
      const { mockSchools, delay } = await import('./mockData');
      await delay(500);
      return mockSchools;
    }
    const response = await this.client.get<School[]>('/schools');
    return response.data;
  }

  // Méthodes pour les élèves
  async getStudents(): Promise<Student[]> {
    if (this.useMockData) {
      const { mockStudents, delay } = await import('./mockData');
      await delay(300);
      return mockStudents;
    }
    const response = await this.client.get<Student[]>('/students');
    return response.data;
  }

  async getStudentsByClass(classeId: string): Promise<Student[]> {
    if (this.useMockData) {
      const { mockStudents, delay } = await import('./mockData');
      await delay(300);
      return classeId ? mockStudents.filter(s => s.classeId === classeId) : mockStudents;
    }
    const response = await this.client.get<Student[]>(`/students?classeId=${classeId}`);
    return response.data;
  }

  // Méthodes pour les présences
  async getAttendance(date?: string): Promise<Attendance[]> {
    if (this.useMockData) {
      const { mockAttendance, generateMockAttendance, mockStudents, delay } = await import('./mockData');
      await delay(400);
      if (date) {
        const studentIds = mockStudents.map(s => s.id);
        return generateMockAttendance(date, studentIds);
      }
      return mockAttendance;
    }
    const params = date ? { date } : {};
    const response = await this.client.get<Attendance[]>('/attendance', { params });
    return response.data;
  }

  async createAttendance(data: AttendanceRequest): Promise<Attendance> {
    if (this.useMockData) {
      const { delay } = await import('./mockData');
      await delay(600);
      return {
        id: `att-${data.studentId}-${Date.now()}`,
        ...data
      };
    }
    const response = await this.client.post<Attendance>('/attendance', data);
    return response.data;
  }

  async updateAttendance(id: string, data: Partial<AttendanceRequest>): Promise<Attendance> {
    if (this.useMockData) {
      const { delay } = await import('./mockData');
      await delay(400);
      return {
        id,
        studentId: data.studentId || '',
        date: data.date || new Date().toISOString().split('T')[0],
        present: data.present || false,
        justification: data.justification
      };
    }
    const response = await this.client.put<Attendance>(`/attendance/${id}`, data);
    return response.data;
  }

  // Méthodes pour les classes
  async getClasses(): Promise<Array<{ id: string; className: string }>> {
    if (this.useMockData) {
      const { mockClasses, delay } = await import('./mockData');
      await delay(200);
      return mockClasses;
    }
    const response = await this.client.get<Array<{ id: string; className: string }>>('/classes');
    return response.data;
  }

  // Méthodes pour les statistiques du dashboard
  async getDashboardStats(): Promise<Record<string, unknown>> {
    if (this.useMockData) {
      const { mockDashboardStats, delay } = await import('./mockData');
      await delay(800);
      return mockDashboardStats;
    }
    const response = await this.client.get('/dashboard/stats');
    return response.data;
  }

  // Méthode générique pour les requêtes personnalisées
  async request<T>(config: AxiosRequestConfig): Promise<T> {
    const response = await this.client.request<T>(config);
    return response.data;
  }
}

// Instance singleton du client API
export const apiClient = new ApiClient();

