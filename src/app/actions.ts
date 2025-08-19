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
import { db } from '@/lib/firebase';
import { collection, addDoc, doc, setDoc } from 'firebase/firestore';
import type { Question, Exam } from '@/lib/types';

export async function generateExamQuestionsAction(
  input: GenerateExamQuestionsInput
): Promise<GenerateExamQuestionsOutput> {
  return generateExamQuestions(input);
}

export async function saveQuestionsAction(questions: Partial<Question>[]) {
  const batch = questions.map((q) => {
    // In a real app, createdBy would come from the authenticated user
    const questionData: Question = {
      id: '', // Firestore will generate this
      questionText: q.questionText || '',
      type: 'mcq_single', // Defaulting, could be expanded
      tags: q.tags || ['ai-generated'],
      createdBy: 'tutor-01', // Hardcoded for demo
      scope: 'global', // Hardcoded for demo
      ...q,
    };
    return addDoc(collection(db, 'questions'), questionData);
  });

  await Promise.all(batch);
  return { success: true, message: `${questions.length} questions saved.` };
}

export async function createExamAction(examData: Partial<Exam>) {
  // In a real app, this would have more validation and user context.
  const newExam: Exam = {
    id: '', // Firestore will generate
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

  const docRef = await addDoc(collection(db, 'exams'), newExam);
  // Update the document with its own ID
  await setDoc(doc(db, 'exams', docRef.id), { id: docRef.id }, { merge: true });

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
