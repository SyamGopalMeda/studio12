// This file is deprecated and will be removed in a future update.
// The application is being migrated to use live data from Firestore.
// For now, empty arrays are returned to prevent build errors.

import type { Client, Student, Tutor, Exam, Question, Result } from './types';

export const mockClients: Client[] = [];
export const mockStudents: Student[] = [];
export const mockTutors: Tutor[] = [];
export const mockUpcomingExams: any[] = [];
export const mockResults: any[] = [];
export const mockPerformanceData: any[] = [];
export const mockClientGrowthData: any[] = [];
export const mockQuestionBank: Question[] = [];
export const mockNotifications: any[] = [];
