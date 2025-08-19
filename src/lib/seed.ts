import { adminDb } from './firebase-admin';
import type { Client, Tutor, Student, Question, Exam, Result, Notification } from './types';

// Dummy data based on the schema
const clients: Omit<Client, 'id'>[] = [
  { name: 'Global Tech Academy', clientType: 'college', plan: 'premium', status: 'active', contractEndDate: '2025-12-31', maxLicences: 500, primaryEmail: 'contact@gta.edu' },
  { name: 'Innovate Corp', clientType: 'company', plan: 'standard', status: 'active', contractEndDate: '2024-11-30', maxLicences: 200, primaryEmail: 'hr@innovate.com' },
];

const tutors: Omit<Tutor, 'id'>[] = [
  { name: 'Dr. Alan Grant', email: 'alan.g@gta.edu', assignedBatches: 2 },
  { name: 'Dr. Ellie Sattler', email: 'ellie.s@gta.edu', assignedBatches: 1 },
];

const students: Omit<Student, 'id'>[] = [
    { name: 'John Doe', email: 'john.d@gta.edu', batch: 'CS101-Fall24' },
    { name: 'Jane Smith', email: 'jane.s@gta.edu', batch: 'CS101-Fall24' },
];

const questions: Omit<Question, 'id'>[] = [
  { questionText: 'What is the difference between a variable declared with `let` and `const`?', type: 'mcq_single', tags: ['javascript', 'es6'], createdBy: 'tutor-01', scope: 'global' },
  { questionText: 'Explain the concept of closures in JavaScript.', type: 'theory', tags: ['javascript', 'functions'], createdBy: 'tutor-01', scope: 'client-01' },
  { questionText: 'Write a function to reverse a string.', type: 'programming', tags: ['javascript', 'algorithms'], createdBy: 'tutor-02', scope: 'global' },
];

const exams: Omit<Exam, 'id'>[] = [
  { title: 'Mid-Term: JavaScript Basics', clientId: 'client-01', batchId: 'CS101-Fall24', type: 'assessment', startDate: '2024-10-15', targetDate: '2024-10-15', status: 'published', config: { numberOfAttempts: 1, showResults: true }, questionIds: ['q-01', 'q-02'] },
  { title: 'Final: Advanced Algorithms', clientId: 'client-01', batchId: 'CS101-Fall24', type: 'assessment', startDate: '2024-12-10', targetDate: '2024-12-10', status: 'draft', config: { numberOfAttempts: 1, showResults: false }, questionIds: ['q-03'] },
];

const results: Omit<Result, 'id'>[] = [
    { examTitle: 'Intro to Python', score: 88, date: '2024-08-15' },
    { examTitle: 'Web Development Fundamentals', score: 92, date: '2024-08-20' },
];

const notifications: Omit<Notification, 'id'>[] = [
    { message: 'The Mid-Term exam has been graded.', createdBy: 'System', timestamp: new Date().toISOString(), visibility: 'visible', batchId: 'CS101-Fall24' },
    { message: 'Welcome to the platform!', createdBy: 'System', timestamp: new Date().toISOString(), visibility: 'visible' },
];

const performanceData = [
    { month: 'January', score: 75 },
    { month: 'February', score: 80 },
    { month: 'March', score: 78 },
    { month: 'April', score: 85 },
    { month: 'May', score: 88 },
    { month: 'June', score: 92 },
];

const clientGrowthData = [
  { month: 'Jan', clients: 2 },
  { month: 'Feb', clients: 3 },
  { month: 'Mar', clients: 5 },
  { month: 'Apr', clients: 4 },
  { month: 'May', clients: 6 },
  { month: 'Jun', clients: 7 },
]

export async function seedDatabase() {
  if (!adminDb) {
    throw new Error('Firebase Admin SDK is not initialized. Check your server logs for initialization errors. Ensure you have set your service account credentials in .env.local and restarted the server.');
  }
  const batch = adminDb.batch();

  const clientsRef = adminDb.collection('clients');
  clients.forEach(client => {
    const docRef = clientsRef.doc();
    batch.set(docRef, client);
  });
  
  const tutorsRef = adminDb.collection('tutors');
  tutors.forEach(tutor => {
      const docRef = tutorsRef.doc();
      batch.set(docRef, tutor)
  });

  const studentsRef = adminDb.collection('students');
  students.forEach(student => {
      const docRef = studentsRef.doc();
      batch.set(docRef, student)
  });

  const questionsRef = adminDb.collection('questions');
  questions.forEach(question => {
    const docRef = questionsRef.doc();
    batch.set(docRef, question);
  });

  const examsRef = adminDb.collection('exams');
  exams.forEach(exam => {
    const docRef = examsRef.doc();
    batch.set(docRef, exam);
  });

  const resultsRef = adminDb.collection('results');
  results.forEach(result => {
    const docRef = resultsRef.doc();
    batch.set(docRef, result);
  });

  const notificationsRef = adminDb.collection('notifications');
  notifications.forEach(notification => {
    const docRef = notificationsRef.doc();
    batch.set(docRef, notification);
  });

  const performanceDocRef = adminDb.collection('analytics').doc('studentPerformance');
  batch.set(performanceDocRef, { data: performanceData });
  
  const clientGrowthDocRef = adminDb.collection('analytics').doc('clientGrowth');
  batch.set(clientGrowthDocRef, { data: clientGrowthData });

  await batch.commit();
  console.log('Database seeded successfully!');
}
