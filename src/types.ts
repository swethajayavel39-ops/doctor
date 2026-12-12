export type HealthStatus = 
  | 'Healthy' 
  | 'Attention Needed' 
  | 'Diseased' 
  | 'Pest Infestation' 
  | 'Nutrient Deficiency';

export type SeverityLevel = 'None' | 'Low' | 'Medium' | 'High';

export interface PlantCareDetails {
  sunlight: string;
  watering: string;
  soil: string;
  humidity: string;
  temperature: string;
  fertilizer: string;
}

export interface DiagnosisResult {
  id: string;
  createdAt: string;
  imageUrl?: string;
  isPlant: boolean;
  plantName: string;
  scientificName: string;
  healthStatus: HealthStatus;
  diseaseName: string;
  severity: SeverityLevel;
  confidenceScore: number; // e.g. 94%
  summary: string;
  symptoms: string[];
  causes: string[];
  treatments: string[];
  naturalRemedies: string[];
  preventionTips: string[];
  careGuide: PlantCareDetails;
}

export interface HistoryItem {
  id: string;
  createdAt: string;
  imageUrl: string;
  plantName: string;
  scientificName: string;
  healthStatus: HealthStatus;
  diseaseName: string;
  severity: SeverityLevel;
  summary: string;
  fullDiagnosis: DiagnosisResult;
}

export interface PlantCareGuideItem {
  id: string;
  name: string;
  botanicalName: string;
  category: 'Indoor' | 'Outdoor' | 'Succulents' | 'Vegetables' | 'Flowering';
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
  description: string;
  photoUrl: string;
  light: string;
  water: string;
  humidity: string;
  soil: string;
  temperature: string;
  commonProblems: { problem: string; solution: string }[];
  proTips: string[];
}

export interface SamplePlant {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  imageUrl: string;
  description: string;
}
