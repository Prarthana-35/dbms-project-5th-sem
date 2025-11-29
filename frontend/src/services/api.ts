import axios from 'axios';
import type {
  Patient,
  BrainScan,
  Segmentation,
  BrainRegion,
  SimilarityScore,
  CaseStudy,
  CompletePatientData,
  DatabaseStats,
} from '../types';

const API_BASE_URL = (import.meta.env as { VITE_API_URL?: string }).VITE_API_URL || 'http://localhost:5000/api';
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const patientAPI = {
  getAll: async (filters?: {
    diagnosis?: string;
    minAge?: number;
    maxAge?: number;
    gender?: string;
    tumorType?: string;
  }) => {
    const response = await api.get<Patient[]>('/patients', { params: filters });
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get<Patient>(`/patients/${id}`);
    return response.data;
  },

  create: async (patient: Omit<Patient, 'id' | 'created_at'>) => {
    const response = await api.post('/patients', patient);
    return response.data;
  },

  update: async (id: string, patient: Partial<Patient>) => {
    const response = await api.put(`/patients/${id}`, patient);
    return response.data;
  },

  delete: async (id: string) => {
    const response = await api.delete(`/patients/${id}`);
    return response.data;
  },

  getComplete: async (id: string) => {
    const response = await api.get<CompletePatientData>(`/patients/${id}/complete`);
    return response.data;
  },

  getSimilar: async (id: string, limit: number = 5, similarityType: string = 'both') => {
    const response = await api.get<SimilarityScore[]>(`/patients/${id}/similar`, {
      params: { limit, similarity_type: similarityType },
    });
    return response.data;
  },
};

export const scanAPI = {
  getByPatientId: async (patientId: string) => {
    const response = await api.get<BrainScan[]>(`/patients/${patientId}/scans`);
    return response.data;
  },

  getById: async (scanId: number) => {
    const response = await api.get<BrainScan>(`/scans/${scanId}`);
    return response.data;
  },

  getComplete: async (scanId: number) => {
    const response = await api.get<BrainScan & { segmentations: Segmentation[] }>(`/scans/${scanId}/complete`);
    return response.data;
  },

  upload: async (patientId: string, formData: FormData) => {
    const response = await api.post(`/patients/${patientId}/scans`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

export const segmentationAPI = {
  getByScanId: async (scanId: number) => {
    const response = await api.get<Segmentation[]>(`/scans/${scanId}/segmentations`);
    return response.data;
  },

  create: async (scanId: number, data: Omit<Segmentation, 'id' | 'created_at' | 'scan_id'>) => {
    const response = await api.post(`/scans/${scanId}/segmentations`, data);
    return response.data;
  },

  getRegions: async (segmentationId: number) => {
    const response = await api.get<BrainRegion[]>(`/segmentations/${segmentationId}/regions`);
    return response.data;
  },

  getComplete: async (segmentationId: number) => {
    const response = await api.get<Segmentation & { regions: BrainRegion[] }>(`/segmentations/${segmentationId}/complete`);
    return response.data;
  },

  createRegion: async (segmentationId: number, region: Omit<BrainRegion, 'id' | 'segmentation_id'>) => {
    const response = await api.post(`/segmentations/${segmentationId}/regions`, region);
    return response.data;
  },
};

export const similarityAPI = {
  calculate: async (data: {
    patient_a_id: string;
    patient_b_id: string;
    similarity_type: string;
    overall_similarity: number;
    structural_similarity?: number;
    tumor_similarity?: number;
    region_similarities_json?: string;
  }) => {
    const response = await api.post('/similarity/calculate', data);
    return response.data;
  },
};

export const caseStudyAPI = {
  getAll: async () => {
    const response = await api.get<CaseStudy[]>('/case-studies');
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get<CaseStudy>(`/case-studies/${id}`);
    return response.data;
  },
};

export const statsAPI = {
  getAll: async () => {
    const response = await api.get<DatabaseStats>('/stats');
    return response.data;
  },
};

export const healthCheck = async () => {
  const response = await api.get('/health');
  return response.data;
};

export default api;