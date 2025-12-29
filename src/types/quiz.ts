export interface QuizOption {
  text: string;
  points: number;
}

export interface QuizQuestion {
  id: number;
  category: string;
  question: string;
  options: QuizOption[];
}

export interface QuizAnswer {
  questionId: number;
  category: string;
  selectedOption: number;
  points: number;
}

export type Grade = 'beginner' | 'basic' | 'intermediate' | 'advanced' | 'expert';

export interface GradeInfo {
  grade: Grade;
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
  minScore: number;
  maxScore: number;
  description: string;
}

export interface AssessmentResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  grade: Grade;
  gradeInfo: GradeInfo;
  answers: QuizAnswer[];
  categoryScores: CategoryScore[];
  strongestAreas: string[];
  weakestAreas: string[];
}

export interface CategoryScore {
  category: string;
  score: number;
  maxScore: number;
  percentage: number;
}

export interface LeadData {
  timestamp: string;
  email: string;
  name: string;
  company: string;
  industry: string;
  totalScore: number;
  grade: string;
  answers: Record<string, number>;
  weakestAreas: string[];
  source: string;
}

export interface AIReport {
  summary: string;
  strongestAreas: {
    area: string;
    insight: string;
  }[];
  weakestAreas: {
    area: string;
    priority: 'high' | 'medium' | 'low';
    insight: string;
    recommendation: string;
  }[];
  recommendedServices: {
    service: string;
    description: string;
    priority: number;
  }[];
  actionPlan: {
    days30: string[];
    days60: string[];
    days90: string[];
  };
}
