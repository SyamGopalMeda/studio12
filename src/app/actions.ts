'use server';

import { generateExamQuestions, type GenerateExamQuestionsInput, type GenerateExamQuestionsOutput } from '@/ai/flows/generate-exam-questions';
import { validateQuestionQuality, type ValidateQuestionQualityInput, type ValidateQuestionQualityOutput } from '@/ai/flows/validate-question-quality';

export async function generateExamQuestionsAction(input: GenerateExamQuestionsInput): Promise<GenerateExamQuestionsOutput> {
  // Add any server-side validation or logic here before calling the flow
  return generateExamQuestions(input);
}

export async function validateQuestionQualityAction(input: ValidateQuestionQualityInput): Promise<ValidateQuestionQualityOutput> {
  // Add any server-side validation or logic here before calling the flow
  return validateQuestionQuality(input);
}
