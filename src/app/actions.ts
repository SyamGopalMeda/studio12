'use server';

import {
  generateExamQuestions,
  type GenerateExamQuestionsInput,
  type GenerateExamQuestionsOutput,
} from '@/ai/flows/generate-exam-questions';
import {
  validateQuestionQuality,
  type ValidateQuestionQualityInput,
  type ValidateQuestionQualityOutput,
} from '@/ai/flows/validate-question-quality';
import { seedDatabase } from '@/lib/seed';
import { adminDb } from '@/lib/firebase-admin';
import type { Question, Exam } from '@/lib/types';

export async function generateExamQuestionsAction(
  input: GenerateExamQuestionsInput
): Promise<GenerateExamQuestionsOutput> {
  return generateExamQuestions(input);
}

export async function saveQuestionsAction(questions: Partial<Question>[]) {
  const batch = adminDb.batch();
  const questionsRef = adminDb.collection('questions');

  questions.forEach((q) => {
    const docRef = questionsRef.doc(); 
    // In a real app, createdBy would come from the authenticated user
    const questionData: Omit<Question, 'id'> = {
      questionText: q.questionText || '',
      type: 'mcq_single', // Defaulting, could be expanded
      tags: q.tags || ['ai-generated'],
      createdBy: 'tutor-01', // Hardcoded for demo
      scope: 'global', // Hardcoded for demo
      difficulty: q.difficulty,
    };
    batch.set(docRef, questionData);
  });

  await batch.commit();
  return { success: true, message: `${questions.length} questions saved.` };
}

export async function createExamAction(examData: Partial<Exam>) {
  // In a real app, this would have more validation and user context.
  const newExam: Omit<Exam, 'id'> = {
    title: examData.title || 'Untitled Exam',
    clientId: 'client-01', // Hardcoded for demo
    batchId: examData.batchId || 'CS101-Fall24', // Hardcoded for demo
    type: 'assessment',
    startDate: new Date().toISOString(),
    targetDate: new Date().toISOString(),
    status: 'draft',
    config: {
      numberOfAttempts: 1,
      showResults: false,
    },
    questionIds: [],
    ...examData,
  };

  const docRef = await adminDb.collection('exams').add(newExam);
  
  return { success: true, examId: docRef.id, message: 'Exam created successfully' };
}


export async function validateQuestionQualityAction(
  input: ValidateQuestionQualityInput
): Promise<ValidateQuestionQualityOutput> {
  // Add any server-side validation or logic here before calling the flow
  return validateQuestionQuality(input);
}

export async function seedDatabaseAction(): Promise<{
  success: boolean;
  message: string;
}> {
  try {
    await seedDatabase();
    return { success: true, message: 'Database seeded successfully!' };
  } catch (error) {
    console.error('Error seeding database:', error);
    return { success: false, message: 'Failed to seed database.' };
  }
}
