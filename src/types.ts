export type DimensionId = 'finance' | 'commercial' | 'digitalisation';

export interface Dimension {
  id: DimensionId;
  name: string;
  tagline: string;
  description: string;
  iconName: string;
  color: {
    badge: string;
    text: string;
    border: string;
    bg: string;
    bar: string;
  };
}

export type QuestionType =
  | 'single_choice'
  | 'multiple_choice'
  | 'scale_1_5'
  | 'range_tier'
  | 'boolean';

export interface QuestionOption {
  id: string;
  label: string;
  description?: string;
  score: number; // 0 à 100 points normalisés pour cette réponse
  isHighlight?: boolean;
}

export interface Question {
  id: string;
  dimensionId: DimensionId;
  orderNumber: number;
  title: string;
  subtitle: string;
  contextNote: string;
  type: QuestionType;
  options?: QuestionOption[];
  scaleMinLabel?: string;
  scaleMaxLabel?: string;
}

export interface EnterpriseProfile {
  name: string;
  sector: string;
  location: string;
  yearsOfOperation: string;
  employeeCount: string;
}

export type ResponsesState = Record<string, string | string[] | number>;

export interface DimensionScoreResult {
  dimension: Dimension;
  score: number; // 0 - 100
  percentage: number;
  level: 'Critique' | 'Fragile' | 'En consolidation' | 'Robuste';
  summary: string;
}

export interface Recommendation {
  id: string;
  dimensionId: DimensionId;
  priority: 'Priorité Haute' | 'Moyen Terme' | 'Optimisation';
  title: string;
  action: string;
  impact: string;
}

export interface DiagnosticResult {
  enterprise: EnterpriseProfile;
  completedAt: string;
  globalScore: number; // 0 - 100
  maturityLabel: string;
  maturityHeadline: string;
  maturityDescription: string;
  dimensionScores: Record<DimensionId, DimensionScoreResult>;
  strengths: string[];
  weaknesses: string[];
  recommendations: Recommendation[];
  cohortFit: {
    status: 'Éligible Cohorte ALODO 20' | 'Accompagnement d\'urgence requis' | 'Autonome';
    message: string;
  };
}
