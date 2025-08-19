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
  if (!adminDb) {
    throw new Error('Firebase Admin SDK not initialized.');
  }
  const batch = adminDb.batch();
  const questionsRef = adminDb.collection('questions');

  questions.forEach((q) => {
    const docRef = questionsRef.doc();
    const questionData: Omit<Question, 'id'> = {
      questionText: q.questionText || '',
      type: 'mcq_single',
      tags: q.tags || ['ai-generated'],
      createdBy: 'tutor-01',
      scope: 'global',
      difficulty: q.difficulty,
    };
    batch.set(docRef, questionData);
  });

  await batch.commit();
  return { success: true, message: `${questions.length} questions saved.` };
}

export async function createExamAction(examData: Partial<Exam>) {
  if (!adminDb) {
    throw new Error('Firebase Admin SDK not initialized.');
  }
  const newExam: Omit<Exam, 'id'> = {
    title: examData.title || 'Untitled Exam',
    clientId: 'client-01',
    batchId: examData.batchId || 'CS101-Fall24',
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
    // Check if error is an instance of Error to access message property safely
    const message = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, message };
  }
}
