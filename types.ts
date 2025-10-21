
export interface SurveyResponse {
  id: string;
  submitted_at: string;
  q1: string[];
  q2: string;
  q3: string;
  q4: string;
  q5: string;
  q6: string[];
  q7: string;
}

export type QuestionType = 'multi-select' | 'single-choice' | 'textbox';

export interface Question {
  id: keyof Omit<SurveyResponse, 'id' | 'submitted_at'>;
  type: QuestionType;
  text: string;
  tooltip?: string;
  options?: string[];
}
