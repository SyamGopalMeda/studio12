
import { db } from './firebase';
import { adminAuth } from './firebase-admin';
import { collection, writeBatch, doc, getDocs, deleteDoc } from 'firebase/firestore';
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
  { 'month': 'Jun', clients: 7 },
]

async function createAuthUser(email: string, password = 'password123') {
    if (!adminAuth) {
        throw new Error(`Admin Auth not initialized. Cannot create user ${email}. This is expected if you have not set up your .env.local file.`);
    }

    try {
        await adminAuth.getUserByEmail(email);
        console.log(`Auth user ${email} already exists.`);
    } catch (error) {
        if (error.code === 'auth/user-not-found') {
            try {
                await adminAuth.createUser({
                    email,
                    password,
                    emailVerified: true,
                });
                console.log(`Successfully created auth user: ${email}`);
            } catch (creationError) {
                console.error(`Error creating auth user ${email}:`, creationError);
                // Throw the specific error from createUser
                throw creationError;
            }
        } else {
            console.error(`Error checking for auth user ${email}:`, error);
            // Throw the error from getUserByEmail
            throw error;
        }
    }
}


export async function seedDatabase() {
  try {
    // Create authentication users for tutors, students, and a generic demo user
    // In a real app, you would have your own user management system.
    // For this demo, we'll create them if they don't exist.
    console.log("Creating authentication users...")
    await createAuthUser('demo@example.com');
    for (const tutor of tutors) {
        await createAuthUser(tutor.email);
    }
    for (const student of students) {
        await createAuthUser(student.email);
    }
    console.log("Authentication user creation complete.");
    
    console.log("Seeding Firestore database...")
    const batch = writeBatch(db);

    const clientsRef = collection(db, 'clients');
    clients.forEach(client => {
      const docRef = doc(clientsRef);
      batch.set(docRef, client);
    });
    
    const tutorsRef = collection(db, 'tutors');
    tutors.forEach(tutor => {
        const docRef = doc(tutorsRef);
        batch.set(docRef, tutor)
    });

    const studentsRef = collection(db, 'students');
    students.forEach(student => {
        const docRef = doc(studentsRef);
        batch.set(docRef, student)
    });

    const questionsRef = collection(db, 'questions');
    questions.forEach(question => {
      const docRef = doc(questionsRef);
      batch.set(docRef, question);
    });

    const examsRef = collection(db, 'exams');
    exams.forEach(exam => {
      const docRef = doc(examsRef);
      batch.set(docRef, exam);
    });

    const resultsRef = collection(db, 'results');
    results.forEach(result => {
      const docRef = doc(resultsRef);
      batch.set(docRef, result);
    });

    const notificationsRef = collection(db, 'notifications');
    notifications.forEach(notification => {
      const docRef = doc(notificationsRef);
      batch.set(docRef, notification);
    });

    const performanceDocRef = doc(db, 'analytics', 'studentPerformance');
    batch.set(performanceDocRef, { data: performanceData });
    
    const clientGrowthDocRef = doc(db, 'analytics', 'clientGrowth');
    batch.set(clientGrowthDocRef, { data: clientGrowthData });

    await batch.commit();
    console.log('Database seeded successfully!');
  } catch (error) {
    console.error("Error seeding database: ", error.message);
    // Re-throw the error so the calling action can catch it and report it.
    throw error;
  }
}

export async function clearDatabase() {
    console.log("Clearing Firestore database...")
    const collections = ['clients', 'tutors', 'students', 'questions', 'exams', 'results', 'notifications', 'analytics'];
    try {
        for (const col of collections) {
            console.log(`Deleting documents from ${col}...`);
            const querySnapshot = await getDocs(collection(db, col));
            const batch = writeBatch(db);
            querySnapshot.forEach(doc => {
                batch.delete(doc.ref);
            });
            await batch.commit();
            console.log(`${col} collection cleared.`);
        }
        console.log('Database cleared successfully!');
        // Note: This does NOT delete Firebase Auth users. That must be done manually
        // in the Firebase console for safety. We are only clearing the database data.
    } catch (error) {
        console.error("Error clearing database: ", error);
        throw error;
    }
}

