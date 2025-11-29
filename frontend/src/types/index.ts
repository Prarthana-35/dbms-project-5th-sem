export interface Patient {
  id: number;
  patient_id: string;
  name: string;
  age: number;
  gender: 'M' | 'F' | 'Other';
  diagnosis: string;
  tumor_type: string;
  tumor_grade: string;
  date_diagnosed: string;
  created_at: string;
}
export interface BrainScan {
  id: number;
  patient_id: string;
  scan_date: string;
  scan_filename: string;
  file_path: string;
  modality: string;
  quality_score: number;
  notes: string;
  created_at: string;
}
export interface Segmentation {
  id: number;
  scan_id: number;
  model_used: string;
  segmentation_filename: string;
  confidence_score: number;
  total_volume_cm3: number;
  processing_time_seconds: number;
  created_at: string;
  regions?: BrainRegion[];
}
export interface BrainRegion {
  id: number;
  segmentation_id: number;
  region_name: string;
  region_volume_cm3: number;
  region_color: string;
  coordinates_json: string;
  has_tumor: number;
  tumor_volume_cm3: number;
}
export interface SimilarityScore {
  patient_id: string;
  name: string;
  age: number;
  gender: string;
  diagnosis: string;
  tumor_type: string;
  tumor_grade: string;
  overall_similarity: number;
  structural_similarity: number;
  tumor_similarity: number;
  similarity_type: string;
}
export interface CaseStudy {
  id: number;
  title: string;
  description: string;
  reference_patient_id: string;
  similar_patients_json: string;
  findings: string;
  created_at: string;
  reference_patient_name?: string;
  diagnosis?: string;
}
export interface CompletePatientData {
  patient: Patient;
  scans: (BrainScan & { segmentations?: Segmentation[] })[];
}
export interface DiagnosisStats {
  diagnosis: string;
  count: number;
}
export interface TumorTypeStats {
  tumor_type: string;
  count: number;
}
export interface DatabaseStats {
  totalPatients: number;
  totalScans: number;
  totalSegmentations: number;
  diagnosisStats: DiagnosisStats[];
  tumorTypeStats: TumorTypeStats[];
}
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}
export interface SegmentationRequest {
  scan_id: number;
  model_name?: string;
}
export interface SimilarityCalculationRequest {
  patient_a_id: string;
  patient_b_id: string;
  similarity_type: 'structural' | 'tumor' | 'both';
}