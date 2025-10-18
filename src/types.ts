export type Patient = {
  patient_id: string;
  name: string;
  age: string;
  gender: string;
  blood_pressure: string | undefined;
  temperature: string;
  visit_date: string;
  diagnosis: string;
  medications: string;
};

type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
};

type Metadata = {
  timestamp: string; // ISO timestamp
  version: string;
  requestId?: string;
};

export type PatientsResponse1 = {
  data: Patient[];
  pagination: Pagination;
  metadata: Metadata;
};

export type PatientsResponse2 = {
  patients: Patient[];
  count: number;
  total_records: number;
  current_page: number;
  per_page: number;
};

export type ApiResponse = PatientsResponse1 | PatientsResponse2;

export type PatientFlags = {
  high_risk_patients: string[];
  fever_patients: string[];
  data_quality_issues: string[];
};

export type CategoryBreakdown = {
  score: number;
  max: number;
  correct: number;
  submitted: number;
  matches: number;
};

export type Breakdown = {
  high_risk: CategoryBreakdown;
  fever: CategoryBreakdown;
  data_quality: CategoryBreakdown;
};

export type Feedback = {
  strengths: string[];
  issues: string[];
};

export type Results = {
  score: number;
  percentage: number;
  status: string;
  breakdown: Breakdown;
  feedback: Feedback;
  attempt_number: number;
  remaining_attempts: number;
  is_personal_best: boolean;
  can_resubmit: boolean;
};

export type SubmissionResponse = {
  success: boolean;
  message: string;
  results: Results;
};
