'use server';

import { generateExamQuestions, type GenerateExamQuestionsInput, type GenerateExamQuestionsOutput } from '@/ai/flows/generate-exam-questions';
import { validateQuestionQuality, type ValidateQuestionQualityInput, type ValidateQuestionQualityOutput } from '@/ai/flows/validate-question-quality';
import { seedDatabase } from '@/lib/seed';

export async function generateExamQuestionsAction(input: GenerateExamQuestionsInput): Promise<GenerateExamQuestionsOutput> {
  // Add any server-side validation or logic here before calling the flow
  return generateExamQuestions(input);
}

export async function validateQuestionQualityAction(input: ValidateQuestionQualityInput): Promise<ValidateQuestionQualityOutput> {
  // Add any server-side validation or logic here before calling the flow
  return validateQuestionQuality(input);
}

export async function seedDatabaseAction(): Promise<{ success: boolean, message: string }> {
  try {
    await seedDatabase();
    return { success: true, message: 'Database seeded successfully!' };
  } catch (error) {
    console.error('Error seeding database:', error);
    return { success: false, message: 'Failed to seed database.' };
  }
}
