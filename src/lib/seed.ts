import { db } from './firebase';
import { collection, writeBatch, doc } from 'firebase/firestore';
import type { Client, Tutor, Student, Question, Exam, Result, Notification } from './types';

// Dummy data based on the schema
const clients: Client[] = [
  { id: 'client-01', name: 'Global Tech Academy', clientType: 'college', plan: 'premium', status: 'active', contractEndDate: '2025-12-31', maxLicences: 500, primaryEmail: 'contact@gta.edu' },
  { id: 'client-02', name: 'Innovate Corp', clientType: 'company', plan: 'standard', status: 'active', contractEndDate: '2024-11-30', maxLicences: 200, primaryEmail: 'hr@innovate.com' },
];

const tutors: Tutor[] = [
  { id: 'tutor-01', name: 'Dr. Alan Grant', email: 'alan.g@gta.edu', assignedBatches: 2 },
  { id: 'tutor-02', name: 'Dr. Ellie Sattler', email: 'ellie.s@gta.edu', assignedBatches: 1 },
];

const students: Student[] = [
    { id: 'student-01', name: 'John Doe', email: 'john.d@gta.edu', batch: 'CS101-Fall24' },
    { id: 'student-02', name: 'Jane Smith', email: 'jane.s@gta.edu', batch: 'CS101-Fall24' },
];

const questions: Question[] = [
  { id: 'q-01', questionText: 'What is the difference between a variable declared with `let` and `const`?', type: 'mcq_single', tags: ['javascript', 'es6'], createdBy: 'tutor-01', scope: 'global' },
  { id: 'q-02', questionText: 'Explain the concept of closures in JavaScript.', type: 'theory', tags: ['javascript', 'functions'], createdBy: 'tutor-01', scope: 'client-01' },
  { id: 'q-03', questionText: 'Write a function to reverse a string.', type: 'programming', tags: ['javascript', 'algorithms'], createdBy: 'tutor-02', scope: 'global' },
];

const exams: Exam[] = [
  { id: 'exam-01', title: 'Mid-Term: JavaScript Basics', clientId: 'client-01', batchId: 'CS101-Fall24', type: 'assessment', startDate: '2024-10-15', targetDate: '2024-10-15', status: 'published', config: { numberOfAttempts: 1, showResults: true }, questionIds: ['q-01', 'q-02'] },
  { id: 'exam-02', title: 'Final: Advanced Algorithms', clientId: 'client-01', batchId: 'CS101-Fall24', type: 'assessment', startDate: '2024-12-10', targetDate: '2024-12-10', status: 'draft', config: { numberOfAttempts: 1, showResults: false }, questionIds: ['q-03'] },
];

const results: Result[] = [
    { id: 'R01', examTitle: 'Intro to Python', score: 88, date: '2024-08-15' },
    { id: 'R02', examTitle: 'Web Development Fundamentals', score: 92, date: '2024-08-20' },
];

const notifications: Notification[] = [
    { id: 'notif-01', message: 'The Mid-Term exam has been graded.', createdBy: 'System', timestamp: new Date().toISOString(), visibility: 'visible', batchId: 'CS101-Fall24' },
    { id: 'notif-02', message: 'Welcome to the platform!', createdBy: 'System', timestamp: new Date().toISOString(), visibility: 'visible' },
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
  const batch = writeBatch(db);

  clients.forEach(client => {
    const docRef = doc(db, 'clients', client.id);
    batch.set(docRef, client);
  });
  
  // NOTE: In a real app, users would be created via Firebase Auth.
  // We are creating mock documents here for UI demonstration purposes.
  tutors.forEach(tutor => {
      const docRef = doc(db, 'tutors', tutor.id);
      batch.set(docRef, tutor)
  });

  students.forEach(student => {
      const docRef = doc(db, 'students', student.id);
      batch.set(docRef, student)
  });

  questions.forEach(question => {
    const docRef = doc(db, 'questions', question.id);
    batch.set(docRef, question);
  });

  exams.forEach(exam => {
    const docRef = doc(db, 'exams', exam.id);
    batch.set(docRef, exam);
  });

  results.forEach(result => {
    const docRef = doc(db, 'results', result.id);
    batch.set(docRef, result);
  });

  notifications.forEach(notification => {
    const docRef = doc(db, 'notifications', notification.id);
    batch.set(docRef, notification);
  });

  // Adding single docs for chart data
  const performanceDocRef = doc(db, 'analytics', 'studentPerformance');
  batch.set(performanceDocRef, { data: performanceData });
  
  const clientGrowthDocRef = doc(db, 'analytics', 'clientGrowth');
  batch.set(clientGrowthDocRef, { data: clientGrowthData });

  await batch.commit();
  console.log('Database seeded successfully!');
}
